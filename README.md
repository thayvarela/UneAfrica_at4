# UneÁfrica — Plataforma de Apoio Humanitário

**Versão:** `v1.0.0`  
**Status:** Produção  
**Licença:** MIT  
**Autor:** Felix  
**Ano:** 2025

---

## 📖 Sobre o Projeto

O **UneÁfrica** é uma plataforma web dedicada a promover ações humanitárias em comunidades africanas, com foco em **segurança alimentar**, **acesso à água potável** e **educação**. O projeto incentiva doações, voluntariado e engajamento comunitário.

> **Missão:** Unir pessoas para transformar realidades na África.

---

## ✨ Funcionalidades

| Área | Descrição |
|------|---------|
| **Início** | Apresentação visual com hero e cards de impacto |
| **Projetos** | Detalhamento das três frentes de atuação |
| **Cadastro** | Formulário completo com validação, máscaras e busca de CEP |
| **Acessibilidade** | WCAG 2.1 AA, modo escuro, alto contraste, navegação por teclado |
| **Responsivo** | Totalmente adaptável a dispositivos móveis |

---

## 🛠️ Tecnologias Utilizadas

- HTML5 semântico
- CSS3 (Flexbox, Grid, variáveis)
- JavaScript (ES6+, DOM, Fetch API)
- Git & GitHub (GitFlow)
- ViaCEP API
- Minificação para produção

---

## ✅ Acessibilidade (WCAG 2.1 Nível AA)

| Critério | Implementação |
|--------|---------------|
| **Navegação por teclado** | Todos os elementos interativos acessíveis via `Tab`, `Enter`, `Esc` |
| **Estrutura semântica** | Uso de `<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<figcaption>` |
| **Contraste** | ≥ 4.5:1 em texto normal (testado com [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)) |
| **Leitores de tela** | `aria-label`, `aria-expanded`, `role`, `alt` descritivos |
| **Modo escuro & alto contraste** | Botão toggle com persistência via `localStorage` |

---

## 🚀 Otimização para Produção

- **HTML, CSS e JS minificados** (via script de build)
- **Imagens otimizadas** (WebP recomendado)
- **Lazy loading** em imagens
- **Cache de assets** com hash
- **Remoção de console.log em produção**

---

## 📂 Estrutura do Projeto
uneafrica-at4/
├── index.html
├── projetos.html
├── cadastro.html
├── styles.css
├── scripts.js
├── images/
│   ├── hero_documentary_1920x800.jpg
│   └── ... (demais imagens)
├── .gitignore
├── README.md
└── build/ (gerado em produção)