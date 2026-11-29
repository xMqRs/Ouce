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

<p>Player de música no navegador com slowed, reverb e speed up em tempo real.<br>Cada pessoa guarda a própria biblioteca, monta playlists e pode publicar faixas para qualquer um ouvir.</p>

</div>

---

<h3 align="center" id="instalacao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/instalacao-dark.svg">
    <img alt="Instalação" src="docs/readme/titles/instalacao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Requer Node.js 20+ (só para servir os arquivos) e um projeto no [Supabase](https://supabase.com).

<div align="left">

```bash
git clone https://github.com/Ouce-Project/Ouce
cd Ouce
```

</div>

Não há dependências para instalar. Tudo é HTML, CSS e módulos ES puros.

</div>

---

<h3 align="center" id="configuracao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/configuracao-dark.svg">
    <img alt="Configuração" src="docs/readme/titles/configuracao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Edite `app/js/config.js` (o modelo está em `app/js/config.example.js`):

| Variável | Obrigatória | Padrão |
|---|---|---|
| `supabaseUrl` | Sim | nenhum |
| `supabaseAnonKey` | Sim | nenhum |
| `bucket` | Não | `audio` |

> [!IMPORTANT]
> Rode `supabase/schema.sql` no SQL Editor do seu projeto antes de abrir o site. Sem ele não existem as tabelas, o bucket nem as políticas, e login, histórico, playlists e biblioteca pública não funcionam.
>
> Se o seu banco já existe de antes, rode só `supabase/playlists-publicas.sql`: ele cria os perfis (`@username`) e as playlists públicas e pode ser repetido sem problema. Sem ele o app continua funcionando, mas o username e as playlists públicas não.

A chave `anon` é pública por natureza: ela vai para o navegador de qualquer jeito, por isso o `config.js` é versionado e a Vercel consegue publicá-lo. Quem protege os dados são as políticas de RLS do `schema.sql`. Nunca use a chave `service_role` aqui.

O schema foi reconstruído a partir de como o código usa as tabelas. Se você já tem um banco rodando, confira os tipos das colunas antes de aplicar.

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

Abrir o `index.html` direto pelo explorador de arquivos não funciona, porque o player usa módulos ES e o navegador bloqueia imports em `file://`.

</div>

---

<h3 align="center" id="publicacao">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/publicacao-dark.svg">
    <img alt="Publicação" src="docs/readme/titles/publicacao-light.svg" height="40">
  </picture>
</h3>

<div align="center">

O repositório tem duas pastas publicáveis, cada uma em um projeto da Vercel (Framework Preset `Other`, sem build):

| Projeto | Root Directory | Domínio |
|---|---|---|
| Página de info | `site` | `ouce.site` (e `www.ouce.site` redirecionando) |
| Player | `app` | `app.ouce.site` |

DNS na Hostinger (Domínios, DNS / Servidores de nomes):

| Tipo | Nome | Valor |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `app` | valor exibido pela Vercel no domínio |
| CNAME | `www` | valor exibido pela Vercel no domínio |

Apague antes os registros A, AAAA e o `www` padrão que a Hostinger cria. No Supabase, em Authentication, URL Configuration, use `https://app.ouce.site` como Site URL e `https://app.ouce.site/**` em Redirect URLs.

Para aparecer no Google, adicione `ouce.site` como propriedade de domínio no Search Console (a verificação é um registro TXT no DNS da Hostinger) e envie o sitemap `https://ouce.site/sitemap.xml`.

Depois de publicar uma mudança de visual e não ver diferença, faça um recarregamento forçado (`Ctrl+Shift+R`). Os CSS dos temas têm `?v=` no link do `index.html`; suba o número quando mudar um deles.

</div>

---

<h3 align="center" id="o-que-tem">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/o-que-tem-dark.svg">
    <img alt="O que tem" src="docs/readme/titles/o-que-tem-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Slowed, speed up, reverb e grave ajustáveis na hora, com presets

Vinil que gira junto com a velocidade e, atrás de tudo, uma linha de barras que reage ao áudio, com uma luz bem leve na cor do tema embaixo

O reverb aparece como discos empilhados atrás do vinil: quanto mais reverb, mais ecos

Capa em 3D com espessura e vinil que sai por trás; o cartão inclina ao passar o mouse

Modo foco com cartão largo, detalhes na cor do tema e painel de efeitos flutuante

