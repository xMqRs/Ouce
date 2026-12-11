import { $, $$, esc, fmt } from './lib/dom.js'
import { setNow, play } from './player.js'
import { state } from './state.js'
import { toast } from './ui.js'

const PIPED_INSTANCES = [
  'https://pipedapi.kavin.rocks',
  'https://api.piped.private.coffee',
  'https://pipedapi.adminforge.de',
  'https://pipedapi.tokhmi.xyz'
]

const INVIDIOUS_INSTANCES = [
  'https://inv.nadeko.net',
  'https://invidious.nerdvpn.de',
  'https://invidious.jing.rocks'
]

let searchTimer = null
let sugTimer = null
let currentResults = []
let busyId = null
let searchEpoch = 0
let pendingLocal = null
let importEpoch = 0
async function fetchJsonWithFallback(urls, timeoutMs = 6000) {
  for (const url of urls) {
    const ctrl = new AbortController()
    const id = setTimeout(() => ctrl.abort(), timeoutMs)
    try {
      const res = await fetch(url, { signal: ctrl.signal })
      clearTimeout(id)
      if (!res.ok) continue
      return await res.json()
    } catch {
      clearTimeout(id)
    }
  }
  throw new Error('offline')
}
async function fetchSuggestions(query) {
  const q = encodeURIComponent(query)
  try {
    const data = await fetchJsonWithFallback(
      PIPED_INSTANCES.map(base => `${base}/suggestions?query=${q}`),
      3000
    )
    if (Array.isArray(data)) return data.slice(0, 5)
  } catch {}
  try {
    const data = await fetchJsonWithFallback(
      INVIDIOUS_INSTANCES.map(base => `${base}/api/v1/search/suggestions?q=${q}`),
      3000
    )
    if (data && Array.isArray(data.suggestions)) return data.suggestions.slice(0, 5)
  } catch {}
  return []
}
async function searchYoutube(query) {
  const q = encodeURIComponent(query)
  try {
    const data = await fetchJsonWithFallback(
      PIPED_INSTANCES.map(base => `${base}/search?q=${q}&filter=music_songs`)
    )
    const items = (data && data.items ? data.items : []).filter(it => it.url && it.url.includes('/watch?v='))
    if (items.length) {
      return items.slice(0, 15).map(it => {
        const videoId = new URL(it.url, 'https://youtube.com').searchParams.get('v')
        return {
          id: videoId,
          title: it.title || 'Sem título',
          author: it.uploaderName || 'YouTube',
          duration: it.duration || 0,
          thumb: it.thumbnail || `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
        }
      })
    }
  } catch {}
  const invData = await fetchJsonWithFallback(
    INVIDIOUS_INSTANCES.map(base => `${base}/api/v1/search?q=${q}&type=video`)
  )
  if (Array.isArray(invData) && invData.length) {
    return invData.slice(0, 15).map(it => ({
      id: it.videoId,
      title: it.title || 'Sem título',
      author: it.author || 'YouTube',
      duration: it.lengthSeconds || 0,
      thumb: (it.videoThumbnails && it.videoThumbnails[0] && it.videoThumbnails[0].url) || `https://i.ytimg.com/vi/${it.videoId}/mqdefault.jpg`
    }))
  }
  return []
}
async function fetchAudioBlob(videoId) {
  // 1. Tenta baixar através do proxy de áudio do Invidious (contorna restrições de IP)
  for (const base of INVIDIOUS_INSTANCES) {
    try {
      const proxyUrl = `${base}/latest_version?id=${videoId}&itag=140&local=true`
      const res = await fetch(proxyUrl)
      if (res.ok) {
        const blob = await res.blob()
        if (blob.size > 20000) return blob
      }
    } catch {}
  }
  // 2. Tenta via streams do Piped utilizando requisição com modo cors se possível
  for (const base of PIPED_INSTANCES) {
    try {
      const res = await fetch(`${base}/streams/${videoId}`)
      if (!res.ok) continue
      const data = await res.json()
      const streams = (data.audioStreams || []).filter(s => s.url)
      if (!streams.length) continue
      streams.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0))

      for (const stream of streams) {
        try {
          const targetUrl = stream.url.startsWith('http') ? stream.url : `${base}${stream.url}`
          const audioRes = await fetch(targetUrl, { mode: 'cors' })
          if (audioRes.ok) {
            const blob = await audioRes.blob()
            if (blob.size > 20000) return blob
          }
        } catch {}
      }
    } catch {}
  }
  throw new Error('stream-unavailable')
}

