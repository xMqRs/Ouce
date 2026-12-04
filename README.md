<div align="center">

<img src="docs/readme/player.svg" width="760" alt="Player do Ouce: Ouce: Sua música do seu jeito, por xMqR">

<p>
<img src="https://img.shields.io/badge/Supabase-Auth%2C_banco_e_Storage-4000ff?style=flat-square&labelColor=0B0B0B&logo=supabase&logoColor=white" alt="Supabase: Auth, banco e Storage">
<img src="https://img.shields.io/badge/PostgreSQL-RLS-4000ff?style=flat-square&labelColor=0B0B0B&logo=postgresql&logoColor=white" alt="PostgreSQL: RLS">
<img src="https://img.shields.io/badge/Vercel-publica%C3%A7%C3%A3o-4000ff?style=flat-square&labelColor=0B0B0B&logo=vercel&logoColor=white" alt="Vercel: publicação">
<img src="https://img.shields.io/badge/Node.js-20%2B-4000ff?style=flat-square&labelColor=0B0B0B&logo=nodedotjs&logoColor=white" alt="Node.js: 20+">
<img src="https://img.shields.io/badge/JavaScript-ES_Modules-4000ff?style=flat-square&labelColor=0B0B0B&logo=javascript&logoColor=white" alt="JavaScript: ES Modules">
<img src="https://img.shields.io/badge/Web_Audio-API-4000ff?style=flat-square&labelColor=0B0B0B" alt="Web Audio: API">
<img src="https://img.shields.io/badge/HTML5-e_CSS3-4000ff?style=flat-square&labelColor=0B0B0B&logo=html5&logoColor=white" alt="HTML5: e CSS3">
<img src="https://img.shields.io/badge/Deno-Edge_Function-4000ff?style=flat-square&labelColor=0B0B0B&logo=deno&logoColor=white" alt="Deno: Edge Function">
<img src="https://img.shields.io/badge/Remix_Icon-4.6-4000ff?style=flat-square&labelColor=0B0B0B&logo=remixicon&logoColor=white" alt="Remix Icon: 4.6">
<img src="https://img.shields.io/badge/licen%C3%A7a-PolyForm_Noncommercial_1.0.0-4000ff?style=flat-square&labelColor=0B0B0B" alt="licença: PolyForm Noncommercial 1.0.0">
</p>

<p>Player de música no navegador com slowed, reverb e speed up em tempo real.</p>

</div>

---

<h3 align="center" id="instalacao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/instalacao-dark.svg">
    <img alt="Instalação" src="docs/readme/titles/instalacao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Requer Node.js 20+ e um projeto no [Supabase](https://supabase.com). Não há dependências: tudo é HTML, CSS e módulos ES puros.

<div align="left">

```bash
git clone https://github.com/Ouce-Project/Ouce
cd Ouce
```

</div>

</div>

---

<h3 align="center" id="configuracao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/configuracao-dark.svg">
    <img alt="Configuração" src="docs/readme/titles/configuracao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Edite `app/js/config.js` (modelo em `app/js/config.example.js`).

<img src="docs/readme/tables/config.svg" width="791" alt="Tabela Variáveis do config.js: supabaseUrl | Sim | nenhum; supabaseAnonKey | Sim | nenhum; bucket | Não | audio">

Antes de abrir o site, rode o SQL no Supabase:

<img src="docs/readme/tables/sql.svg" width="791" alt="Tabela Arquivos SQL do Supabase: supabase/schema.sql | Banco novo: tabelas, bucket e políticas (RLS); supabase/playlists-publicas.sql | Banco que já existe: perfis (@username) e playlists públicas. Pode repetir">

A chave `anon` é pública: quem protege os dados são as políticas RLS. Nunca use a `service_role` aqui.

</div>

---

<h3 align="center" id="execucao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/execucao-dark.svg">
    <img alt="Execução" src="docs/readme/titles/execucao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<div align="left">

```bash
npm run dev        # player em http://localhost:3000
npm run dev:site   # página de info em http://localhost:3001
```

</div>

Abrir o `index.html` direto pelo explorador de arquivos não funciona: o player usa módulos ES.

</div>

---

<h3 align="center" id="publicacao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/publicacao-dark.svg">
    <img alt="Publicação" src="docs/readme/titles/publicacao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Duas pastas publicáveis, cada uma em um projeto da Vercel (preset `Other`, sem build).

<img src="docs/readme/tables/vercel.svg" width="791" alt="Tabela Projetos na Vercel: Página de info | site | ouce.site; Player | app | app.ouce.site">

<img src="docs/readme/tables/dns.svg" width="791" alt="Tabela DNS na Hostinger: A | @ | 76.76.21.21; CNAME | app | valor mostrado pela Vercel; CNAME | www | valor mostrado pela Vercel">

