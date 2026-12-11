# Teste local do Ouce com yt-dlp

Este patch substitui somente a obtenção experimental de áudio por uma API local.
A pesquisa e as sugestões continuam usando Piped/Invidious, e o player e os efeitos
continuam usando o motor existente. O arquivo é temporário, não vai ao Supabase.
A versão estática da Vercel não passa a ter um backend automaticamente.

## Instalação (Windows / PowerShell)

1. Extraia o ZIP na raiz do clone do Ouce, mantendo os caminhos.
   O PR anterior da pesquisa já deve estar aplicado.
2. Instale Node.js 22+ e Python 3.11+ e adicione-os ao PATH.
3. No terminal da raiz, instale o yt-dlp e suas dependências padrão:

```powershell
python -m pip install -U "yt-dlp[default]"
python -m yt_dlp --version
node --version
```

O Node.js é usado também como runtime JavaScript do yt-dlp. Se o yt-dlp
indicar que precisa de FFmpeg, instale os binários ffmpeg/ffprobe e ponha-os
no PATH (não apenas o pacote Python). O patch prefere áudio M4A e usa WebM
como alternativa, sem conversão para MP3.

4. Cadastre IDs de vídeos cuja obtenção e edição por essa fonte estejam autorizadas.
   Substitua o exemplo pelo ID real de 11 caracteres (o valor de `v` na URL do vídeo).
   Para mais de um vídeo, separe os IDs por vírgula.

```powershell
$env:OUCE_ALLOWED_VIDEO_IDS = "ID_DO_VIDEO"
node server/youtube-dev.mjs
```

No Linux/macOS, use:

```bash
python3 -m pip install -U 'yt-dlp[default]'
OUCE_ALLOWED_VIDEO_IDS='ID_DO_VIDEO' node server/youtube-dev.mjs
```

5. Abra http://127.0.0.1:3000 (não use o `npm run dev` ao mesmo tempo).
   Pesquise a faixa autorizada, selecione-a, confirme a autorização e teste os efeitos.
   O terminal mostra as mensagens do yt-dlp. A interface também informa a causa
   de erros conhecidos. Se a faixa não estiver na lista, use uma cópia local autorizada.

## Segurança e limites

- Somente loopback: não exponha o servidor à internet nem faça port forwarding.
- Somente requisições POST da mesma origem e IDs explicitamente autorizados.
- Uma importação por vez; vídeos não ao vivo com até 15 minutos; áudio até 30 MiB.
- Prazo de execução do yt-dlp: 110 segundos. O arquivo temporário é removido ao final.
- Sem cookies de contas, proxies ou credenciais do YouTube.
- `OUCE_PYTHON` permite escolher o caminho do executável Python se necessário.
- Se a porta estiver ocupada, encerre o servidor anterior ou configure `PORT`.

A autorização para obter e modificar a mídia precisa incluir as regras da fonte e os
direitos do conteúdo. A integração pública precisa de uma fonte licenciada/autorizada,
controle de acesso, limites e hospedagem adequada; este servidor é apenas um teste.
O yt-dlp pode falhar por alterações ou restrições do YouTube. Não há garantia de
funcionamento para todos os vídeos.

## Documentação

- https://github.com/yt-dlp/yt-dlp
- https://github.com/yt-dlp/yt-dlp/wiki/EJS
- https://developers.google.com/youtube/terms/developer-policies
