import type { Achado, Citacao, Frase, Ideia, Oculto, Tom } from "./tipos"

export const FRASES: Frase[] = [
  { d: 63, lado: -3.4, texto: "A folha continua em branco", sub: "Você quer consolar sua amiga, e nenhuma frase parece servir" },
  { d: 92, lado: 3.2, texto: "Então você pede ajuda", sub: "“Escreva uma carta para uma amiga que perdeu o pai”" },
  {
    d: 130,
    lado: 0,
    texto: "O mesmo pedido, três motivos",
    sub: "Cuidado, pressa ou medo: para Kant, é aí que está a diferença",
  },
  { d: 175, lado: 3.4, texto: "A ferramenta pede detalhes", sub: "Quem ele era, como adoeceu, o que sua amiga contou a você" },
  { d: 194, lado: 0, texto: "De quem é essa história?", sub: "Uma parte você viveu. A outra, sua amiga confiou a você" },
  {
    d: 227,
    lado: 0,
    texto: "E se todo mundo fizesse o mesmo?",
    sub: "É assim que Kant testa uma regra: supondo que ela valha para todos",
  },
  {
    d: 247,
    lado: -3.4,
    texto: "O que aconteceria com a confiança?",
    sub: "Talvez ninguém soubesse mais onde vai parar um segredo",
  },
  {
    d: 288,
    lado: 3.2,
    texto: "Do outro lado existe uma pessoa",
    sub: "Para Kant, ninguém pode ser tratado só como meio para alguma coisa",
  },
  { d: 325, lado: 0, texto: "Dois filósofos discordaram", sub: "Hegel e Benjamin Constant apontaram limites nas ideias de Kant" },
  { d: 403, lado: 0, texto: "Ninguém viu o que você contou", sub: "Ficou entre você, a ferramenta e a sua consciência" },
  { d: 424, lado: 0, texto: "E você, o que contaria?", sub: "E o que guardaria, mesmo sem ninguém por perto?" },
]

export const OCULTOS: Oculto[] = [
  [62, 3.2, 3.6, 0.8, "por onde começo?"],
  [84, -3.6, 3.4, 0.8, "será que peço ajuda?"],
  [98, 3.4, 4.6, 0.9, "fica mais bonito?"],
  [104, -3.8, 5.6, 0.9, "posso encurtar?"],
  [116, 3, 6.4, 0.9, "cabe mais carinho?"],
  [163, -6.6, 5.1, 1, "por pressa", true],
  [168, 7, 5.1, 1, "por medo de errar", true],
  [179.6, 0, 6.9, 1.1, "por carinho", true],
  [200, 0, 8.3, 0.9, "e se todos fizessem?"],
  [215.6, 0, 8.3, 0.9, "e se todos fizessem?"],
  [231, 0, 8.3, 0.9, "e se todos fizessem?"],
  [322, 2.6, 3.1, 0.7, "posso contar isso?"],
  [345, -4.4, 4.2, 0.9, "e se a verdade pesar?"],
  [402, 4.6, 6, 0.9, "você viu?"],
]

