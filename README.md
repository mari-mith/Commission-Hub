# Mithsd // Commission Control & Price Calculator

Um gerenciador de encomendas de arte (Commissions) e calculadora de orçamentos integrada. O sistema foi projetado para otimizar o fluxo de trabalho de ilustradores e artistas digitais, eliminando planilhas complexas e automatizando a precificação com base em variáveis dinâmicas.

🔗 **Acesse a aplicação rodando ao vivo aqui:** https://commission-hub-beta.vercel.app

## Tecnologias Utilizadas & Arquitetura

Este projeto foi construído utilizando o ecossistema moderno do ecossistema JavaScript para aplicações Single Page (SPA):

- **React (v18+)**: Biblioteca base para a construção da interface declarativa e componentizada, garantindo atualizações de estado em tempo real (como o cálculo dinâmico do orçamento).
- **Vite**: Ferramenta de build ultra-rápida que substitui o antigo *Create React App*, utilizando ES Modules nativos para oferecer um tempo de inicialização do servidor de desenvolvimento quase instantâneo.
- **Zustand**: Biblioteca de gerenciamento de estado global extremamente leve e performática. Utilizada para centralizar os dados das encomendas de forma desacoplada dos componentes, permitindo operações de CRUD (Criar, Ler, Atualizar e Deletar) de forma limpa.
- **JavaScript (ES6+)**: Utilização de conceitos modernos como Hooks (`useState`, `useEffect`), desestruturação, métodos de array avançados (`map`, `filter`, `reduce`) e gerenciamento assíncrono.
- **CSS3 Puro**: Estilização baseada em variáveis nativas (`:root`) para controle de paleta de cores e efeitos, estruturada através de **CSS Grid** e **Flexbox** para total responsividade.

## Funcionalidades Principais

1. **Calculadora Dinâmica de Orçamentos**: Remove a necessidade de calcular preços manualmente. O valor é gerado instantaneamente no formulário através da combinação de:
   - Tipo de arte base (Icon, Halfbody, Fullbody, Chibi).
   - Multiplicador progressivo para múltiplos personagens (+70% por personagem adicional).
   - Adicionais fixos (Fundo/Cenário complexo).
   - Modificador multiplicador de escopo (Toggle para arte animada que dobra o valor final).
2. **Quadro Kanban Customizado**: Fluxo de trabalho adaptado para a realidade de freelancers visuais estruturado em 4 etapas lineares: `Fila de Espera` ➔ `Em Andamento` ➔ `Alterações / Feedback` ➔ `Entregue`.
3. **CRUD Completo com Edição Avançada**: Permite adicionar, deletar e retroalimentar o formulário de cálculo. Ao clicar em "Ajustar", o sistema mapeia o estado anterior da calculadora nativa daquele card, permitindo revisões de escopo sem quebrar o histórico de dados.
4. **Sistema de Busca em Tempo Real**: Filtro reativo indexado por título do projeto ou nome do cliente.
