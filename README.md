# ERP Web - Sistema de Gestão Empresarial

Sistema ERP Web completo desenvolvido com React e Vite, oferecendo uma solução moderna para gestão de clientes, produtos, estoque, vendas e análises empresariais.

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

## Sobre o Projeto

ERP Web é uma aplicação web moderna e responsiva desenvolvida para gerenciar operações empresariais de forma eficiente. O sistema oferece uma interface intuitiva e funcionalidades completas para cadastro, consulta, controle de estoque, gestão de vendas e análises em tempo real.

## Funcionalidades

### Dashboard
- Visão geral do sistema com estatísticas em tempo real
- Cards interativos com métricas principais
- Navegação rápida para todos os módulos

### Cadastro
- **Clientes**: Cadastro completo com suporte a múltiplos países e códigos telefônicos
- **Produtos**: Gestão de produtos com informações detalhadas
- **Formas de Pagamento**: Configuração de métodos de pagamento
- **Condições**: Definição de condições comerciais

### Estoque
- Visualização completa do inventário
- Adição e atualização de produtos
- Controle de quantidade e disponibilidade

### Vendas
- Registro de vendas
- Gestão de transações comerciais
- Histórico completo de vendas

### Consulta
- Consulta de clientes
- Consulta de vendas
- Consulta de formas de pagamento
- Consulta de condições comerciais

### Pagamento
- Atualização de condições de pagamento
- Gestão de formas de pagamento
- Configurações financeiras

### Analytics
- Dashboard analítico avançado
- Rankings de clientes, produtos e formas de pagamento
- Gráficos e visualizações interativas
- Relatórios detalhados

### Autenticação
- Sistema de login seguro com Firebase Authentication
- Proteção de rotas
- Gerenciamento de sessão de usuário

## Tecnologias

### Frontend
- **React 18.2.0** - Biblioteca JavaScript para construção de interfaces
- **Vite 7.1.11** - Build tool e dev server de alta performance
- **React Router DOM 6.8.0** - Roteamento para aplicações React
- **Tailwind CSS 3.4.18** - Framework CSS utilitário
- **Lucide React 0.294.0** - Biblioteca de ícones moderna

### Backend & Serviços
- **Firebase 10.7.1** - Autenticação e banco de dados em tempo real
- **Axios 1.6.0** - Cliente HTTP para requisições

### Formulários & UI
- **React Hook Form 7.48.0** - Gerenciamento de formulários performático
- **React Hot Toast 2.4.1** - Sistema de notificações elegante

### Visualizações
- **Recharts 2.8.0** - Biblioteca de gráficos para React

### Desenvolvimento
- **ESLint** - Linter para qualidade de código
- **TypeScript** - Suporte a type-checking
- **PostCSS** - Processamento de CSS
- **Autoprefixer** - Adição automática de prefixos CSS

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 16 ou superior)
- **npm** ou **yarn**
- Conta no **Firebase** (para autenticação)

## Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/erp-web.git
cd erp-web
```

2. Instale as dependências:
```bash
npm install
```

ou com yarn:
```bash
yarn install
```

## Configuração

### Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
2. Ative o Authentication (Email/Password)
3. Configure o Firebase no arquivo `src/firebase.jsx` com suas credenciais:

```javascript
const firebaseConfig = {
  apiKey: "sua-api-key",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "seu-sender-id",
  appId: "seu-app-id"
};
```

### Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` na raiz do projeto para configurações adicionais:

```env
VITE_API_URL=sua-url-da-api
VITE_FIREBASE_API_KEY=sua-api-key
```

## Uso

### Modo de Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

ou

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`

### Build para Produção

Gere a build otimizada para produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

### Preview da Build

Visualize a build de produção localmente:

```bash
npm run preview
```

## Estrutura do Projeto

```
erp-web/
├── src/
│   ├── components/          # Componentes React
│   │   ├── cadastro/        # Componentes de cadastro
│   │   ├── consulta/        # Componentes de consulta
│   │   ├── dashboard/       # Componentes do dashboard
│   │   ├── estoque/         # Componentes de estoque
│   │   ├── layout/          # Layouts da aplicação
│   │   ├── navigation/      # Componentes de navegação
│   │   ├── pagamento/       # Componentes de pagamento
│   │   └── ui/              # Componentes UI reutilizáveis
│   ├── styles/              # Estilos globais
│   ├── App.jsx              # Componente principal
│   ├── firebase.jsx         # Configuração do Firebase
│   ├── index.jsx            # Ponto de entrada
│   └── index.css            # Estilos globais
├── build/                   # Build de produção
├── public/                  # Arquivos estáticos
├── index.html               # HTML principal
├── package.json             # Dependências e scripts
├── vite.config.js           # Configuração do Vite
├── tailwind.config.js       # Configuração do Tailwind
└── postcss.config.js        # Configuração do PostCSS
```

## Scripts Disponíveis

- `npm run dev` / `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run build:analyze` - Cria build com análise de bundle
- `npm run preview` - Visualiza a build de produção
- `npm run lint` - Executa o linter
- `npm run lint:fix` - Corrige automaticamente problemas do linter
- `npm run type-check` - Verifica tipos TypeScript
- `npm run clean` - Remove arquivos de build e cache

## Características da Interface

- **Design Moderno**: Interface limpa e profissional
- **Responsivo**: Totalmente adaptável a diferentes tamanhos de tela
- **Performance**: Otimizado com lazy loading e code splitting
- **Acessibilidade**: Componentes acessíveis e semânticos
- **Tema Consistente**: Design system unificado com Tailwind CSS

## Segurança

- Autenticação segura com Firebase
- Proteção de rotas privadas
- Validação de formulários
- Sanitização de dados

## Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

### Padrões de Código

- Siga as regras do ESLint configuradas
- Use componentes funcionais com hooks
- Mantenha componentes pequenos e reutilizáveis
- Adicione comentários quando necessário
- Escreva código limpo e legível

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## Autor

Desenvolvido para gestão empresarial eficiente.

## Suporte

Para dúvidas, sugestões ou problemas, abra uma [issue](https://github.com/seu-usuario/erp-web/issues) no repositório.

---

Se este projeto foi útil para você, considere dar uma estrela!

