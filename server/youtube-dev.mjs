// Local development server for Ouce. Never expose this server to the Internet.
import http from 'node:http'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdtemp, readFile, readdir, realpath, rm, stat } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'
import { tmpdir } from 'node:os'
import { dirname, extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const exec = promisify(execFile)
const PORT = Number(process.env.PORT || 3000)
if (!Number.isInteger(PORT) || PORT < 1024 || PORT > 65535) throw new Error('Invalid PORT')
const hosts = new Set([`127.0.0.1:${PORT}`, `localhost:${PORT}`])
const root = await realpath(resolve(dirname(fileURLToPath(import.meta.url)), '../app'))
const python = process.env.OUCE_PYTHON || (process.platform === 'win32' ? 'python' : 'python3')
const idPattern = /^[A-Za-z0-9_-]{11}$/
const allowed = new Set((process.env.OUCE_ALLOWED_VIDEO_IDS || '').split(',').map(s => s.trim()).filter(Boolean))
if ([...allowed].some(id => !idPattern.test(id))) throw new Error('OUCE_ALLOWED_VIDEO_IDS must contain comma-separated YouTube video IDs')
const maxAudioBytes = 30 * 1024 * 1024
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.gif':'image/gif', '.ico':'image/x-icon', '.woff':'font/woff', '.woff2':'font/woff2', '.ttf':'font/ttf', '.mp3':'audio/mpeg', '.wav':'audio/wav', '.ogg':'audio/ogg', '.m4a':'audio/mp4', '.webm':'audio/webm', '.wasm':'application/wasm', '.txt':'text/plain; charset=utf-8' }
let running = false

function json(res, status, data) {
  if (res.destroyed || res.headersSent) return
  res.writeHead(status, { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' })
  res.end(JSON.stringify(data))
}

async function audio(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error:'Use POST.' })
  if (req.headers.origin !== `http://${req.headers.host}` || (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')) {
    return json(res, 403, { error:'Origem local inválida.' })
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return json(res, 415, { error:'Envie JSON.' })
  let body = ''
  for await (const chunk of req) {
    body += chunk.toString('utf8')
    if (Buffer.byteLength(body) > 1024) { req.destroy(); return }
  }
  let data
  try { data = JSON.parse(body) } catch { return json(res, 400, { error:'JSON inválido.' }) }
  const id = data?.id
  if (typeof id !== 'string' || !idPattern.test(id)) return json(res, 400, { error:'ID inválido.' })
  if (!allowed.has(id) || data.authorized !== true) return json(res, 403, { error:'Faixa não cadastrada na lista de áudio autorizado do servidor local.' })
  if (running) return json(res, 429, { error:'Já existe uma importação em andamento.' })
  running = true
  const controller = new AbortController()
  const cancel = () => { if (!res.writableEnded) controller.abort() }
  res.once('close', cancel)
  let dir
  try {
    dir = await mkdtemp(join(tmpdir(), 'ouce-audio-'))
    console.log(`[Ouce/yt-dlp] Importando ${id}`)
    const result = await exec(python, [
      '-m', 'yt_dlp', '--ignore-config', '--no-playlist', '--no-progress',
      '--js-runtimes', `node:${process.execPath}`,
      '--socket-timeout', '15', '--retries', '1', '--fragment-retries', '1',
      '--match-filters', '!is_live & duration <= 900', '--max-filesize', '30M',
      '--format', 'bestaudio[ext=m4a]/bestaudio[ext=webm]',
      '--output', join(dir, 'audio.%(ext)s'), '--', `https://www.youtube.com/watch?v=${id}`
    ], { timeout: 110000, signal: controller.signal, maxBuffer: 1024 * 1024, windowsHide: true })
    if (result.stderr.trim()) console.warn('[Ouce/yt-dlp]', result.stderr.trim())
    const name = (await readdir(dir)).find(n => /^audio\.(m4a|webm)$/.test(n))
    if (!name) return json(res, 422, { error:'Nenhum áudio compatível foi obtido (formato, duração ou tamanho).' })
    const file = join(dir, name)
    const info = await stat(file)
    if (!info.isFile() || info.size < 1 || info.size > maxAudioBytes) return json(res, 422, { error:'Arquivo de áudio vazio ou acima de 30 MiB.' })
    const buffer = await readFile(file)
    if (res.destroyed) return
    res.writeHead(200, { 'Content-Type': types[extname(name)], 'Content-Length': buffer.length, 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' })
    res.end(buffer)
    console.log(`[Ouce/yt-dlp] Áudio obtido: ${name} (${buffer.length} bytes)`)
  } catch (err) {
    if (controller.signal.aborted) return
    console.error('[Ouce/yt-dlp] Falha:', err.stderr || err.message)
    const error = err.code === 'ENOENT' || /No module named yt_dlp/i.test(err.stderr || '')
      ? 'Python ou yt-dlp não instalado. Consulte o README do teste.'
      : err.killed ? 'Tempo limite do yt-dlp excedido.'
      : 'yt-dlp não conseguiu obter o áudio. Consulte o erro no terminal do servidor.'
    json(res, err.killed ? 504 : 502, { error })
  } finally {
    res.off('close', cancel)
    if (dir) await rm(dir, { recursive:true, force:true }).catch(err => console.warn('[Ouce/yt-dlp] Limpeza:', err.message))
    running = false
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (!hosts.has(req.headers.host)) return json(res, 403, { error:'Servidor apenas local.' })
    const url = new URL(req.url, `http://${req.headers.host}`)
    if (url.pathname === '/api/youtube/audio') return await audio(req, res)
    if (url.pathname.startsWith('/api/')) return json(res, 404, { error:'Rota inexistente.' })
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error:'Método inválido.' })
    const pathname = decodeURIComponent(url.pathname)
    if (pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').some(s => s.startsWith('.'))) return json(res, 403, { error:'Caminho inválido.' })
    let path = resolve(root, '.' + pathname)
    if (path !== root && !path.startsWith(root + sep)) return json(res, 403, { error:'Caminho inválido.' })
    try {
      if ((await stat(path)).isDirectory()) path = join(path, 'index.html')
      path = await realpath(path)
    } catch { return json(res, 404, { error:'Arquivo não encontrado.' }) }
    if (!path.startsWith(root + sep) || !(await stat(path)).isFile()) return json(res, 403, { error:'Caminho inválido.' })
    const info = await stat(path)
    res.writeHead(200, { 'Content-Type':types[extname(path).toLowerCase()] || 'application/octet-stream', 'Content-Length':info.size, 'Cache-Control':'no-cache', 'X-Content-Type-Options':'nosniff' })
    if (req.method === 'HEAD') return res.end()
    await pipeline(createReadStream(path), res)
  } catch (err) {
    if (!res.destroyed) { console.error('[Ouce/dev]', err.message); json(res, 500, { error:'Falha no servidor local.' }); if (!res.writableEnded) res.destroy() }
  }
})
server.requestTimeout = 15000
server.listen(PORT, '127.0.0.1', () => {
  console.log(`[Ouce] http://127.0.0.1:${PORT} | ${allowed.size} ID(s) autorizado(s)`)
  if (!allowed.size) console.warn('[Ouce] Cadastre IDs autorizados em OUCE_ALLOWED_VIDEO_IDS antes de testar o áudio.')
})
