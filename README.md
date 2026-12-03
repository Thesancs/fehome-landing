# FEHOME · Landing page

Landing da FEHOME (marca de móveis de metal da Glass Metal): prateleira, sapateira e mesa com estrutura de aço.

Feito em Next.js (App Router) + TypeScript, sem dependências extras.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:3000.

## Onde editar

- **`lib/content.ts`**: WhatsApp, Instagram, oferta de Natal (desconto, validade, brinde), produtos, preços e perguntas frequentes. A maior parte das mudanças do dia a dia é aqui.
- **`app/page.tsx`**: textos e ordem das seções.
- **`components/HeroBanner.tsx`**: banner do topo com o carrossel de fotos.
- **`components/Collection.tsx`**: vitrine com filtros.
- **`app/globals.css`**: cores e estilos (cores da marca no topo do arquivo).
- **`public/images/`**: logo e fotos dos produtos.

## Antes de publicar

Preencha tudo o que está entre `[COLCHETES]` em `lib/content.ts`, principalmente o número do WhatsApp (só números, com 55 e DDD). Sem ele, os botões de compra não abrem a conversa.

## Deploy

Importe o repositório na Vercel (New Project → selecionar o repo). Não precisa de variáveis de ambiente.
