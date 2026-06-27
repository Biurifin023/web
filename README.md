# Refund — Web

Repositório do sistema de solicitação e gestão de reembolsos de despesas corporativas.

Este projeto começou como uma aplicação frontend desenvolvida durante uma aula prática da [Rocketseat](https://www.rocketseat.com.br/) sobre **Tailwind CSS com React**. A partir daí, o trabalho foi estendido para incluir a integração completa com API, autenticação, upload de comprovantes e demais funcionalidades de um fluxo real de reembolso.

## Sobre o processo de desenvolvimento

O processo de implementação documentado neste repositório fez parte da evolução do projeto além da interface inicial. Isso incluiu:

- **Backend** — API REST com Express, Prisma e SQLite, cobrindo cadastro, autenticação, gestão de reembolsos e upload de arquivos.
- **Funcionalidades** — Conexão do frontend com a API, controle de sessão por perfil (funcionário e gestor), listagem paginada, filtros e fluxo completo de criação de solicitações.

Ou seja, o frontend em `Refund-2.0` e o backend em `api` foram desenvolvidos em conjunto para formar uma aplicação full stack funcional.

### Refund-2.0 (frontend)

SPA com dois perfis de acesso:

- **Funcionário** — cria solicitações de reembolso, anexa comprovantes e confirma o envio.
- **Gestor** — visualiza solicitações, filtra por nome e acessa os detalhes de cada pedido.

### api (backend)

API responsável por:

- Cadastro e autenticação de usuários (JWT)
- CRUD de reembolsos com categorias e paginação
- Upload e armazenamento de comprovantes em disco

## Como executar

### Backend

```bash
cd api
npm install
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
cd Refund-2.0
npm install
npm run dev
```

Certifique-se de que a URL da API configurada em `Refund-2.0/src/services/api.ts` aponta para o endereço em que o backend está rodando.