<img src="docs/readme/tables/depois.svg" width="791" alt="Tabela Depois de publicar: Hostinger | Apague antes os registros A, AAAA e o www padrão; Supabase | Site URL https://app.ouce.site e Redirect URLs https://app.ouce.site/**; Google | Search Console (TXT no DNS) e o sitemap https://ouce.site/sitemap.xml; Cache | Ctrl+Shift+R; suba o ?v= do CSS no index.html quando mudar um tema">

</div>

---

<h3 align="center" id="o-que-tem">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/o-que-tem-dark.svg">
    <img alt="O que tem" src="docs/readme/titles/o-que-tem-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/recursos.svg" width="791" alt="Tabela Recursos do Ouce: Som | Slowed, speed up, reverb e grave em tempo real, com presets; Visual | Vinil que gira com a velocidade, barras que reagem ao áudio, capa em 3D e modo foco; Temas | Padrão, Liquid Glass e Frutiger Aero; Edição | Modo editor, corte com forma de onda, áudio extraído de vídeo e download em WAV; Biblioteca | Histórico, playlists e biblioteca pública, com busca que perdoa erros e filtros; Conta | Username, login por e-mail ou username e captcha; Capas | Lidas do arquivo (MP3, FLAC, M4A), GIF ou automáticas do Ouce; Celular | Modo leve, tela de bloqueio e layout próprio">

</div>

---

<h3 align="center" id="temas">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/temas-dark.svg">
    <img alt="Temas" src="docs/readme/titles/temas-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Em Configurações, na seção Tema. Os temas só mudam o visual, nunca a posição dos elementos.

<img src="docs/readme/tables/temas.svg" width="791" alt="Tabela Temas do Ouce: Padrão | css/tokens.css | Escuro, com a cor da capa; Liquid Glass | css/glass.css | Vidro transparente; o reflexo segue a luz do mouse; Frutiger Aero | css/aero.css | Céu e água desfocados, gloss, ícones no lugar das capas e paleta fixa">

</div>

---

<h3 align="center" id="desempenho">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/desempenho-dark.svg">
    <img alt="Desempenho e áudio no celular" src="docs/readme/titles/desempenho-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/desempenho.svg" width="791" alt="Tabela Desempenho e áudio no celular: Modo leve | Liga sozinho em tela pequena, toque ou pouca memória: menos blur e animação, reverb de 1,6 s; Áudio | latencyHint: playback, reverb só quando há reverb e retomada após interrupção do iOS; Primeiro toque | Libera o áudio no 1º toque; se o navegador bloquear, o app avisa; Tela de bloqueio | Play, pausa, próxima, anterior e barra de progresso (Media Session); Vidro | Cartão, mini player e aviso sem backdrop-filter">

</div>

---

<h3 align="center" id="capas">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/capas-dark.svg">
    <img alt="Capas" src="docs/readme/titles/capas-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/capas.svg" width="791" alt="Tabela Capas: Do arquivo | MP3 (ID3v2.2 a v2.4), FLAC e M4A; Escolhida | JPG, PNG, WebP ou GIF (até 4 MB), no Modo editor; Automática | Sorteada de app/assets/covers/, sem repetir, e guardada como ouce:arquivo.gif; Nova automática | Ponha o arquivo na pasta e acrescente { 'file': 'nome.gif' } no covers.json">

Use só imagens que você pode usar publicamente.

</div>

---

<h3 align="center" id="cadastro-e-login">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/cadastro-e-login-dark.svg">
    <img alt="Cadastro e login" src="docs/readme/titles/cadastro-e-login-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/login.svg" width="791" alt="Tabela Cadastro e login: Senha | Mínimo de 6 caracteres, confirmação no cadastro e olho para ver o que digitou; Captcha | Caixinha 'Não sou um robô' do Ouce: isca escondida, tempo mínimo e clique real; Username | O login aceita e-mail ou @username, pela Edge Function login-username; Limite | O Supabase limita logins por IP (30 a cada 5 min); aumente em Rate Limits se precisar">

<img src="docs/readme/tables/funcao.svg" width="791" alt="Tabela Publicar a função login-username: Painel | Edge Functions, Deploy a new function, nome login-username, cole o index.ts e desligue Verify JWT; Terminal | supabase functions deploy login-username --no-verify-jwt; Banco | Rode o playlists-publicas.sql: a função lê a tabela profiles">

<img src="docs/readme/tables/erros.svg" width="791" alt="Tabela Erros do login por username: 'falta publicar a função' | Publique a função (tabela acima); 'O Supabase recusou a chamada' | Desligue Verify JWT nos detalhes da função; 'deu erro no servidor' | Veja os Logs da função; quase sempre falta rodar o SQL; 'Não consegui falar com a função' | Nome diferente de login-username ou sem conexão; 'Confirme seu e-mail' | A conta ainda não confirmou o e-mail; 'incorretos' | Username inexistente (ou conta sem username) ou senha errada">

