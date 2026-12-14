# ERP Web

Versão web do [ERP Mobile](https://github.com/EivoldSantos/react-native-erp): sistema de gestão com cadastros, estoque, vendas, consultas e dashboards, feito em **React + Vite + Tailwind CSS**.

> 🇺🇸 **English:** Web version of a college ERP project, built with React, Vite and Tailwind CSS: Firebase sign-in, customers, products, stock, sales and payment terms, plus dashboards with rankings, all backed by a REST API.

## Funcionalidades

- **Login** com Firebase Authentication; as rotas internas só abrem com usuário autenticado.
- **Cadastros**: clientes, produtos, formas de pagamento e condições de pagamento.
- **Estoque**: visualizar o estoque e adicionar produtos.
- **Vendas**: escolhe cliente, produtos, forma e condição de pagamento e grava a venda com os itens.
- **Consultas**: clientes (com edição), vendas, formas e condições de pagamento.
- **Pagamento**: atualizar formas e condições de pagamento.
- **Dashboard** com indicadores gerais e **rankings** de clientes, produtos e formas de pagamento em gráficos (Recharts).
- Telas carregadas sob demanda (`React.lazy`) e notificações com React Hot Toast.

## Stack

| Camada | Tecnologias |
|---|---|
| Interface | React 18, React Router 6, Tailwind CSS, Lucide (ícones) |
| Formulários e avisos | React Hook Form, React Hot Toast |
| Gráficos | Recharts |
| Autenticação | Firebase Authentication |
| Dados | API REST (Axios), a mesma usada pelo app mobile |
| Build | Vite 7, ESLint |

## Estrutura

```
src/
  App.jsx              rotas e proteção por login
  firebase.jsx         configuração do Firebase
  components/
    cadastro/          clientes, produtos, formas e condições de pagamento
    consulta/          consultas de clientes, vendas, formas e condições
    dashboard/         rankings
    estoque/           visualizar e adicionar
    pagamento/         atualizar formas e condições
    layout/ navigation/ ui/   layout, menu lateral e componentes reutilizáveis
  styles/design-system.css
```

## Como rodar

Pré-requisitos: Node.js 20+ (exigido pelo Vite 7).

```bash
git clone https://github.com/EivoldSantos/ERP-WEB.git
cd ERP-WEB
npm install
npm run dev        # http://localhost:3000
```

Antes de rodar:

1. Preencha as credenciais do seu projeto Firebase em `src/firebase.jsx` (elas foram removidas do repositório) e habilite o login por e-mail e senha.
2. Ajuste o endereço da API na constante `API_BASE_URL` dos componentes, apontando para o backend do sistema.

Outros scripts: `npm run build` (gera `dist/`), `npm run preview` e `npm run lint`.
