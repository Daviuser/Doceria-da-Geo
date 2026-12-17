# Doceria da Geo – cardápio digital

## Rodar
`npm install` e `npm run dev` (http://localhost:3000). Não precisa de banco.

## Editar
- Produtos: `src/data/products.ts` (preços no `build` em reais; internamente em centavos).
- Loja e WhatsApp: `src/config/store.ts` (`whatsapp` só com dígitos, com 55 e DDD).
- Venda por peso: substitua `pricing` do produto. Exemplos de formato (valores fictícios):
  - `{ mode: 'gram', cents: 12.5, min: 20, max: 100, step: 10, default: 30, custom: true }`
  - `{ mode: 'kg', cents: 9000, min: 100, max: 2000, step: 100, default: 500 }`
  - `{ mode: 'options', options: [{ grams: 30, cents: 400 }] }`
  - `minQty` define a quantidade mínima.

## Publicar na Vercel
Envie ao GitHub e importe o projeto. Nenhuma variável é obrigatória.

## Ainda não implementado
Telas do painel (dashboard, produtos, categorias, pedidos, configurações, relatórios), autenticação, upload e gravação de pedidos.
`/admin` e `/api/admin` respondem 404 sempre.

## Banco (futuro)
1. `npm i @prisma/client@6 && npm i -D prisma@6`
2. Crie o banco no Neon e defina `DATABASE_URL` em `.env`.
3. `npx prisma migrate dev`
4. Troque `src/services/catalog.ts` por consultas Prisma.

## Ativar o admin (futuro)
Implementar autenticação (ex.: Auth.js), criar o usuário com senha em hash, validar a sessão no servidor em cada rota e só então ajustar `src/middleware.ts` para considerar `ENABLE_ADMIN`.

## Revisar com a loja
- Nome: a logo diz "Doceria da Geo"; o briefing diz "Doces da Geo". Foi usado o da logo.
- A arte usa "$"; foi considerado real (R$).
- Preços de R$ 130 a R$ 180 não informam quantidade.
- Produtos sem legenda receberam nomes provisórios (veja `review` em cada item).
- Nenhuma gramagem foi informada: todos estão por preço fixo.
- Entrega, retirada, taxa e pagamentos precisam de confirmação.
- As fotos são recortes das artes, em baixa resolução; originais melhorariam a qualidade.
