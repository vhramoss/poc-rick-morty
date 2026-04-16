# POC Rick and Morty — Frontend com BFF em Next.js

## Objetivo

Esta aplicação é uma Prova de Conceito (POC) para validar uma arquitetura frontend moderna utilizando Next.js como BFF (Backend for Frontend), com gerenciamento de estado global, testes unitários e boas práticas de desenvolvimento.

A aplicação consome dados da The Rick and Morty API, porém o frontend não acessa a API pública diretamente. Todas as chamadas HTTP passam por API Routes internas do Next.js, garantindo encapsulamento das chamadas externas.

---

## Arquitetura

* Next.js 15 (Pages Router) atuando como BFF através de API Routes
* Frontend consome apenas endpoints internos
* Axios para comunicação HTTP
* Recoil para gerenciamento de estado global
* Material UI (MUI v5) para construção da interface
* TypeScript para tipagem estática
* React Testing Library para testes unitários

### Fluxo de dados

```id="flow1"
Frontend (React)
      ↓ Axios
Next.js API Routes (BFF)
      ↓ Axios
Rick and Morty API (externa)
```

---

## Tecnologias Utilizadas

* Next.js 15 (Pages Router)
* React 18
* TypeScript
* Axios
* Recoil
* Material UI (MUI v5)
* React Testing Library (RTL)
* Jest

---

## Funcionalidades

* Listagem de personagens
* Busca por nome
* Paginação
* Página de detalhes do personagem
* Estado global preservado entre navegações
* Interface responsiva com Material UI
* Frontend não acessa API pública diretamente
* Testes unitários cobrindo o fluxo principal

---

## Como rodar o projeto

### Pré-requisitos

* Node.js 18+

### Instalação

```bash id="install1"
npm install
```

### Rodar em ambiente de desenvolvimento

```bash id="run1"
npm run dev
```

Acesse no navegador:
http://localhost:3000

---

## Testes

Os testes unitários são implementados utilizando React Testing Library, com foco no fluxo principal da aplicação (listagem de personagens), mockando a API interna.

Para executar os testes:

```bash id="test1"
npm test
```

---

## Observações Técnicas

* O projeto utiliza Pages Router para maior estabilidade com Recoil
* O Next.js atua como camada intermediária (BFF), encapsulando chamadas à API externa
* O estado global (busca e paginação) é preservado ao navegar entre páginas
* A escolha do MUI v5 foi feita visando estabilidade e compatibilidade com a stack utilizada
* A aplicação foi estruturada para facilitar manutenção, testes e evolução
