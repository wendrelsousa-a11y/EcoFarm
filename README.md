# 🚜 EcoFarm Simulator — O Desafio da Sustentabilidade

O **EcoFarm Simulator** é um jogo web de simulação e estratégia voltado para a conscientização sobre o agronegócio sustentável. Desenvolvido especialmente para o **Concurso Agrinho 2026**, o projeto desafia o jogador a assumir o papel de um produtor rural que precisa tomar decisões estratégicas para expandir sua produção agrícola sem esgotar os recursos naturais.

O objetivo central é encontrar o equilíbrio perfeito entre **retorno financeiro**, **volume de safra colhida** e **saúde ambiental**.

---

## 📌 Funcionalidades Principais

* **Progressão por 3 Níveis de Complexidade:**
1. *Fazenda Familiar Tradicional:* O início da jornada com foco em adubação e manejo básico.
2. *Crise Climática e Escassez:* Desafios reais como erosão, seca severa e recuperação de mata ciliar.
3. *Agro 5.0 e Alta Tecnologia:* Transição para energia solar, monitoramento por inteligência artificial e créditos de carbono.


* **Sistema Dinâmico de Missões Diárias:** A cada turno, uma nova missão ecológica ou financeira é sorteada (ex: manter a saúde ambiental acima de 80%). Concluí-la garante um bônus financeiro imediato para ajudar nos investimentos da fazenda.
* **Métricas em Tempo Real:** Monitoramento dinâmico do orçamento disponível (R$), produção acumulada (kg) e uma barra visual de Saúde Ambiental (%).
* **Condições de Vitória e Derrota:** * *Game Over:* Se a saúde ambiental chegar a 0%, o ecossistema colapsa e o jogo termina.
* *Retentativa:* Se o nível terminar com menos de 60% de sustentabilidade, o jogador deve refazer a fase para alcançar a certificação ecológica.



---

## 🎨 Interface e Visual

A interface do usuário foi construída utilizando técnicas modernas de web design aplicadas diretamente via CSS:

* **Cenário em CSS Puro:** Fundo dinâmico com montanhas, sol e padrões de solo sem uso de imagens externas, garantindo um carregamento instantâneo.
* **Neumorfismo & Glassmorfismo:** Cartões e painéis com efeitos de profundidade, sombras suaves e desfoque de fundo (*backdrop-filter*), proporcionando um visual tecnológico e limpo.
* **Design Responsivo:** Adaptável para diferentes resoluções de tela de computadores e notebooks.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando a tríade padrão do desenvolvimento web, sem a necessidade de frameworks ou bibliotecas externas (Vanilla Web):

* **HTML5:** Estruturação semântica de telas, modais e seções do jogo.
* **CSS3:** Estilização baseada em variáveis nativas (`:root`), flexbox, grid layout e gradientes avançados.
* **JavaScript (ES6+):** Manipulação da árvore do DOM, lógica de estados do jogo, processamento de escolhas e controle de fluxo do simulador.

---

## 📂 Estrutura de Arquivos

```text
├── index.html      # Estrutura principal da interface e modais
├── style.css       # Estilização, variáveis de cores (Agro) e efeitos visuais
└── script.js       # Mecânica do jogo, banco de desafios e regras de negócios

```

---

## 🚀 Como Executar o Projeto

Como o projeto foi desenvolvido em web pura (Pure HTML/CSS/JS), ele não necessita de nenhuma instalação de servidores ou pacotes node adicionais.

1. Faça o download ou clone este repositório.
2. Certifique-se de que os três arquivos (`index.html`, `style.css` e `script.js`) estão na mesma pasta.
3. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).

---

## 🏆 Alinhamento com o Concurso Agrinho 2026

O jogo atua como uma ferramenta pedagógica e gamificada, alinhada com as diretrizes de sustentabilidade do agronegócio moderno. Ele demonstra de forma prática que práticas sustentáveis (como compostagem orgânica, gotejamento de alta eficiência e reflorestamento) geram resiliência de longo prazo, enquanto escolhas baseadas puramente em químicos e degradação levam à falência ecológica da propriedade.
