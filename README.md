# Site Primos Lavanderia · primoslavanderia.com.br

Landing page única pra lavanderia de autosserviço em Guaíba/RS.

## Stack

- HTML5 + CSS (Tailwind via CDN) + JavaScript vanilla
- Hospedagem: Cloudflare Pages
- Tracking: GA4 + Meta Pixel
- Domínio: registro.br

## Estrutura

```
primoslavanderia-site/
├── index.html          # Página única com todas as sections
├── styles.css          # CSS custom (botões, animações)
├── script.js           # Tracking + ano dinâmico
├── favicon.svg         # Favicon
├── robots.txt          # SEO
├── sitemap.xml         # SEO
├── _headers            # Headers de segurança (Cloudflare)
├── DEPLOY.md           # Guia passo a passo de deploy
├── README.md           # Este arquivo
└── images/             # Fotos do site
    ├── fachada.jpg     # Foto principal (hero, og)
    ├── interior-1.jpg  # Seção "Por que" esquerda
    ├── maquina-1.jpg   # Seção "Por que" direita
    ├── og-cover.jpg    # Open Graph (compartilhamento)
    └── galeria-1..6.jpg # Galeria
```

## Como editar conteúdo

- **Textos**: tudo em `index.html`, organizado por section comentada.
- **Cores**: variáveis no topo do `styles.css` e no Tailwind config dentro do `index.html`.
- **Trocar fotos**: substitui o arquivo na pasta `images/` mantendo o mesmo nome.
- **Trocar telefone WhatsApp**: busca `5551996588666` no `index.html` e substitui.

## Deploy

Ver `DEPLOY.md`.

## Antes de subir pra produção

1. Substituir `G-XXXXXXXXXX` (GA4) e `PIXEL_ID_AQUI` (Meta Pixel) no `index.html`
2. Confirmar que todas as fotos da pasta `images/` estão presentes
3. Testar localmente abrindo `index.html` no navegador
