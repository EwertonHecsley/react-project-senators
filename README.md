# Gastos dos Senadores – React Dashboard

Dashboard desenvolvido em **React** para consumo da API pública de gastos dos senadores brasileiros.  
O projeto tem foco **técnico** no uso avançado de **hooks**, **controle de estado**, **paginação híbrida (API + UI)** e **boas práticas de UX** em aplicações front-end orientadas a dados.

---

## 🎯 Objetivo do Projeto

Demonstrar domínio prático de:
- **React Hooks (useState, useEffect)**
- Consumo e tratamento de dados de APIs REST
- Paginação client-side e server-side
- Filtros dinâmicos e modais controlados por estado
- Organização de componentes e legibilidade de código
- Experiência do usuário em aplicações de listagem e análise de dados

---

## ✨ Funcionalidades Principais

- Listagem de senadores em **cards responsivos**
- Paginação na UI (**10 itens por página**)
- Paginação da API com **carregamento incremental**
- Filtro por **nome** (tempo real)
- Filtro por **partido**
- Modal com **resumo financeiro** do senador
- Página de **detalhes** com tabela paginada de despesas
- Layout **mobile-first** e tema escuro consistente

---

## 🧠 Gerenciamento de Estado (Hooks)

### useState
Utilizado para controlar:
- Dados carregados da API
- Estados de paginação (API e interface)
- Filtros ativos
- Modal e senador selecionado
- Estados de loading globais e locais

### useEffect
Responsável por sincronizar estado e efeitos colaterais:

```jsx
useEffect(() => {
  fetchSenators(apiPage);
}, [apiPage]);

useEffect(() => {
  fetchExpenses(page);
}, [id, page]);
```

Esse padrão garante previsibilidade, separação de responsabilidades e fácil manutenção.

---

## 🌐 Consumo da API

### Senadores
```
GET /senator-expenses/senators?page={page}
```

### Despesas por senador
```
GET /senator-expenses/senators/{id}/expenses?page={page}
```

### Deduplicação de Dados
Evita registros duplicados ao carregar múltiplas páginas:

```jsx
setAllSenators((prev) => {
  const merged = [...prev, ...data.data];
  return Array.from(new Map(merged.map(s => [s.id, s])).values());
});
```

---

## 📑 Paginação Inteligente

- **API:** carrega grandes volumes sob demanda
- **UI:** controla exibição com slice (10 por página)
- Filtros não disparam novas requisições desnecessárias
- Paginação é resetada ao alterar filtros

Demonstra controle refinado de performance e UX.

---

## 🪟 Modal e Navegação

- Modal controlado por estado
- Lazy loading de dados financeiros
- Fechamento por backdrop ou botão
- Integração com **React Router** para navegação até `/senator/:id`

---

## 📄 Página de Detalhes

- Resumo financeiro do senador
- Tabela responsiva de despesas
- Paginação baseada em `meta.last_page`
- Valores formatados em **BRL**
- Scroll horizontal isolado em mobile

---

## 🎨 UI / UX

- Tema escuro consistente
- Grid responsivo para cards
- Feedback visual em botões
- Tabelas legíveis em telas pequenas

---

## 🚀 Tecnologias

- React (Functional Components + Hooks)
- React Router DOM
- SCSS (Sass)
- Fetch API

---

## 📌 Executar Localmente

```bash
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo
npm install
npm run dev
```

Acesse: http://localhost:5173