export const ACHADOS: Achado[] = [
  {
    d: 76,
    lado: 1.7,
    y: 1.4,
    m: "folha",
    som: 7,
    nome: "A folha",
    titulo: "O motivo do pedido",
    texto: [
      "Para Kant, o valor moral de uma ação está no motivo. Quem ajuda só para ser admirado faz uma coisa útil, mas o gesto ganha valor moral quando a pessoa ajuda porque reconhece que é o certo.",
      "a carta pode nascer da certeza de que cuidar é o certo, da pressa ou do medo de parecer insensível. O texto pode sair igual. Por isso, para Kant, a carta pronta não mostra o valor moral do gesto.",
    ],
    outro:
      "sua amiga não conhece o motivo, mas sente o efeito. Quem dá mais peso às consequências diria que uma carta que consola já fez um bem.",
    fonte: "Kant, Fundamentação da Metafísica dos Costumes, primeira seção",
  },
  {
    d: 107,
    lado: -1.9,
    y: 2,
    m: 1,
    som: 1,
    nome: "O nó",
    titulo: "Pensar com a própria cabeça",
    texto: [
      "Kant dizia que é cômodo ter um livro que entende por nós e um pastor que tem consciência por nós. O risco, para ele, é a pessoa se acostumar e não saber mais pensar sem alguém no comando.",
      "a ferramenta ajuda a encontrar palavras, mas não conhece sua amiga. Se até a escolha do que dizer ficou com a ferramenta, quem pensou em quem vai ler?",
    ],
    outro: "diante da dor de alguém, começar é difícil. Um apoio no início não impede de julgar depois.",
    fonte: "Kant, Resposta à pergunta: o que é o Esclarecimento?, 1784",
  },
  {
    d: 158,
    lado: 1.9,
    y: 1.9,
    m: 4,
    som: 4,
    nome: "O cofre",
    titulo: "O que foi confiado a você",
    texto: [
      "Kant dá o exemplo de um depósito: alguém deixou dinheiro com você e morreu sem avisar ninguém. Se todos pudessem ficar com o dinheiro nesse caso, ninguém mais deixaria nada guardado com ninguém.",
      "sua amiga contou a você como o pai adoeceu e qual foi a última conversa dos dois. Digitar isso num programa passa adiante uma coisa confiada. Se todo segredo pudesse seguir esse caminho, quem ainda contaria um?",
    ],
    outro:
      "contar a uma pessoa e digitar num programa são situações diferentes. Dá para tirar os nomes e conferir, nas regras do serviço, o que ele guarda e como usa.",
    fonte: "Kant, Crítica da Razão Prática, parágrafo 4",
  },
  {
    d: 210,
    lado: -1.8,
    y: 1.8,
    m: 3,
    som: 3,
    nome: "O molde",
    titulo: "O teste da regra",
    texto: [
      "Kant propõe um teste: escreva a regra que você está seguindo e suponha que todo mundo a siga. Se, com todos seguindo, a regra deixa de funcionar, ela não passa.",
      "a regra seria “para consolar alguém, conto a uma ferramenta o que essa pessoa me confiou”. Ela depende de alguém ter confiado em você. Se todos fizessem igual, menos gente confiaria, e faltaria o que contar.",
    ],
    outro:
      "mude a regra para “conto sem dizer de quem é”, e o resultado já pode ser outro. O teste depende muito de como a regra é escrita.",
    fonte: "Kant, Fundamentação, segunda seção",
  },
  {
    d: 311,
    lado: -1.8,
    y: 1.8,
    m: 5,
    som: 5,
    nome: "O guarda-chuva",
    titulo: "Uma pessoa, nunca só um meio",
    texto: [
      "Contar com a ajuda dos outros faz parte da vida. O problema, para Kant, é usar alguém só como meio, de um jeito com que essa pessoa não poderia concordar.",
      "a história do pai pode estar ali porque sua amiga importa ou porque deixa o texto mais emocionante. Para separar as duas coisas, pergunte: sabendo o motivo, sua amiga poderia concordar?",
    ],
    outro: "imaginar a resposta dela não garante acertar, e perguntar no meio do luto pesa. Às vezes, resta decidir com cuidado.",
    fonte: "Kant, Fundamentação, segunda seção",
  },
  {
    d: 334,
    lado: -1.8,
    y: 1.5,
    m: 7,
    som: 7,
    nome: "A cerca",
    titulo: "A crítica de Hegel",
    texto: [
      "Hegel achava o teste de Kant vazio. Mostrar que o roubo acaba com a propriedade só convence quem já acredita que a propriedade deve existir.",
      "com segredos acontece parecido. O teste mostra que espalhar confidências acaba com a confiança, mas não explica por que ela merece ser protegida. Para Hegel, essa resposta vem da vida em comum.",
    ],
    outro:
      "quem defende Kant pode responder que o problema está em quem age: aceita a confiança do outro e, ao mesmo tempo, faz o que acaba com ela.",
    fonte: "Ideia adaptada de Hegel, Princípios da Filosofia do Direito, parágrafo 135",
  },
  {
    d: 352,
    lado: 1.9,
    y: 1.9,
    m: 6,
    som: 6,
    nome: "A sineta",
    titulo: "“Você contou para alguém?”",
    texto: [
      "Para Kant, dizer a verdade é um dever com qualquer pessoa. Benjamin Constant discordava: para ele, só devemos a verdade a quem tem direito a ela.",
      "sua amiga pergunta se você falou do pai dela com alguém. Kant diria: quem responde deve a verdade. Constant perguntaria antes se ela tem direito a essa resposta. Como a história é dela, aqui os dois podem acabar concordando.",
    ],
    outro:
      "uma verdade pode aliviar quem conta e pesar em quem ouve. O momento e o jeito de dizer também fazem parte da escolha.",
    fonte: "Kant, Sobre um suposto direito de mentir por amor à humanidade, 1797",
  },
  {
    d: 404,
    lado: -1.7,
    y: 2.7,
    m: 8,
    som: 8,
    nome: "A estrela",
    titulo: "A lei dentro de você",
    texto: [
      "Na conclusão de um dos seus livros, Kant admira duas coisas: o céu estrelado acima dele e a lei moral dentro dele. Para ele, a razão reconhece o que é certo sem precisar de plateia.",
      "ninguém viu o que você digitou, o que apagou nem o que decidiu guardar. Se o certo dependesse de alguém olhando, nada disso teria importância. Para Kant, importa do mesmo jeito.",
    ],
    outro: "a consciência também erra. Ela pode acusar quem só quis ajudar e deixar em paz quem devia se incomodar.",
    fonte: "Kant, Crítica da Razão Prática, conclusão",
  },
]

