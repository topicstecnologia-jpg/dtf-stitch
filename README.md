# DTF Stitch

Projeto acadêmico de interface digital desenvolvido para a disciplina e contexto do curso de **Design de Mídias Digitais**, com foco em **experiência do usuário, identidade visual, organização de informação e prototipação de produto digital**.

O projeto apresenta a proposta de uma plataforma chamada **DTF — De Todas as Formas**, pensada como uma rede social temática voltada para **cinema, filosofia, repertório cultural, troca de referências e conversas entre pessoas interessadas em audiovisual e pensamento crítico**.

## Identificação do Projeto

| Item | Descrição |
| --- | --- |
| Nome do projeto | **DTF Stitch** |
| Nome da plataforma | **DTF — De Todas as Formas** |
| Natureza | Projeto acadêmico |
| Curso | Design de Mídias Digitais |
| Semestre | 4º Semestre |
| Instituição | Fatec Carapicuíba |
| Autores | Maycon Freitas e Joice Xavier |
| Tipo de entrega | Protótipo navegável em HTML, CSS e JavaScript |
| Ferramenta de apoio conceitual | Google Stitch |
| Link do Stitch | https://stitch.withgoogle.com/projects/3218575416358972260 |

## Sobre o Projeto

O **DTF — De Todas as Formas** foi concebido como uma experiência digital que une estética contemporânea, atmosfera cinematográfica e uma proposta de comunidade voltada para discussões culturais. A ideia central é oferecer um ambiente em que o usuário possa:

- compartilhar pensamentos sobre filmes;
- registrar impressões pessoais;
- acompanhar recomendações;
- participar de conversas com outras pessoas;
- montar uma presença de perfil com identidade própria;
- navegar por um espaço digital com forte apelo visual e editorial.

Em vez de funcionar como uma rede social genérica, o DTF se posiciona como uma **comunidade de nicho**, com linguagem mais sensível, curatorial e intelectualizada. O projeto busca traduzir visualmente temas como introspecção, repertório, crítica, contemplação e troca simbólica.

## Conceito e Proposta

O conceito visual e funcional do projeto parte da união entre dois eixos:

1. **Cinema**
2. **Filosofia**

Essa combinação orienta a estética, a hierarquia tipográfica, a escolha cromática e a forma como o conteúdo é apresentado. O feed, os perfis, os cards de recomendação e os elementos de navegação foram pensados para transmitir uma sensação de ambiente autoral, sofisticado e imersivo.

O nome **DTF — De Todas as Formas** reforça a ideia de multiplicidade de olhares, interpretação subjetiva e liberdade de expressão. O projeto valoriza a experiência sensível, o pensamento crítico e a construção de comunidade por meio do repertório audiovisual.

## Objetivo Geral

Desenvolver uma interface digital navegável para uma plataforma social temática, com foco em:

- experiência de navegação;
- consistência visual;
- prototipação de funcionalidades centrais;
- clareza de fluxo;
- comunicação estética alinhada ao posicionamento do projeto.

## Objetivos Específicos

- Criar uma tela de entrada com identidade visual forte.
- Estruturar um feed de publicações com foco em conteúdo cultural.
- Simular uma área de conversas entre usuários.
- Organizar uma vitrine de recomendações cinematográficas.
- Construir uma área de perfil com indicadores visuais e informacionais.
- Apresentar configurações e estados de interação.
- Demonstrar domínio de composição visual, tipografia, cor, navegação e microinterações.

## Problema que o Projeto Procura Resolver

Plataformas sociais amplas normalmente diluem o foco temático e dificultam experiências mais curadas. O DTF nasce como resposta a essa fragmentação, propondo um ambiente em que o usuário encontre:

- afinidade temática;
- repertório compartilhado;
- linguagem visual coerente com o universo cultural;
- incentivo à leitura, interpretação e troca de referências;
- sensação de pertencimento a uma comunidade específica.

## Público-Alvo

O projeto foi pensado principalmente para:

- estudantes e apreciadores de cinema;
- pessoas interessadas em filosofia e repertório cultural;
- usuários que valorizam interfaces com identidade estética marcante;
- participantes de comunidades digitais de discussão autoral;
- perfis que preferem ambientes menos utilitários e mais editoriais.

## Funcionalidades Presentes no Protótipo

O protótipo atual é estático e demonstrativo, mas já simula uma jornada completa de navegação com diversos estados de interface.

### 1. Login de entrada

- tela de acesso com validação básica;
- feedback para campos vazios ou inválidos;
- simulação de autenticação;
- criação simulada de conta;
- transição para a interface principal após o login.

### 2. Feed principal

- publicações temáticas sobre cinema e filosofia;
- cards com autor, tempo de postagem, corpo do texto e tags;
- ações de curtir, comentar, salvar e compartilhar;
- destaque visual para conteúdo em banner e área de stories.