Três temas: Padrão, Liquid Glass e Frutiger Aero, escolhidos em Configurações

Modo editor no player: título, artista, capa (inclusive GIF) e som só mudam quando você salva

Etiqueta embaixo do artista mostrando de onde a música está tocando: Biblioteca, Histórico ou Playlist com o nome

Capa automática da biblioteca do Ouce para músicas sem capa embutida

Download da música já editada, em WAV, com os efeitos aplicados

Extração de áudio de vídeos (MP4, WebM, MOV e outros que o navegador abra)

Editor de corte com forma de onda: mantém ou remove um trecho

A cor do site acompanha a capa da música, ou fica na cor que você escolher em hex

Histórico, playlists e biblioteca pública com login

Username (`@nome`) em cada conta, escolhido no cadastro; o login aceita e-mail ou username

Cadastro com confirmação de senha (mínimo de 6 caracteres), olho para ver a senha e captcha

Playlists públicas: qualquer pessoa pode postar uma playlist na biblioteca, com capa, nome, autor e número de faixas

Busca na biblioteca com sugestões enquanto digita (ignora acentos, aceita pequenos erros de digitação, destaca o trecho encontrado) e filtros por Slowed, Speed up, Reverb e Grave

Upload por clique ou arrastando arquivos, com capa lida direto do arquivo (MP3 em ID3v2.2, v2.3 e v2.4, FLAC e M4A)

Layout para desktop e celular

</div>

---

<h3 align="center" id="temas">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/temas-dark.svg">
    <img alt="Temas" src="docs/readme/titles/temas-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Em Configurações, na seção Tema. A escolha fica no `localStorage` (`ouce_style`) e é aplicada antes da página aparecer, sem piscar o tema antigo. Os temas só mudam o visual: nenhum deles move ou redimensiona elementos.

| Tema | Arquivo | Como é |
|---|---|---|
| Padrão | `css/tokens.css` e demais | Escuro, com a cor da capa |
| Liquid Glass | `css/glass.css` | Vidro quase transparente com a cor da capa ao fundo. O reflexo e a borda iluminada dos painéis seguem a luz do mouse (`js/light.js`); no modo leve (celular) a luz fica parada |
| Frutiger Aero | `css/aero.css` | Céu e água desfocados ao fundo (`assets/aero/bg.jpg`), vidro com gloss, botões em forma de bolha e ícones no lugar das capas |

No Frutiger Aero a paleta é fixa (azul e verde-água, com um verde de folha no botão de tocar). A cor da capa e a cor personalizada ficam desligadas, e a seção de cor some das configurações. Ao voltar para outro tema, a cor da capa volta.

As capas viram ícones de vidro desenhados em SVG (`js/aero-icons.js`). O ícone é fixo para cada música: vem de palavras do título ou do artista (por exemplo, "love" vira coração e "night" vira lua) e, sem nenhuma palavra reconhecida, usa um ícone neutro escolhido pelo nome. As capas reais e os GIFs continuam guardados e voltam ao trocar de tema.

Para trocar a foto de fundo do Frutiger Aero, substitua `app/assets/aero/bg.jpg`. Uma imagem em 1920x1080 e até uns 200 KB é suficiente, porque ela aparece desfocada.

</div>

---

<h3 align="center" id="desempenho">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/desempenho-dark.svg">
    <img alt="Desempenho e áudio no celular" src="docs/readme/titles/desempenho-light.svg" height="40">
  </picture>
</h3>

<div align="center">

**Modo leve** (`js/perf.js` e `css/lite.css`): liga sozinho em tela pequena, aparelho de toque, pouca memória (4 GB ou menos), poucos núcleos ou economia de dados. Em Configurações há uma chave para ligar ou desligar à mão, e essa escolha vale mais que a automática. Ele diminui o desfoque, tira animações, reduz o vinil a uma camada de eco, limita as barras de fundo a ~30 quadros por segundo e encurta o reverb (1,6 s em vez de 3 s).

**Áudio** (`js/engine.js`): o contexto de áudio usa `latencyHint: 'playback'` (buffers maiores, menos estalos), o reverb só entra no grafo quando há reverb (sem ele a convolução não gasta processador), o contexto volta a tocar sozinho depois de uma interrupção do iOS (ligação, tela bloqueada) e `navigator.audioSession` fica em `playback`, para o som não ser calado pela chave de silêncio do iPhone.