export const RESUMO: Ideia[] = [
  {
    titulo: "O motivo pesa",
    texto: "Duas cartas iguais podem ter valores diferentes, porque Kant olha para a razão de cada uma.",
  },
  { titulo: "O que foi confiado", texto: "Se todo segredo pudesse ser passado adiante, as pessoas deixariam de contar." },
  {
    titulo: "Ninguém é só um meio",
    texto: "Para Kant, a história do pai cabe na carta quando está ali pela sua amiga, e não só para comover.",
  },
  {
    titulo: "E dá para discordar",
    texto: "Para Constant, nem todos têm direito à verdade. Para Hegel, o teste já parte de valores prontos.",
  },
]

export const VOZES: Citacao[] = [
  {
    em: -1,
    quem: "Kant, 1788",
    obra: "Crítica da Razão Prática, conclusão",
    fala: "Duas coisas enchem a mente de admiração e respeito sempre novos e crescentes […]: o céu estrelado acima de mim e a lei moral dentro de mim.",
    link: "https://www.gutenberg.org/ebooks/5683",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Kant, 1784",
    obra: "Resposta à pergunta: o que é o Esclarecimento?",
    fala: "É tão cômodo ser menor! Tenho um livro que entende por mim, um pastor que tem consciência por mim […].",
    nota: "Menor, aqui, é quem deixa outra pessoa pensar no seu lugar.",
    link: "https://www.marxists.org/reference/subject/ethics/kant/enlightenment.htm",
    onde: "Ler no Marxists Internet Archive, em inglês",
  },
  {
    em: 0,
    quem: "Kant, 1785",
    obra: "Fundamentação da Metafísica dos Costumes, segunda seção",
    fala: "Aja apenas segundo a máxima que você possa, ao mesmo tempo, querer que se torne uma lei universal.",
    nota: "Máxima é a regra que você segue quando age, mesmo sem dizer.",
    link: "https://www.gutenberg.org/ebooks/5682",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Kant, 1785",
    obra: "Fundamentação da Metafísica dos Costumes, segunda seção",
    fala: "Aja de modo a tratar a humanidade, na sua pessoa e na de qualquer outra, sempre como um fim, nunca só como meio.",
    link: "https://www.gutenberg.org/ebooks/5682",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Benjamin Constant, citado por Kant em 1797",
    obra: "Sobre um suposto direito de mentir por amor à humanidade",
    fala: "Dizer a verdade só é um dever para com quem tem direito à verdade.",
    nota: "Kant responde, no mesmo texto, que esse dever vale diante de qualquer pessoa.",
    link: "https://fr.wikisource.org/wiki/D%E2%80%99un_pr%C3%A9tendu_droit_de_mentir_par_humanit%C3%A9",
    onde: "Ler no Wikisource, em francês",
  },
  {
    em: 0,
    quem: "Hegel, 1820",
    obra: "Princípios da Filosofia do Direito, parágrafo 135",
    fala: "Que não exista propriedade contém, em si, tão pouca contradição quanto não existir este ou aquele povo […].",
    link: "https://www.marxists.org/reference/archive/hegel/works/pr/prmorali.htm#PR135",
    onde: "Ler no Marxists Internet Archive, em inglês",
  },
]

export const TONS: Tom[] = [
  [0, ["#c3ced4", "#e2e4df", "#93a9b6", "#f6f4ec", "#c3ced2", "#5b7284", "#22364a"]],
  [72, ["#c6cfd2", "#e6e3da", "#9fb0ba", "#f7f3e8", "#c6cdd0", "#5c7080", "#22364a"]],
  [100, ["#dcaea9", "#f1d9cc", "#c46a70", "#fbeadd", "#e2aaa3", "#8b3a4f", "#4a1c31"]],
  [128, ["#dfc0b4", "#f2e2d0", "#cc8a80", "#fbf0e2", "#e0b5a8", "#8a4a55", "#4a2235"]],
  [140, ["#dccda6", "#f4ebd2", "#cfa878", "#fdf6e3", "#e2d2ab", "#8f7450", "#4a3a2c"]],
  [152, ["#a9c5bb", "#dbe6d6", "#6f9e95", "#f4f5e6", "#a5c5bb", "#37646a", "#183f49"]],
  [198, ["#7fabc9", "#c9dde8", "#3b7aa6", "#eff6f5", "#8db7d2", "#1c4d7a", "#0f3054"]],
  [234, ["#8fb6cf", "#d4e3ea", "#4d88af", "#f4f8f4", "#9cc0d6", "#265a86", "#12365a"]],
  [262, ["#bdd1da", "#e6ebe8", "#7da9c0", "#fbfaf3", "#b9d0da", "#477592", "#1f4761"]],
  [300, ["#e3bd80", "#f5e5c0", "#d18f48", "#fff7e2", "#e8c48a", "#80543f", "#482b27"]],
  [346, ["#9f91b8", "#d6cadb", "#66538b", "#f1e9ef", "#ad9dc2", "#41345f", "#251d40"]],
  [376, ["#22436d", "#5b84aa", "#142c50", "#8db4cf", "#4f7ba3", "#122b4d", "#081629"]],
  [410, ["#0c2140", "#2a5a88", "#081830", "#5688ae", "#33638e", "#0b1f3c", "#050f1f"]],
]
