import type { Achado, Citacao, Frase, Ideia, Oculto, Tom } from "./tipos"

export const FRASES: Frase[] = [
  {
    d: 63,
    lado: -3.4,
    texto: "Montaigne escrevia como falava",
    sub: "Vivia entre livros, mas queria no papel a voz da conversa",
  },
  { d: 92, lado: 3.2, texto: "Você relê a carta", sub: "Uma frase chama a atenção:", carta: "Receba o meu imensurável pesar." },
  { d: 124, lado: -3.4, texto: "É uma frase em pernas de pau", sub: "Fica mais alta do que você costuma falar" },
  {
    d: 144,
    lado: 3.2,
    cedo: 4,
    texto: "E se você descesse?",
    sub: "Do jeito que sairia numa conversa:",
    carta: "Nem sei o que dizer. Sinto muito.",
  },
  { d: 178, lado: 0, texto: "Casas que mostram tudo", sub: "Montaigne admirava quem vivia sem nada a esconder" },
  { d: 194, lado: 0, texto: "Montaigne citava muita gente", sub: "Misturava frases dos livros com a própria vida" },
  { d: 229, lado: 0, texto: "E vivia acrescentando ideias", sub: "Voltava aos textos e punha as novas ao lado das antigas" },
  {
    d: 244,
    lado: -3.4,
    texto: "Falta uma lembrança sua",
    sub: "A frase muda outra vez:",
    carta: "Sinto muito. Hoje lembrei da risada do seu pai.",
  },
  {
    d: 284,
    lado: 3.2,
    texto: "A dor muda como o vento",
    sub: "Montaigne achava que distrair ajuda mais do que discutir com a tristeza",
  },
  { d: 337, lado: -3.4, texto: "Imagine daqui a alguns meses", sub: "Sua amiga encontra a carta e lê de novo" },
  { d: 403, lado: 0, texto: "Ninguém viu as versões", sub: "Só você sabe quantas foram, e o que cada uma dizia" },
  { d: 424, lado: 0, texto: "Essa carta tem a sua voz?", sub: "E sua amiga sentiria falta dela?" },
]

export const OCULTOS: Oculto[] = [
  [72, 3.6, 4, 0.8, "parece comigo?"],
  [86, -3.6, 4.4, 0.8, "quem fala assim?"],
  [116, 3.4, 5.4, 0.9, "imensurável pesar?"],
  [134, -3.6, 5.4, 0.9, "basta um sinto muito?"],
  [164, -3.6, 5, 0.9, "mudo mais uma vez?"],
  [186, 3.6, 5, 0.9, "quando eu paro?"],
  [207, 3.4, 5.6, 0.9, "cito ou conto?"],
  [221, -3.4, 5.6, 0.9, "que lembrança cabe?"],
  [286, 4.6, 4.4, 0.9, "hoje dói?"],
  [300, -4.6, 4.4, 0.9, "hoje dá saudade?"],
  [364, 4.2, 4.6, 0.9, "o que fica da carta?"],
  [402, 4.6, 5.4, 0.9, "ainda sou eu?"],
]

