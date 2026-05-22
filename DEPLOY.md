# Deploy primoslavanderia.com.br

Guia passo a passo. Tempo total: ~30 minutos.

## Visão geral

```
registro.br (domínio)  →  Cloudflare DNS  →  Cloudflare Pages (hospedagem)
```

Custo: zero. SSL automático. CDN global. Sem limite de tráfego pra esse uso.

---

## Parte 1 · Criar conta Cloudflare (2 min)

1. Acessa https://dash.cloudflare.com/sign-up
2. Cria conta com email + senha forte. Recomendado: usa o mesmo email do Gmail da Primos.
3. Confirma o email.
4. Pula a tela de "Add a site" por enquanto. A gente vai adicionar depois pela rota certa.

---

## Parte 2 · Adicionar o domínio na Cloudflare (5 min)

1. No dashboard Cloudflare, clica em **Add a Site**
2. Digita: `primoslavanderia.com.br`
3. Escolhe o plano **Free** (sempre Free, R$ 0/mês). Continue.
4. Cloudflare vai escanear DNS existente. Como o domínio é novo, não vai achar nada. Pula.
5. **Cloudflare vai te dar 2 nameservers** (formato `xxx.ns.cloudflare.com`). Anota os dois.

Exemplo do que vai aparecer:
```
arnold.ns.cloudflare.com
betty.ns.cloudflare.com
```
(os nomes mudam por conta)

---

## Parte 3 · Trocar nameservers no registro.br (5 min · espera 1-24h)

1. Entra em https://registro.br
2. Faz login na conta que comprou o domínio
3. Vai em **Meus Domínios** → clica em `primoslavanderia.com.br`
4. Procura a seção **Servidores DNS** (geralmente botão "Alterar Servidores DNS" ou "Configurar DNS")
5. **Apaga** os servidores atuais (ns1.dnshost.com.br ou similar)
6. **Adiciona** os 2 nameservers que a Cloudflare te deu:
   - `arnold.ns.cloudflare.com` (o teu vai ser diferente)
   - `betty.ns.cloudflare.com`
7. Salva.

**Propagação**: leva de 30 minutos a 24 horas. Cloudflare vai te mandar email confirmando quando ativo. Pode seguir os outros passos enquanto isso.

---

## Parte 4 · Criar projeto no Cloudflare Pages (10 min)

### Opção A · Upload direto (mais simples, recomendado)

1. No dashboard Cloudflare, menu lateral esquerdo: **Workers & Pages**
2. Clica em **Create application** → aba **Pages** → **Upload assets**
3. Nome do projeto: `primoslavanderia` (ou `primos-lavanderia`)
4. **Compacta a pasta `primoslavanderia-site` em um .zip** (Windows: clica direito → "Comprimir em arquivo ZIP")
5. Arrasta o .zip pra área de upload do Cloudflare
6. Clica em **Deploy site**
7. Em ~30 segundos o site sobe num endereço temporário tipo `primoslavanderia.pages.dev`. Testa e confirma que carrega.

### Opção B · GitHub (se quiser versionar)

1. Cria repo privado no GitHub com o conteúdo da pasta `primoslavanderia-site/`
2. No Cloudflare Pages: **Create application** → **Pages** → **Connect to Git**
3. Autoriza Cloudflare no GitHub e seleciona o repo
4. Build settings: deixa tudo vazio (não tem build, é estático)
5. Deploy

---

## Parte 5 · Conectar domínio custom ao projeto Pages (5 min)

1. Dentro do projeto Pages no Cloudflare, clica na aba **Custom domains**
2. Clica **Set up a custom domain**
3. Digita: `primoslavanderia.com.br` → **Continue**
4. Cloudflare vai detectar que o domínio já está na conta e configurar o DNS sozinho (cria registros CNAME automaticamente)
5. Em alguns minutos: domínio ativo + SSL provisionado automaticamente
6. Repete o processo pro subdomínio `www.primoslavanderia.com.br` se quiser que `www` também funcione

Aguarda 5-15 minutos. Tu vai conseguir acessar https://primoslavanderia.com.br com cadeado verde.

---

## Parte 6 · Configurar redirects www → root (recomendado, 2 min)

Pra `www.primoslavanderia.com.br` sempre redirecionar pra `primoslavanderia.com.br`:

1. Cloudflare dashboard → seleciona o domínio
2. Menu **Rules** → **Redirect Rules** → **Create rule**
3. Nome: `WWW para root`
4. If: `Hostname` `equals` `www.primoslavanderia.com.br`
5. Then: Redirect to `Static URL` → `https://primoslavanderia.com.br${URI}`
6. Status code: **301**
7. Salvar.

---

## Parte 7 · Tracking IDs (substituir placeholders)

No arquivo `index.html`, **encontra e substitui** os 2 placeholders:

### GA4 Measurement ID
Pra criar:
1. Vai em https://analytics.google.com → Admin (engrenagem inferior esquerda)
2. **Criar propriedade** → nome "Primos Lavanderia" → moeda BRL → fuso de SP
3. Detalhes da empresa: Pequena, Sites, geração de leads
4. Cria fluxo de dados Web → URL `https://primoslavanderia.com.br` → nome "Site Primos"
5. Copia o **Measurement ID** (formato `G-XXXXXXXXXX`)

No `index.html`, substitui **ambas as ocorrências** de `G-XXXXXXXXXX` pelo ID.

### Meta Pixel ID
Pra criar:
1. Vai em https://business.facebook.com → Configurações da empresa → Fontes de dados → Pixels
2. **Adicionar** → nome "Primos Lavanderia" → URL do site
3. Copia o **ID do Pixel** (formato 16 dígitos)

No `index.html`, substitui **ambas as ocorrências** de `PIXEL_ID_AQUI` pelo ID.

Depois de substituir, faz upload do `index.html` atualizado no Cloudflare Pages (mesmo método da Parte 4).

---

## Parte 8 · Adicionar o site no GMN

1. Painel admin GMN → Editar perfil → Contato → Site → Adicionar
2. Cola: `https://primoslavanderia.com.br`
3. Salvar
4. Aguarda revisão do Google (10 min)

A partir daqui o GMN vira input qualificado pra Google Ads campanhas de **Visitas a Lojas Locais** (que precisam de site).

---

## Parte 9 · Verificação final

Checklist depois do deploy:

- [ ] https://primoslavanderia.com.br carrega com cadeado verde
- [ ] Todas as fotos aparecem (galeria, hero, "Por que")
- [ ] Botão WhatsApp abre conversa com (51) 99658-8666
- [ ] Mapa do Google embedado mostra a Primos
- [ ] Site responsivo no celular (testa puxando o link no WhatsApp)
- [ ] GA4 mostra "1 usuário ativo" quando tu abre o site num modo anônimo (Tempo Real)
- [ ] Meta Pixel: instala extensão **Meta Pixel Helper** no Chrome e confirma que detecta o pixel

---

## Problemas comuns

**"Domínio não resolve"** depois de mudar nameserver no registro.br: aguarda mais. Pode levar 24h em ISPs lentos. Testa em https://www.whatsmydns.net/#NS/primoslavanderia.com.br

**"SSL inválido"** logo após conectar custom domain: aguarda 15 min. O Cloudflare provisiona certificado Let's Encrypt automático mas leva alguns minutos.

**"Fotos não aparecem"**: confere que a pasta `images/` foi incluída no zip que tu subiu.

**"GA4 não registra visitas"**: tu lembrou de substituir os 2 `G-XXXXXXXXXX` no HTML? E o ID começa exatamente com `G-`?