**Primeiro toque:** celular só deixa o áudio tocar depois de um toque. O Ouce "libera" o áudio no primeiro toque na tela, então a música toca sozinha depois de baixar o arquivo ou ao passar para a próxima. Se o navegador ainda bloquear, aparece um aviso em vez de ficar mudo.

**Tela de bloqueio:** play, pausa, anterior, próxima, avançar, voltar e a barra de progresso funcionam pela Media Session.

**Temas de vidro:** o fundo do Liquid Glass é parado e o do Frutiger Aero é uma imagem já desfocada (`assets/aero/bg.jpg`, e `bg-m.jpg` menor para o celular). O cartão do player, o mini player e o aviso não usam `backdrop-filter`, porque o vinil girando dentro de um painel com desfoque obriga a GPU a refazer o desfoque a cada quadro.

</div>

---

<h3 align="center" id="capas">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/capas-dark.svg">
    <img alt="Capas" src="docs/readme/titles/capas-light.svg" height="40">
  </picture>
</h3>

<div align="center">

A capa escolhida em Modo editor aceita JPG, PNG, WebP e GIF. JPG e PNG viram um quadrado de 512 px; o GIF é guardado como está para continuar animado (até 4 MB).

Se o arquivo de áudio não trouxer capa, o Ouce sorteia uma imagem ou GIF da pasta `app/assets/covers/` e não repete a mesma duas vezes seguidas. A capa automática fica guardada na música como uma referência (`ouce:arquivo.gif`), sem copiar o arquivo para o Storage.

Para incluir uma capa automática nova, coloque o arquivo na pasta (nome só com letras, números, `-`, `_` e `.`) e acrescente uma linha em `app/assets/covers/covers.json`:

<div align="left">

```json
{ "file": "nome.gif" }
```

</div>

Use só imagens que você pode usar publicamente. Se o `covers.json` não carregar, o app usa uma lista padrão com `ponte-neve.gif`.

</div>

---

<h3 align="center" id="cadastro-e-login">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/cadastro-e-login-dark.svg">
    <img alt="Cadastro e login" src="docs/readme/titles/cadastro-e-login-light.svg" height="40">
  </picture>
</h3>

<div align="center">

**Senha:** no cadastro há o campo de confirmação, e as duas precisam coincidir e ter no mínimo 6 caracteres (o aviso aparece enquanto digita). Cada campo de senha tem um olho (Remix Icon) para mostrar ou esconder o que foi digitado.

**Captcha:** a caixinha "Não sou um robô" aparece no login e no cadastro. É a verificação do próprio Ouce (`js/captcha.js`): uma isca escondida, um tempo mínimo com o pop-up aberto e só vale clique de verdade. Barra robôs simples; não é uma proteção forte.

**Login só com o username:** o campo de login aceita o e-mail ou o `@username`. O e-mail das pessoas não vai para o navegador, então a busca acontece na Edge Function `supabase/functions/login-username`, que acha o e-mail, faz o login pelo Supabase Auth (o limite de tentativas continua valendo) e devolve só a sessão. Sem a função publicada, o login por e-mail funciona normal e o app avisa que o login por username ainda não foi ativado.

Para publicar a função:

**1. Pelo painel:** Edge Functions, Deploy a new function, nome `login-username`, cole o conteúdo de `supabase/functions/login-username/index.ts` e publique. Nos detalhes da função, desligue **Verify JWT**.

**2. Pelo terminal:** `supabase functions deploy login-username --no-verify-jwt`.

**3.** Rode também o `supabase/playlists-publicas.sql` (a função lê a tabela `profiles`) e use um username que já esteja salvo na conta.

Se o login por username der erro, a mensagem diz o motivo (e o console do navegador mostra a resposta da função):

| Mensagem | O que fazer |
|---|---|
| "falta publicar a função login-username" | Publicar a função (passos acima) |
| "O Supabase recusou a chamada" | Desligar **Verify JWT** nos detalhes da função |
| "A função login-username deu erro no servidor" | Abrir Edge Functions, `login-username`, Logs. Quase sempre é o SQL `playlists-publicas.sql` que ainda não foi rodado |
| "Não consegui falar com a função" | A função não está publicada com esse nome, ou a conexão caiu |
| "Confirme seu e-mail antes de entrar" | A conta ainda não confirmou o e-mail |
| "E-mail, username ou senha incorretos" | Username que não existe (ou conta sem username) ou senha errada |