export const ACHADOS: Achado[] = [
  {
    d: 76,
    lado: 1.7,
    y: 1.5,
    m: 0,
    som: 6,
    nome: "A gata",
    titulo: "Quem conduz quem?",
    texto: [
      "Montaigne brincava com a gata e se perguntava quem estava divertindo quem. Ele escolhia a hora de começar ou parar, e ela também. Quem estava no comando?",
      "você pede, a inteligência artificial sugere, você aceita, ela sugere de novo. Depois de algumas voltas, vale conferir se a carta ainda diz o que você queria dizer no começo.",
    ],
    outro: "seguir uma sugestão nem sempre é perder o comando. Uma boa pergunta pode soltar uma coisa que estava presa em você.",
    fonte: "Montaigne, Ensaios, livro 2, capítulo 12",
  },
  {
    d: 107,
    lado: -1.9,
    y: 2,
    m: 1,
    som: 2,
    nome: "O trono",
    titulo: "Palavras altas",
    texto: [
      "Montaigne dizia que não adianta subir em pernas de pau, porque lá em cima ainda andamos com as próprias pernas. E no trono mais alto do mundo, continuamos sentados no próprio traseiro.",
      "“imensurável pesar” sobe mais alto do que você costuma falar. O sentimento continua do mesmo tamanho, e sua amiga pode não reconhecer quem está lá em cima.",
    ],
    outro: "palavra solene também tem a sua hora. Num velório, quase ninguém fala como fala no almoço.",
    fonte: "Montaigne, Ensaios, livro 3, capítulo 13",
  },
  {
    d: 158,
    lado: 1.9,
    y: 1.9,
    m: 2,
    som: 4,
    nome: "A janela",
    titulo: "E se desse para ver tudo?",
    texto: [
      "Montaigne conta que pedreiros ofereceram a Júlio Druso esconder a casa dele dos vizinhos. Druso preferia pagar o dobro para que todos vissem cada cômodo. Para Montaigne, é rara a vida que fica em ordem até por dentro.",
      "faça o mesmo teste. Se sua amiga pudesse ver o pedido, as versões e os cortes, alguma coisa deixaria você sem graça? O que incomoda pode mostrar o que falta resolver.",
    ],
    outro: "cortina não é mentira. Todo mundo precisa de um canto para rascunhar, e nem tudo o que fica fechado está errado.",
    fonte: "Montaigne, Ensaios, livro 3, capítulo 2",
  },
  {
    d: 210,
    lado: -1.8,
    y: 1.8,
    m: "mel",
    som: 0,
    nome: "O mel",
    titulo: "Flores dos outros, mel da abelha",
    texto: [
      "As abelhas colhem em muitas flores, mas o mel é só delas. Para Montaigne, aprender é parecido: misturar o que veio dos outros até formar o próprio julgamento.",
      "a frase pronta é a flor. Ela vira mel quando você corta, mexe e junta o que só você sabe, como a risada do pai da sua amiga. Sem essa parte, a flor só mudou de lugar.",
    ],
    outro: "o mel não apaga a flor. Quem escreveu antes continua ali, mesmo quando ninguém lembra o nome.",
    fonte: "Montaigne, Ensaios, livro 1, ensaio sobre a educação das crianças",
  },
  {
    d: 262,
    lado: 1.9,
    y: 2,
    m: 4,
    som: 1,
    nome: "A trombeta",
    titulo: "Para quem é a frase bonita?",
    texto: [
      "Montaigne desconfiava do bem que só é feito para ser visto. De quem só age bem se os outros souberem, dizia, não se pode esperar muito.",
      "olhe de novo para a frase mais bonita. Se ela saísse, sua amiga perderia um consolo ou você perderia um elogio? A resposta ajuda a decidir se ela fica.",
    ],
    outro: "as duas coisas podem andar juntas. Caprichar também é um jeito de dizer que a outra pessoa importa.",
    fonte: "Montaigne, Ensaios, livro 2, capítulo 16",
  },
  {
    d: 311,
    lado: -1.8,
    y: 2,
    m: 5,
    som: 5,
    nome: "O cata-vento",
    titulo: "Consolar sem discutir",
    texto: [
      "Montaigne precisou consolar uma mulher em luto. Em vez de discutir, acolheu a tristeza e foi levando a conversa, aos poucos, para outros assuntos. Para ele, a dor cede mais ao desvio do que ao argumento.",
      "frases como “foi melhor assim” tentam vencer a dor com uma explicação. Dá para reconhecer a perda primeiro e, só depois, convidar para um café.",
    ],
    outro:
      "Montaigne admite que o alívio durou pouco, porque a tristeza continuava lá. Às vezes, quem sofre quer falar da perda.",
    fonte: "Montaigne, Ensaios, livro 3, capítulo 4",
  },
  {
    d: 352,
    lado: 1.9,
    y: 1.9,
    m: 6,
    som: 3,
    nome: "O chapéu",
    titulo: "O costume fala por nós",
    texto: [
      "Montaigne observou que o costume chega de mansinho e acaba mandando em nós. O que todo mundo faz em volta passa a parecer natural.",
      "copiar a mensagem de um cartão já é costume, e quase ninguém se incomoda. Pedir a uma ferramenta ainda é novidade. O incômodo vem do que ela faz ou só da falta de costume?",
    ],
    outro:
      "há uma diferença. Quem recebe um cartão sabe que a mensagem é igual para todos. O texto da ferramenta pode parecer escrito só por você.",
    fonte: "Montaigne, Ensaios, livro 1, ensaio sobre o costume",
  },
  {
    d: 404,
    lado: -1.7,
    y: 2.5,
    m: 7,
    som: 7,
    nome: "A chave",
    titulo: "Um tribunal só seu",
    texto: [
      "Montaigne dizia ter leis e um tribunal próprios para julgar o que fazia. Os outros, para ele, só conseguem adivinhar quem somos por dentro.",
      "leia em voz alta, com a porta fechada. Onde a voz tropeça, talvez a frase não seja sua. Sua amiga só pode adivinhar. Você tem como conferir.",
    ],
    outro:
      "tribunal de uma pessoa só também erra. Talvez sua amiga reconheça você justamente numa frase em que você não se ouviu.",
    fonte: "Montaigne, Ensaios, livro 3, capítulo 2",
  },
]