### 3. Conversas

- lista lateral de conversas;
- exibição de status online;
- badges de mensagens não lidas;
- carregamento do chat ativo;
- envio simulado de mensagem.

### 4. Recomendações

- seleção de filmes;
- apresentação visual em cards;
- organização do conteúdo por curadoria.

### 5. Perfil do usuário

- avatar;
- nome;
- handle;
- e-mail;
- indicadores visuais de presença;
- áreas de conteúdo relacionadas ao perfil.

### 6. Configurações

- controles de interface;
- botões de ação;
- área de logout;
- simulação de preferências.

### 7. Modal de nova publicação

- abertura via botões de ação;
- formulário de postagem;
- cancelamento e envio;
- feedback visual com toast.

### 8. Navegação responsiva

- menu lateral;
- barra superior;
- navegação inferior para telas menores;
- comportamento adaptado para uso em desktop e mobile.

## Fluxo de Navegação

O fluxo principal da experiência acontece da seguinte forma:

1. O usuário acessa a tela de login.
2. Preenche e-mail e senha.
3. O sistema faz validações básicas.
4. O acesso é simulado e a aplicação principal é exibida.
5. A navegação passa a ocorrer entre feed, conversas, recomendações, perfil e configurações.
6. O usuário pode abrir interações complementares, como modal de postagem, curtidas e logout.

Esse fluxo foi pensado para demonstrar uma arquitetura de navegação simples, clara e coerente com o comportamento esperado em plataformas sociais contemporâneas.

## Estrutura do Repositório

Os arquivos principais do projeto estão organizados da seguinte forma:

```text
dtf-stitch/
├── index.html
├── styles.css
├── app.js
└── README.md
```

### Descrição dos Arquivos

`index.html`

Arquivo principal da interface. Contém a estrutura da aplicação, páginas internas, seções visuais, elementos de navegação e componentes centrais do protótipo.

`styles.css`

Arquivo de estilos complementar com a identidade visual do projeto, variáveis de cor, tipografia, grid, cards, áreas de navegação, estados visuais e responsividade.

`app.js`

Arquivo responsável pelas interações da interface, incluindo:

- login simulado;
- mudança de páginas;
- alternância entre views;
- renderização de posts;
- ações de curtida;
- abertura e fechamento de modal;
- toasts de feedback;
- comportamento de conversas e navegação.

`README.md`

Documentação principal do projeto, exibida automaticamente na parte inferior da listagem de arquivos do repositório GitHub, atendendo ao objetivo de apresentar o projeto de forma clara para leitura acadêmica e avaliação docente.

## Tecnologias Utilizadas

- **HTML5** para estruturação semântica da interface;
- **CSS3** para identidade visual, layout, responsividade e microestados;
- **JavaScript Vanilla** para interações e simulações de fluxo;
- **Google Fonts** para tipografia do projeto;
- **Material Symbols** para iconografia;
- **Google Stitch** como referência e apoio de concepção/prototipação.

## Identidade Visual

O projeto assume uma linguagem visual densa, elegante e cinematográfica. O objetivo da identidade não é apenas “decorar” a interface, mas reforçar narrativamente o conceito da plataforma.

### Direção de Arte

A direção visual foi pensada com base em:

- atmosfera escura;
- contrastes suaves;
- iluminação dramática;
- tons avermelhados e rosados envelhecidos;
- sensação editorial e autoral;
- textura visual próxima de ambientes de streaming, cineclubes e publicações culturais.

### Paleta de Cores

A base cromática do projeto trabalha com superfícies escuras e detalhes quentes para transmitir sofisticação, intimidade e profundidade.

| Token | Cor | Uso sugerido |
| --- | --- | --- |
| `--bg` | `#09090f` | Fundo principal da aplicação |
| `--surface` | `#0e0e15` | Planos de apoio e áreas gerais |
| `--surface-low` | `#111118` | Blocos escuros secundários |
| `--surface-mid` | `#1a1111` | Superfícies intermediárias |
| `--surface-high` | `#221919` | Cards e blocos com leve destaque |
| `--surface-highest` | `#3d3232` | Camadas de maior contraste |
| `--primary` | `#ffb3b5` | Cor principal de destaque |
| `--primary-dim` | `#e8a0a2` | Variação suave da cor principal |
| `--primary-container` | `#6e1f28` | Fundo de elementos de ação |
| `--secondary-container` | `#8b1e2d` | Ênfase complementar |
| `--on-primary` | `#5f131e` | Texto/contraste sobre áreas principais |
| `--text` | `#f0dede` | Texto principal |
| `--text-soft` | `#dbc0c0` | Texto secundário |
| `--outline` | `#554242` | Contornos e divisões |

### Leitura Conceitual da Paleta