**Limite de tentativas:** o Supabase limita os logins por IP (por padrão 30 a cada 5 minutos). Os logins por username chegam ao Supabase vindos da função, então dividem o mesmo limite; se o site tiver muito movimento, aumente esse limite em Authentication, Rate Limits.

</div>

---

<h3 align="center" id="username">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/username-dark.svg">
    <img alt="Username" src="docs/readme/titles/username-light.svg" height="40">
  </picture>
</h3>

<div align="center">

No cadastro há um campo de username (3 a 20 caracteres: letras minúsculas, números, ponto e underline). Ele aparece como `@nome` nas playlists públicas.

Quem já tinha conta e ainda não tem username vê um pop-up ao entrar. Ele não fecha até o username ser definido, pede o nome duas vezes para confirmar e tem só a saída "Sair da conta".

Em Configurações dá para trocar o username: 2 trocas a cada 30 dias. O limite é aplicado no banco (`profiles_guard`), e não só no app. A primeira escolha não conta como troca.

O pop-up da conta (clique na sua foto, no menu lateral) mostra a foto, o `@username`, o e-mail, desde quando você é membro e quantas músicas, públicas e playlists você tem. Dele dá para trocar a foto, trocar o username e sair. Fecha pelo X no canto.

Os perfis ficam na tabela `profiles` (só `id` e `username`, legíveis por todos; o e-mail nunca é exposto).

</div>

---

<h3 align="center" id="playlists-publicas">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/playlists-publicas-dark.svg">
    <img alt="Playlists públicas" src="docs/readme/titles/playlists-publicas-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Na Biblioteca há a aba **Playlists públicas**, que qualquer pessoa pode ver, mesmo sem login. Cada cartão mostra a capa, o nome, o `@autor` e quantas faixas tem.

O dono da playlist tem, na aba Playlists e na aba pública, os botões de editar e de postar (globo). Em **Editar** abre um pop-up com capa (imagem ou GIF até 4 MB), nome, a lista de faixas (dá para reordenar e tirar), a chave "Postar na biblioteca pública" e uma busca com seleção para adicionar músicas, tanto das suas quanto da biblioteca pública. Nada é gravado até tocar em **Salvar**.

Para postar é preciso ter username. As faixas privadas de uma playlist postada são publicadas junto, para que todos consigam ouvir.

A capa da playlist, quando não é escolhida, vem da primeira faixa que tiver capa. Na lista a capa aparece estática, mesmo sendo GIF; o GIF anima no pop-up de edição.

</div>

---

<h3 align="center" id="modo-editor">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/modo-editor-dark.svg">
    <img alt="Modo editor" src="docs/readme/titles/modo-editor-light.svg" height="40">
  </picture>
</h3>

<div align="center">

O botão "Modo editor" fica ao lado de Cortar e Publicar, nas músicas que você pode editar. Dentro dele:

Título e artista viram campos no próprio player

O botão Capa mostra a nova capa como prévia, sem gravar ainda

Os controles de som continuam funcionando

**Salvar** grava título, artista, capa e o som que você deixou. **Cancelar** (ou `Esc` dentro dos campos de título e artista) desfaz tudo

Fora do modo editor, mexer em slowed, reverb ou nos outros controles só muda o que você ouve. Nada é gravado na música, nem nas publicadas. Título e artista também continuam editáveis pela biblioteca e pelo histórico.

</div>

---

<h3 align="center" id="conta-admin">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/conta-admin-dark.svg">
    <img alt="Conta admin" src="docs/readme/titles/conta-admin-light.svg" height="40">
  </picture>
</h3>

<div align="center">

Uma conta pode editar e apagar músicas da biblioteca pública mesmo que não sejam dela. Os botões só aparecem no app para essa conta, mas quem decide a permissão de verdade são as políticas do Supabase, então os dois lados precisam usar o mesmo e-mail:

**1.** Em `app/js/state.js`, troque `ADMIN_EMAIL` pelo e-mail da conta.

**2.** Rode o SQL abaixo no SQL Editor, trocando o e-mail da função `is_admin()`. Ele pode ser repetido sem problema, porque as políticas são recriadas.