async function fetchCoverDataUrl(thumbUrl) {
  try {
    const res = await fetch(thumbUrl)
    if (!res.ok) return null
    const blob = await res.blob()
    return await new Promise(resolve => {
      const r = new FileReader()
      r.onload = () => resolve(r.result)
      r.onerror = () => resolve(null)
      r.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}
function renderSuggestions(list) {
  const sug = $('#ytSug')
  if (!list.length) {
    sug.hidden = true
    sug.innerHTML = ''
    return
  }
  sug.innerHTML = list
    .map(text => `<li data-sug="${esc(text)}"><i class="ri-search-line"></i><span>${esc(text)}</span></li>`)
    .join('')
  sug.hidden = false
}
function renderResults(items) {
  currentResults = items
  const ul = $('#ytResults')
  if (!items.length) {
    ul.innerHTML = ''
    return
  }
  ul.innerHTML = items
    .map((it, idx) => {
      const dur = it.duration ? ` · ${fmt(it.duration)}` : ''
      return `<li class="yt-item" data-yt-idx="${idx}">
        <img class="yt-thumb" src="${esc(it.thumb)}" alt="" loading="lazy">
        <div class="yt-meta">
          <strong>${esc(it.title)}</strong>
          <span>${esc(it.author)}${dur}</span>
        </div>
        <button type="button" class="yt-pick" aria-label="Tocar música"><i class="ri-play-fill"></i></button>
      </li>`
    })
    .join('')
}
async function runSearch(query) {
  const q = query.trim()
  const epoch = ++searchEpoch
  const status = $('#ytStatus')
  $('#ytSug').hidden = true
  pendingLocal = null
  $('#ytLocalBox').hidden = true
  renderResults([])
  if (!q) {
    status.textContent = 'Digite o nome de uma música ou artista.'
    return
  }
  status.textContent = 'Buscando no YouTube…'
  const current = () => epoch === searchEpoch && $('#ytDlg').open && $('#ytInput').value.trim() === q
  try {
    const results = await searchYoutube(q)
    if (!current()) return
    renderResults(results)
    status.textContent = results.length ? 'Selecione uma faixa.' : 'Nenhum resultado encontrado.'
  } catch (err) {
    if (!current()) return
    console.warn('[Ouce/YouTube] Pesquisa indisponível', err)
    status.textContent = 'Serviço de busca indisponível. Tente novamente mais tarde.'
  }
}

function loadTemporary(blob, item, cover) {
  if (!(blob instanceof Blob) || !blob.size || /^(text\/|application\/json)/i.test(blob.type)) {
    throw new Error('Resposta não é um arquivo de áudio válido')
  }
  state.source = null
  state.queue = []
  setNow({ blob, title: item.title, artist: item.author, cover: cover || null })
  $('#ytDlg').close()
  document.querySelector('.tab[data-view="player"]').click()
  void play()
}

async function getCover(item) {
  // A failure to retrieve artwork must not stop playback.
  let timer
  try {
    const cover = await Promise.race([
      fetchCoverDataUrl(item.thumb),
      new Promise(resolve => { timer = setTimeout(() => resolve(null), 5000) })
    ])
    if (typeof cover === 'string' && cover.startsWith('data:image/')) return cover
    return /^[A-Za-z0-9_-]{11}$/.test(item.id)
      ? 'https://i.ytimg.com/vi/' + item.id + '/mqdefault.jpg'
      : null
  } finally { clearTimeout(timer) }
}

async function selectTrack(idx) {
  const item = currentResults[idx]
  if (!item || busyId) return
  if (!window.confirm('Você tem autorização para obter e editar o áudio desta faixa por esta fonte?')) return
  busyId = item.id
  const epoch = ++importEpoch
  clearTimeout(searchTimer)
  clearTimeout(sugTimer)
  ++searchEpoch
  const li = $(`[data-yt-idx="${idx}"]`)
  if (li) li.classList.add('loading')
  const status = $('#ytStatus')
  const input = $('#ytInput')
  input.disabled = true
  $('#ytClear').disabled = true
  pendingLocal = null
  $('#ytLocalBox').hidden = true
  status.textContent = 'Preparando áudio…'
  const current = () => epoch === importEpoch && $('#ytDlg').open
  let timer
  try {
    // Keep the pre-existing experimental provider implementation unchanged.
    const blob = await Promise.race([
      fetchAudioBlob(item.id),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Tempo limite excedido')), 25000) })
    ])
    if (!current()) return
    const cover = await getCover(item)
    if (!current()) return
    loadTemporary(blob, item, cover)
  } catch (err) {
    if (!current()) return
    console.warn('[Ouce/YouTube] Importação indisponível', err)
    status.textContent = 'Não consegui obter o áudio desta faixa. Se você possui uma cópia autorizada, use-a abaixo.'
    pendingLocal = item
    $('#ytLocalBox').hidden = false
  } finally {
    clearTimeout(timer)
    if (epoch === importEpoch) {
      busyId = null
      input.disabled = false
      $('#ytClear').disabled = false
    }
    if (li) li.classList.remove('loading')
  }
}

export function bindYtSearch() {
  const btn = $('#ytSearchBtn')
  const dlg = $('#ytDlg')
  const input = $('#ytInput')
  const clear = $('#ytClear')
  const sug = $('#ytSug')
  const results = $('#ytResults')
  const form = $('#ytForm')
  const local = $('#ytLocalFile')
  if (![btn, dlg, input, clear, sug, results, form, local].every(Boolean)) return

  btn.addEventListener('click', () => {
    dlg.showModal()
    input.focus()
  })
  const stopTimers = () => {
    clearTimeout(searchTimer)
    clearTimeout(sugTimer)
    ++searchEpoch
    sug.hidden = true
  }
  dlg.addEventListener('close', () => {
    stopTimers()
    ++importEpoch
    busyId = null
    pendingLocal = null
    $('#ytLocalBox').hidden = true
    input.disabled = false
    clear.disabled = false
    input.value = ''
    clear.hidden = true
    renderResults([])
    $('#ytStatus').textContent = 'Digite o nome de uma música ou artista.'
  })
  input.addEventListener('input', () => {
    if (busyId) return
    stopTimers()
    const q = input.value.trim()
    clear.hidden = !input.value
    pendingLocal = null
    $('#ytLocalBox').hidden = true
    renderResults([])
    if (!q) {
      $('#ytStatus').textContent = 'Digite o nome de uma música ou artista.'
      return
    }
    $('#ytStatus').textContent = 'Preparando pesquisa…'
    const epoch = searchEpoch
    sugTimer = setTimeout(async () => {
      const list = await fetchSuggestions(q)
      if (epoch === searchEpoch && dlg.open && input.value.trim() === q && document.activeElement === input) renderSuggestions(list)
    }, 280)
    searchTimer = setTimeout(() => runSearch(q), 650)
  })
  form.addEventListener('submit', e => {
    e.preventDefault()
    if (busyId) return
    stopTimers()
    void runSearch(input.value)
  })
  clear.addEventListener('click', () => {
    input.value = ''
    input.dispatchEvent(new Event('input'))
    input.focus()
  })
  sug.addEventListener('click', e => {
    const li = e.target.closest('[data-sug]')
    if (!li || busyId) return
    input.value = li.dataset.sug
    clear.hidden = false
    stopTimers()
    void runSearch(input.value)
  })
  results.addEventListener('click', e => {
    const li = e.target.closest('[data-yt-idx]')
    if (li) void selectTrack(Number(li.dataset.ytIdx))
  })
  local.addEventListener('change', async () => {
    const file = local.files?.[0]
    const item = pendingLocal
    local.value = ''
    if (!file || !item || busyId) return
    busyId = item.id
    const epoch = ++importEpoch
    input.disabled = true
    clear.disabled = true
    try {
      const cover = await getCover(item)
      if (epoch === importEpoch && dlg.open) loadTemporary(file, item, cover)
    } catch (err) {
      console.warn('[Ouce/YouTube] Arquivo local inválido', err)
      if (epoch === importEpoch) toast('Não consegui abrir esse arquivo.')
    } finally {
      if (epoch === importEpoch) {
        busyId = null
        input.disabled = false
        clear.disabled = false
      }
    }
  })
}