- O preto profundo e os tons de vinho escuro remetem a salas de cinema, sombras, cortinas e introspecção.
- O rosa quente dessaturado atua como ponto de destaque emocional e elegante.
- Os tons claros usados no texto evitam branco puro excessivo, favorecendo leitura mais suave e coerente com a ambientação.

## Tipografia

O projeto usa uma combinação tipográfica com papéis bem definidos:

### DM Sans

Aplicada nos títulos, destaques, labels e áreas de navegação. Sua leitura é limpa, moderna e bem adequada para UI contemporânea.

### Lora

Aplicada no corpo textual e em áreas que exigem tom mais editorial. Essa escolha reforça o vínculo com crítica cultural, leitura e narrativa.

### Material Symbols

Usada para iconografia funcional, garantindo coerência visual e reconhecimento rápido dos comandos.

## Princípios de UX e UI

Algumas decisões de experiência e interface que orientam o projeto:

- **Hierarquia clara**: títulos, blocos, cards e menus possuem leitura visual organizada.
- **Foco no conteúdo**: o texto das publicações tem protagonismo real dentro da interface.
- **Feedback imediato**: curtidas, login, logout e ações de postagem respondem com mudanças visuais e toasts.
- **Consistência de navegação**: sidebar, barra inferior e cabeçalho seguem padrões reconhecíveis.
- **Tom autoral**: a interface evita aparência genérica e busca personalidade estética.
- **Responsividade**: adaptação para múltiplas larguras de tela com preservação da experiência central.

## Responsividade

O layout foi estruturado para funcionar em diferentes tamanhos de tela, com destaque para:

- reorganização de blocos em resoluções menores;
- navegação inferior para dispositivos móveis;
- controle de menu lateral com overlay;
- preservação do conteúdo prioritário no centro da experiência.

## Acessibilidade

Mesmo sendo um protótipo acadêmico, algumas boas práticas já estão presentes:

- uso de atributos `aria-label` em pontos importantes;
- feedback textual em alertas e toasts;
- contraste consistente entre fundo e conteúdo;
- ícones acompanhados de contexto visual;
- estrutura de navegação relativamente previsível.

## Limitações Atuais

Como se trata de um protótipo front-end estático, algumas funcionalidades ainda são simuladas:

- não existe autenticação real;
- não há banco de dados;
- as conversas não são persistidas;
- as publicações não são salvas após recarregar a página;
- os dados exibidos são demonstrativos;
- não há integração com API externa.

Essas limitações não comprometem o objetivo acadêmico da entrega, que é demonstrar conceito, organização visual, fluxo e proposta de experiência.

## Possibilidades de Evolução

Como continuidade do projeto, seria possível implementar:

- autenticação real de usuários;
- persistência de posts, perfis e mensagens;
- sistema de comentários funcionais;
- busca por filmes e usuários;
- integração com banco de dados;
- painel administrativo;
- versão com backend e publicação em ambiente online;
- métricas de uso e testes com usuários.

## Como Executar o Projeto

Por se tratar de um protótipo estático, a execução é simples.

### Opção 1: abrir diretamente

Abra o arquivo `index.html` em um navegador.

### Opção 2: usar servidor local

Caso prefira, utilize um servidor local simples para melhor comportamento de carregamento:

```bash
python -m http.server
```

Depois, abra o endereço indicado no terminal.

## Link do Stitch

O material de apoio conceitual e prototipação está disponível em:

**Google Stitch:**  
https://stitch.withgoogle.com/projects/3218575416358972260

## Contexto Acadêmico

Este projeto foi desenvolvido como exercício de construção de produto digital no contexto do curso de **Design de Mídias Digitais da Fatec Carapicuíba**, articulando competências de:

- design de interface;
- pensamento visual;
- organização de conteúdo;
- prototipação;
- experiência do usuário;
- identidade de produto;
- apresentação de projeto digital.

## Autores

**Maycon Freitas**  
Aluno do 4º Semestre de Design de Mídias Digitais  
Fatec Carapicuíba

**Joice Xavier**  
Aluna do 4º Semestre de Design de Mídias Digitais  
Fatec Carapicuíba

## Considerações Finais

O **DTF Stitch** representa uma proposta de interface com forte personalidade estética e temática, demonstrando a aplicação integrada de conceitos de design visual, experiência de navegação e estruturação de produto digital. Mais do que reproduzir uma tela funcional, o projeto procura comunicar posicionamento, atmosfera e intenção de uso.

Em contexto de avaliação, este repositório foi organizado para que o professor consiga visualizar com clareza:

- a proposta do projeto;
- a identidade visual adotada;
- a lógica da navegação;
- a estrutura dos arquivos;
- as escolhas conceituais e técnicas;
- os autores e o contexto acadêmico da entrega.