export const RESUMO: Ideia[] = [
  {
    titulo: "A altura não muda o tamanho",
    texto: "Palavra difícil não aumenta o sentimento. Pode só afastar quem está falando.",
  },
  {
    titulo: "Flor vira mel",
    texto: "Uma frase emprestada fica sua quando passa pelo que só você sabe da sua amiga e do pai dela.",
  },
  {
    titulo: "Consolo não discute",
    texto: "Para Montaigne, explicar a dor ajuda menos do que levar a conversa, com jeito, para outro lugar.",
  },
  {
    titulo: "E dá para discordar",
    texto: "Talvez sua amiga não procure a sua voz. Talvez só precise saber que alguém lembrou dela.",
  },
]

export const GUT = { link: "https://www.gutenberg.org/ebooks/3600", onde: "Ler no Project Gutenberg, em inglês" }

export const VOZES: Citacao[] = [
  {
    em: -1,
    quem: "Montaigne, 1588",
    obra: "Ensaios, livro 3, capítulo 1",
    fala: "Falo no papel como falo com a primeira pessoa que encontro.",
    ...GUT,
  },
  {
    em: 0,
    quem: "Montaigne, 1580",
    obra: "Ensaios, livro 1, ensaio sobre a educação das crianças",
    fala: "O jeito de falar de que gosto é natural e simples, igual na escrita e na conversa.",
    ...GUT,
  },
  {
    em: 0,
    quem: "Montaigne, 1588",
    obra: "Ensaios, livro 3, capítulo 12",
    fala: "Alguém poderia dizer que aqui só fiz um buquê de flores alheias, e que de meu só entrou o fio que as amarra.",
    ...GUT,
  },
  {
    em: 0,
    quem: "Montaigne, 1580",
    obra: "Ensaios, livro 1, ensaio sobre a educação das crianças",
    fala: "As abelhas colhem aqui e ali, nas flores que encontram, mas depois fazem o mel, que é todo e só delas.",
    ...GUT,
  },
  {
    em: 0,
    quem: "Montaigne, 1580",
    obra: "Ensaios, livro 2, capítulo 12",
    fala: "Quando brinco com a minha gata, quem sabe se ela não se diverte comigo mais do que eu com ela?",
    ...GUT,
  },
]

export const TONS: Tom[] = [
  [56, ["#8a6a4e", "#c79d6d", "#684a3a", "#fbe3b0", "#b98f62", "#57392f", "#2a1a18"]],
  [94, ["#a07a55", "#d8b27c", "#7c573f", "#ffe9ba", "#c89c69", "#613f31", "#2e1c19"]],
  [116, ["#a8bfae", "#ebe3c4", "#6f9284", "#fcf7e2", "#b9ccb2", "#47665b", "#1f3532"]],
  [150, ["#8fb0ba", "#e6e2cd", "#5b8391", "#fbf6e4", "#a7c3c3", "#3b5f6e", "#1a323e"]],
  [186, ["#a9b7ad", "#ece2c6", "#7a8f86", "#fdf7e3", "#c2c9b0", "#566459", "#29332f"]],
  [204, ["#d4bd92", "#f3e6c5", "#a98a5c", "#fffaea", "#dfcca3", "#785b3f", "#392a22"]],
  [246, ["#d3a585", "#f3dabd", "#a96f58", "#fff4e2", "#e0b898", "#79483f", "#381f22"]],
  [276, ["#9ab6c8", "#ede5d3", "#698ca5", "#fffaec", "#b7cad0", "#43627b", "#1c3245"]],
  [322, ["#8fb0be", "#f1e2c0", "#5f8799", "#fff7df", "#aec5c4", "#3d5f70", "#1a303c"]],
  [346, ["#c6b26c", "#f2e5b2", "#8d8a48", "#fff8da", "#d2c17f", "#5f6138", "#2c2f20"]],
  [378, ["#c58a5c", "#f6cf92", "#97573f", "#ffeab6", "#d9a46e", "#6b3a37", "#321b22"]],
  [398, ["#6f4f6b", "#e19c74", "#573659", "#ffdf9f", "#ad7470", "#3b2747", "#1a1225"]],
  [410, ["#343659", "#b9756f", "#262845", "#ffd892", "#775b78", "#211f3d", "#0f0e20"]],
]
