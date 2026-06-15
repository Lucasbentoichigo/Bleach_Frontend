# 🌌 Archives of Soul — Grimório Digital

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-1C1C1C?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

O **Archives of Soul** é um sistema de monitoramento e catálogo de frequências espirituais inspirado no universo de *Bleach*. O projeto funciona como um "Grimório Digital" confidencial, permitindo gerenciar, visualizar e filtrar os registros de guerreiros e suas respectivas transformações (como Shikai, Bankai, Resurrección, Schrift e Fullbring).

---

## 📋 Sobre o Projeto

Este software foi desenvolvido como uma **atividade extra proposta pelo professor**, possuindo **tema totalmente livre**.

A principal particularidade deste projeto é que **ele foi concebido e codificado puramente através do uso de Inteligência Artificial (IA) com fins pedagógicos**. O objetivo central foi explorar as fronteiras do desenvolvimento moderno orientado por IA, validando o uso de ferramentas generativas como copilotos eficientes na arquitetura de software, design de interfaces complexas e integração ágil com serviços de Backend-as-a-Service (BaaS).

---

## ✨ Funcionalidades Principais

* **Dossiê Visual Duplo:** Cada card apresenta um painel cinematográfico retangular (proporção 4:3) que exibe lado a lado a foto da forma base do personagem e a foto de sua forma desperta.
* **Filtros Inteligentes Cruzados:** Sistema de filtragem em tempo real que permite buscar personagens por texto (nome) e categorizar instantaneamente por tipo de Despertar ou Raça/Afiliação (*Shinigami, Arrancar, Quincy*, etc.).
* **Normalização Dinâmica de Dados:** O front-end possui uma camada inteligente que mapeia e tolera variações de nomenclatura de colunas no banco de dados (ex: `foto_despertado`, `foto_desperto`, `foto_despertar`).
* **Interface Futurista & Temática:** Layout *dark mode* construído com Tailwind CSS utilizando efeitos de vidro (*backdrop-blur*), gradientes responsivos e glows neon que mudam de cor dinamicamente baseados na raça e poder do personagem selecionado.
* **Fallback de Segurança:** Caso o link de imagem do personagem esteja ausente no banco ou seja bloqueado (ex: políticas de *hotlinking* do Reddit), o sistema renderiza automaticamente um estado de estática estilizado (*"Sinal Ausente"* / *"Não Desperto"*), evitando quebras na interface.

---

## 🛠️ Tecnologias Utilizadas

* **Front-end:** React (TypeScript)
* **Estilização:** Tailwind CSS
* **Build Tool:** Vite
* **Banco de Dados & Autenticação:** Supabase (PostgreSQL)
* **Engenharia de Prompt:** IA Generativa (Utilizada puramente para a escrita de código, refatoração estética, tratamento de erros e arquitetura de dados)

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
Antes de começar, você vai precisar ter instalado em sua máquina o [Node.js](https://nodejs.org/) e o [Git](https://git-scm.com/). Além disso, é necessário ter uma instância de tabela criada no **Supabase** chamada `liberacoes_almas`.

### Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/archives-of-soul.git](https://github.com/seu-usuario/archives-of-soul.git)
   cd archives-of-soul
Instale as dependências:Bashnpm install
Configure as Variáveis de Ambiente:Crie um arquivo na raiz do projeto chamado .env.local e adicione as suas credenciais do Supabase:Snippet de códigoVITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anon_do_supabase
Inicie o servidor de desenvolvimento:Bashnpm run dev
O projeto abrirá localmente no seu navegador através do endereço informado no terminal (geralmente http://localhost:5173).📊 Estrutura de Dados Suportada (Supabase)Para o correto funcionamento do ecossistema visual de fotos e filtros, a tabela liberacoes_almas mapeia de forma flexível os seguintes campos:Campo do BancoTipoDescriçãousuario / portadortextNome do personagem.nome_liberacaotextNome da arma ou transformação.tipo_despertartextCategoria (Shikai, Bankai, Resurrección, Schrift, Fullbring).raca / afiliacaotextRaça (Shinigami, Arrancar, Quincy, Humano).habilidade_suprematextDescrição técnica dos poderes.comando_ativacaotextFrase ou comando de liberação.foto_portadortextURL da foto do personagem em forma base.foto_despertadotextURL da foto do personagem transformado.🧠 Aprendizado PedagógicoA produção deste projeto provou que o desenvolvimento orientado por IA permite ao estudante focar intensamente na arquitetura de alto nível, na experiência do usuário (UX) e na lógica de negócios, enquanto a IA acelera a escrita de sintaxe estrutural e estilos visuais complexos. O processo refinou conceitos de:Mapeamento tolerante a falhas de APIs.Políticas de CORS e referrerPolicy no carregamento de mídias externas.Gerenciamento de estados combinados no React.