<details>
<summary>SQL da conta admin</summary>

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

</details>

A conta admin é identificada pelo e-mail do token de login. Isso é seguro enquanto o Supabase exigir confirmação para trocar o e-mail da conta.

</div>

---

<h3 align="center" id="limites">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/limites-dark.svg">
    <img alt="Limites" src="docs/readme/titles/limites-light.svg" height="40">
  </picture>
</h3>

<div align="center">

| Item | Limite |
|---|---|
| Vídeo para extrair o áudio | 250 MB |
| Duração do áudio (extração, corte e download) | 15 minutos |
| Arquivo guardado na conta | 50 MB (o limite padrão de upload do Supabase) |
| Capa em GIF | 4 MB |

A extração e o corte geram arquivos WAV, que são grandes (cerca de 10 MB por minuto em estéreo). Arquivos acima de 50 MB tocam normalmente, mas não são guardados na conta.

</div>

---

<h3 align="center" id="som">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/som-dark.svg">
    <img alt="Como o som é processado" src="docs/readme/titles/som-light.svg" height="40">
  </picture>
</h3>

<div align="center">

| Controle | Faixa | O que faz |
|---|---|---|
| Slowed | 0 a 100% | Velocidade de 1.00x até 0.50x |
| Speed up | 0 a 100% | Velocidade de 1.00x até 1.80x |
| Reverb | 0 a 100% | Mistura o áudio com uma resposta de impulso de 3 s |
| Grave | 0 a 100% | Realce de até +15 dB abaixo de 140 Hz |

Slowed e speed up se anulam. O tom acompanha a velocidade (`preservesPitch` desligado), como num vinil de verdade.

</div>

---

<h3 align="center" id="cores">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/cores-dark.svg">
    <img alt="Cores" src="docs/readme/titles/cores-light.svg" height="40">
  </picture>
</h3>

<div align="center">

| Uso | Hex |
|---|---|
| Principal | ![#4000ff](https://img.shields.io/badge/-%234000FF-4000ff?style=flat-square) |
| Preto | ![#0B0B0B](https://img.shields.io/badge/-%230B0B0B-0B0B0B?style=flat-square) |
| Cinza escuro | ![#0F0F0F](https://img.shields.io/badge/-%230F0F0F-0F0F0F?style=flat-square) |

Os tons de destaque (`--accent-hi`, `--accent-lo`) são derivados da cor principal em `app/js/theme.js`. O logo "ouce" (`site/assets/wordmark.png` e `logo.png`) fica nos espaços grandes. O símbolo de música (`symbol.png`, `icon.png`) fica nos pequenos, como o ícone da barra e da aba. Todos os ícones são brancos sobre a cor principal. A cor escolhida fica no `localStorage` (`ouce_pref_accent`); a que vem da capa vale só para a música atual e some ao recarregar. No tema Frutiger Aero essas cores não valem (veja Temas).

</div>

---

<h3 align="center" id="atalhos">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/atalhos-dark.svg">
    <img alt="Atalhos" src="docs/readme/titles/atalhos-light.svg" height="40">
  </picture>
</h3>

<div align="center">

| Tecla | Ação |
|---|---|
| `Espaço` | Tocar ou pausar |
| `←` `→` | Voltar ou avançar 5 s |
| `N` `P` | Próxima e anterior |
| `F` | Modo foco |
| `Esc` | Fechar painel de efeitos ou sair do foco (nos campos do Modo editor, cancela a edição) |

</div>

---

<h3 align="center" id="estrutura">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/estrutura-dark.svg">
    <img alt="Estrutura" src="docs/readme/titles/estrutura-light.svg" height="40">
  </picture>
</h3>

<div align="center">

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

---

<h3 align="center" id="licenca">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/titles/licenca-dark.svg">
    <img alt="Licença" src="docs/readme/titles/licenca-light.svg" height="40">
  </picture>
</h3>

<div align="center">

[PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/). O código é aberto para leitura: você pode estudar, copiar para uso pessoal e modificar. Uso comercial precisa de autorização do autor. Veja o arquivo `LICENSE`.

</div>

---

<div align="center">

<br>

<img src="https://img.shields.io/badge/Impulsionado_por-Inovidable_Projects-4000FF?style=for-the-badge&labelColor=0B0B0B" alt="Impulsionado por Inovidable Projects">

</div>