</div>

---

<h3 align="center" id="username">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/username-dark.svg">
    <img alt="Username" src="docs/readme/titles/username-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/username.svg" width="791" alt="Tabela Username: Formato | 3 a 20 caracteres: letras minúsculas, números, ponto e underline; Pop-up | Contas sem username veem um pop-up que não fecha e pede o nome duas vezes; Troca | 2 trocas a cada 30 dias, com o limite aplicado no banco (profiles_guard); Conta | Clique na foto: @username, e-mail, números, trocar foto e username, e sair">

</div>

---

<h3 align="center" id="playlists-publicas">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/playlists-publicas-dark.svg">
    <img alt="Playlists públicas" src="docs/readme/titles/playlists-publicas-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/playlists.svg" width="791" alt="Tabela Playlists públicas: Aba | Playlists públicas, visível até sem login: capa, nome, @autor e faixas; Editar | Pop-up com capa (imagem ou GIF), nome, faixas (reordenar e tirar) e busca para adicionar; Postar | Exige username; as faixas privadas da playlist são publicadas junto; Capa | Sem escolha, vem da 1ª faixa com capa; na lista ela fica estática">

</div>

---

<h3 align="center" id="modo-editor">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/modo-editor-dark.svg">
    <img alt="Modo editor" src="docs/readme/titles/modo-editor-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/editor.svg" width="791" alt="Tabela Modo editor: Título e artista | Viram campos no próprio player; Capa | Mostra a prévia, sem gravar; Som | Os controles continuam; o que você deixar vale ao salvar; Salvar | Grava título, artista, capa e som; Cancelar | Desfaz tudo (ou Esc dentro dos campos)">

Fora do Modo editor, mexer nos efeitos só muda o que você ouve.

</div>

---

<h3 align="center" id="conta-admin">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/conta-admin-dark.svg">
    <img alt="Conta admin" src="docs/readme/titles/conta-admin-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Uma conta pode editar e apagar músicas da biblioteca pública. Os botões só aparecem para ela, mas quem decide é o Supabase, então os dois lados usam o mesmo e-mail.

<img src="docs/readme/tables/admin.svg" width="791" alt="Tabela Conta admin: 1 | Em app/js/state.js, troque ADMIN_EMAIL pelo e-mail da conta; 2 | Rode o SQL abaixo, trocando o e-mail dentro de is_admin()">

<details>
<summary>SQL da conta admin</summary>

<div align="left">

<div align="left">

```sql
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'seu-email@exemplo.com'
$$;

grant execute on function public.is_admin() to authenticated;

drop policy if exists "history: admin le" on public.history;
drop policy if exists "history: admin edita" on public.history;
drop policy if exists "history: admin apaga" on public.history;

create policy "history: admin le" on public.history
  for select to authenticated using (public.is_admin());
create policy "history: admin edita" on public.history
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "history: admin apaga" on public.history
  for delete to authenticated using (public.is_admin());

drop policy if exists "audio: admin gerencia" on storage.objects;
create policy "audio: admin gerencia" on storage.objects
  for all to authenticated
  using (bucket_id = 'audio' and public.is_admin())
  with check (bucket_id = 'audio' and public.is_admin());
```

</div>

</div>

</details>

</div>

---

<h3 align="center" id="limites">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/limites-dark.svg">
    <img alt="Limites" src="docs/readme/titles/limites-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/limites.svg" width="791" alt="Tabela Limites: Vídeo para extrair o áudio | 250 MB; Duração (extração, corte e download) | 15 minutos; Arquivo guardado na conta | 50 MB; Capa em GIF | 4 MB">

O WAV é grande (cerca de 10 MB por minuto em estéreo): acima de 50 MB toca, mas não é guardado na conta.

</div>

---

<h3 align="center" id="som">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/som-dark.svg">
    <img alt="Como o som é processado" src="docs/readme/titles/som-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/som.svg" width="791" alt="Tabela Como o som é processado: Slowed | 0 a 100% | Velocidade de 1.00x até 0.50x; Speed up | 0 a 100% | Velocidade de 1.00x até 1.80x; Reverb | 0 a 100% | Resposta de impulso de 3 s; Grave | 0 a 100% | Realce de até +15 dB abaixo de 140 Hz">

Slowed e speed up se anulam. O tom acompanha a velocidade, como num vinil.

</div>

---

<h3 align="center" id="cores">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/cores-dark.svg">
    <img alt="Cores" src="docs/readme/titles/cores-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/cores.svg" width="791" alt="Tabela Cores do Ouce: Principal | #4000FF; Preto | #0B0B0B; Cinza escuro | #0F0F0F">

