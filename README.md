# Portfólio — Eduardo Fragoso

Site pessoal publicado em **[eduardosfragoso.github.io](https://eduardosfragoso.github.io/)**. HTML, CSS e JavaScript puros: **sem build, sem framework, sem requisição a terceiros** — abre com duplo clique e publica em qualquer hospedagem estática.

[![quality](https://github.com/EduardoSFragoso/eduardosfragoso.github.io/actions/workflows/quality.yml/badge.svg)](https://github.com/EduardoSFragoso/eduardosfragoso.github.io/actions/workflows/quality.yml)

## O que tem aqui

- **PT-BR e inglês** com um botão no topo (a escolha fica salva no navegador).
- **Tema escuro e claro** (também persistido, com fallback para o tema do sistema na primeira visita).
- Screenshots reais dos projetos, capturados das páginas em produção.
- Layout responsivo, animações de entrada com `prefers-reduced-motion` respeitado.
- Sem rastreadores, sem cookies, sem chamadas de API em tempo de execução.
- Fontes **self-hosted** (Inter e JetBrains Mono, subset latin, arquivos variáveis): a página não faz nenhuma requisição a domínio externo.

## Estrutura

```text
personal_site/
├── index.html              página única (PT-BR por padrão, tradução via JS)
├── 404.html                página de erro do GitHub Pages
├── .nojekyll               impede o Jekyll de processar os arquivos
├── lighthouserc.json       orçamento de performance, acessibilidade e SEO
├── package.json            ferramentas de desenvolvimento (não vão para produção)
├── .github/workflows/      CI: formatação, HTML, links e Lighthouse
└── assets/
    ├── css/styles.css      design tokens, layout e movimento
    ├── js/site.js          tradução, tema, revelação no scroll e scrollspy
    ├── fonts/              Inter e JetBrains Mono (woff2, subset latin)
    ├── favicon.svg         monograma "EF"
    └── img/                screenshots (.webp com fallback .jpg) e og.jpg
```

## Rodar localmente

```bash
npm run serve        # python -m http.server 4321
# abra http://127.0.0.1:4321
```

Também funciona abrindo `index.html` direto no navegador.

## Qualidade

O site é estático, então os testes são sobre o que dá para quebrar sem ninguém notar: markup inválido, link morto, tradução faltando, contraste baixo, página lenta.

```bash
npm install
npm test             # prettier --check + html-validate
npm run format       # prettier --write
npm run lint:links   # lychee (opcional, requer o binário instalado)
```

O CI roda em cada push e pull request:

| Job | Ferramenta | O que garante |
| --- | --- | --- |
| Formatting | Prettier | estilo consistente em HTML, CSS, JS e JSON |
| HTML validation | html-validate | markup válido nos dois arquivos HTML |
| Link check | lychee | nenhum link 200 quebrou lá fora |
| Lighthouse | Lighthouse CI | performance, acessibilidade, boas práticas e SEO acima do orçamento |

Medido localmente em 23/12/2026: **100** em performance, acessibilidade, boas práticas e SEO (desktop), LCP de 0.4 s e CLS 0.

## Publicação

O repositório é o site de usuário do GitHub Pages, então publica na raiz do domínio:

1. Push na branch `main`.
2. **Settings → Pages**: *Deploy from a branch* → `main` → `/ (root)`.
3. O site fica em `https://eduardosfragoso.github.io/`.

Os caminhos são relativos, então o site também funciona em subcaminho (`usuario.github.io/portfolio`) — com uma exceção: o link de retorno do `404.html` aponta para `/`.

### Domínio próprio (quando houver)

1. Crie um arquivo `CNAME` na raiz com o domínio (ex.: `eduardofragoso.dev`).
2. No DNS, aponte o apex para os IPs do GitHub Pages e o `www` para `usuario.github.io`.
3. Em **Settings → Pages**, marque *Enforce HTTPS*.
4. Troque `https://eduardosfragoso.github.io/` pelas novas URLs em `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image` e o `url` do JSON-LD.

## Como editar

| O que mudar | Onde |
| --- | --- |
| Textos dos projetos (PT e EN) | `index.html` (conteúdo em português) + objeto `copy` em `assets/js/site.js` |
| Links de "Ver ao vivo" e "Código" | `index.html`, dentro de cada `<article class="project">` |
| Cores, tipografia e espaçamento | variáveis no topo de `assets/css/styles.css` |
| Screenshots | substitua os pares `assets/img/<projeto>.webp` e `.jpg` (mesma proporção 16:10) |
| E-mail e LinkedIn | bloco comentado na seção `#contato` do `index.html` |

Ao editar textos, mantenha as duas versões (português no HTML e no dicionário `pt`, inglês no dicionário `en`): o HTML é o que aparece sem JavaScript, o dicionário é o que o botão de idioma usa.

## Atualizar os screenshots

São quatro arquivos e eles mudam uma vez por ano, então não vale um script no repositório: o comando abaixo (Chrome em modo headless) reproduz exatamente os arquivos que estão aqui, em 1440×900 com fator 2.

```bash
"C:\Program Files\Google\Chrome\Application\chrome.exe" \
  --headless=new --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1440,900 --virtual-time-budget=15000 \
  --screenshot="assets/img/ragnarok-atlas.png" \
  "https://eduardosfragoso.github.io/ragnarok_atlas/"
```

Depois converta o PNG para os dois formatos servidos pelo `<picture>`:

```bash
ffmpeg -i ragnarok-atlas.png -vf scale=1440:-2 -c:v libwebp -quality 82 assets/img/ragnarok-atlas.webp
ffmpeg -i ragnarok-atlas.png -vf scale=1440:-2 -q:v 4 assets/img/ragnarok-atlas.jpg
```

Duas particularidades: o Campeões Favoritos redireciona a raiz para o login, então a captura usa a rota `#/champion/Annie`; e o `og.jpg` vem de uma captura da própria página em 1200×630.

```bash
"...chrome.exe" --headless=new --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1200,630 --virtual-time-budget=15000 \
  --screenshot="og.png" "https://eduardosfragoso.github.io/"
```

## Licença

[MIT](LICENSE) para o código. Os projetos apresentados têm seus próprios repositórios e licenças. Inter e JetBrains Mono são distribuídas sob a SIL Open Font License.