A cor escolhida fica no `localStorage`; a da capa vale só para a música atual. No Frutiger Aero as cores são fixas.

</div>

---

<h3 align="center" id="atalhos">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/atalhos-dark.svg">
    <img alt="Atalhos" src="docs/readme/titles/atalhos-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/atalhos.svg" width="791" alt="Tabela Atalhos do teclado: Espaço | Tocar ou pausar; seta esquerda e seta direita | Voltar ou avançar 5 s; N e P | Próxima e anterior; F | Modo foco; Esc | Fechar painel ou sair do foco">

</div>

---

<h3 align="center" id="estrutura">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/estrutura-dark.svg">
    <img alt="Estrutura" src="docs/readme/titles/estrutura-light.svg" height="40">
  </picture>
</h3>

<div align="center">

<img src="docs/readme/tables/pastas.svg" width="791" alt="Tabela Pastas do projeto: app/ | O player: HTML, CSS, JS e assets; site/ | Página de info (ouce.site); supabase/ | SQL do banco e a função login-username; docs/readme/ | Imagens deste README">

<details>
<summary>Árvore completa de arquivos</summary>

<div align="left">

<div align="left">

```
Ouce/
├─ app/                    o player
│  ├─ index.html
│  ├─ assets/
│  │  ├─ covers/           capas automáticas (covers.json lista os arquivos)
│  │  └─ aero/bg.jpg       fundo do tema Frutiger Aero
│  ├─ css/                 tokens, base, layout, player, focus, library, components,
│  │                       editor, playlists, responsive, glass (tema), aero (tema), lite (modo leve)
│  └─ js/
│     ├─ main.js           ponto de entrada
│     ├─ config.js         dados do Supabase
│     ├─ supabase.js       cliente
│     ├─ state.js          estado global, elemento de áudio e conta admin
│     ├─ engine.js         grafo do Web Audio (reverb, grave)
│     ├─ player.js         reprodução e fila
│     ├─ effects.js        sliders e presets
│     ├─ library.js        listas e abas
│     ├─ suggest.js        busca com sugestões e filtros
│     ├─ tracks.js         envio, edição, publicação, exclusão, capas
│     ├─ editmode.js       Modo editor do player
│     ├─ autocover.js      capa automática da pasta assets/covers
│     ├─ download.js       exporta a música editada em WAV
│     ├─ editor.js         editor de corte com forma de onda
│     ├─ video.js          extrai o áudio de vídeos
│     ├─ playlists.js      playlists, publicação e carregamento das públicas
│     ├─ plEditor.js       pop-up de edição de playlist
│     ├─ profile.js        username: pop-up obrigatório, confirmação e limite de trocas
│     ├─ auth.js           login, cadastro, olho da senha, foto de perfil
│     ├─ captcha.js        caixinha "Não sou um robô" do Ouce
│     ├─ theme.js          temas e cor automática pela capa
│     ├─ light.js          luz do tema Liquid Glass (mouse)
│     ├─ perf.js           modo leve (automático ou escolhido em Configurações)
│     ├─ aero-icons.js     ícones de capa do tema Frutiger Aero
│     ├─ views.js          troca de telas e modo foco
│     ├─ visuals.js        equalizador de fundo e animações
│     ├─ stats.js          contadores do site
│     ├─ ui.js             avisos e utilitários de interface
│     ├─ yt-search.js      busca de músicas (ainda não ligada ao player)
│     └─ lib/              funções puras (dom, áudio, busca, imagem e capas embutidas, efeitos)
├─ site/                   página de info (ouce.site)
│  ├─ index.html           conteúdo, SEO e dados estruturados
│  ├─ robots.txt, sitemap.xml, vercel.json
│  ├─ assets/              logo, wordmark, imagem de compartilhamento, ícones
│  ├─ css/
│  └─ js/                  demo de áudio, mesa 3D da demo, cena 3D ligada à rolagem e menu mobile
├─ docs/readme/            imagens deste README (player animado e títulos)
└─ supabase/               schema.sql (banco completo) e playlists-publicas.sql (só o novo)
   └─ functions/login-username/   Edge Function do login só com o username
```

</div>

</div>

</details>

</div>

---

<h3 align="center" id="licenca">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/licenca-dark.svg">
    <img alt="Licença" src="docs/readme/titles/licenca-light.svg" height="40">
  </picture>
</h3>

<div align="center">

[PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/): código aberto para leitura, estudo, uso pessoal e modificação. Uso comercial precisa de autorização do autor (arquivo `LICENSE`).

</div>

---

<div align="center">

<br>

<img src="https://img.shields.io/badge/Impulsionado_por-Inovidable_Labs-4000FF?style=for-the-badge&labelColor=0B0B0B" alt="Impulsionado por Inovidable Labs">

</div>
