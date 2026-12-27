import type { Achado, Citacao, Frase, Ideia, Oculto, Tom } from "./tipos"

export const FRASES: Frase[] = [
  { d: 63, lado: -3.4, texto: "Alguém pediu vinagre a Weisheng Gao", sub: "Ele não tinha, foi buscar com um vizinho e entregou" },
  { d: 92, lado: 3.2, texto: "Palavras também podem vir de fora", sub: "Você buscou as suas numa inteligência artificial" },
  { d: 124, lado: -3.4, texto: "Quanto tempo dura um luto?", sub: "Zai Wo, aluno de Confúcio, achava que um ano bastava" },
  {
    d: 144,
    lado: 3.2,
    texto: "A carta chega na primeira semana",
    sub: "E daqui a um ano, quem ainda vai escrever para sua amiga?",
  },
  {
    d: 178,
    lado: 0,
    texto: "Confúcio chorou por um aluno",
    sub: "Disseram que era demais. Ele não escondeu o quanto a perda doía",
  },
  { d: 194, lado: 0, texto: "Antes de enviar, três perguntas", sub: "Zengzi, aluno de Confúcio, fazia as três todos os dias" },
  {
    d: 252,
    lado: -3.4,
    texto: "Fazer sem estar presente",
    sub: "Para Confúcio, uma cerimônia sem presença era como se não tivesse acontecido",
  },
  { d: 279, lado: 3.2, texto: "Um dia, Confúcio pensou em partir", sub: "Iria de balsa, e já dizia quem iria junto" },
  {
    d: 337,
    lado: -3.4,
    texto: "A forma está completa",
    sub: "Abertura, consolo, despedida. O que falta para ser uma carta sua?",
  },
  { d: 403, lado: 0, texto: "Ninguém viu você reler a carta", sub: "Mas era na sua amiga que você pensava" },
  { d: 424, lado: 0, texto: "Uma carta pode ser presença?", sub: "O que faria sua amiga sentir você por perto?" },
]

export const PEDRA_D = [208, 226, 244]

export const OCULTOS: Oculto[] = [
  [72, 3.6, 4, 0.8, "de quem é esta frase?"],
  [86, -3.6, 4.4, 0.8, "será que devo contar?"],
  [112, 3.4, 5.2, 0.9, "ainda dá tempo de escrever?"],
  [134, -3.6, 5.2, 0.9, "e se eu escrever de novo?"],
  [166, 3.6, 5, 0.9, "posso chorar também?"],
  [186, -3.6, 5, 0.9, "chorei demais?"],
  [208, -5.4, 6.3, 0.95, "ajudei de verdade?", 18],
  [226, 5.4, 6.3, 0.95, "falei com sinceridade?", true],
  [244, -5.4, 6.3, 0.95, "faço o que digo?", true],
  [290, 4.4, 4.2, 0.9, "será que ofereço ajuda?"],
  [306, -4.4, 4.2, 0.9, "posso ir junto?"],
  [364, 4.2, 4.6, 0.9, "ficou só bonito?"],
  [400, 4.6, 5.2, 0.9, "basta estar por perto?"],
]

export const ANALECTOS = (l: number, c: number) => `Analectos, livro ${l}, capítulo ${c}, na tradução de James Legge`

export const ACHADOS: Achado[] = [
  {
    d: 76,
    lado: 1.7,
    y: 1.5,
    m: 0,
    som: 0,
    nome: "O vinagre",
    titulo: "De que casa veio?",
    texto: [
      "Weisheng Gao tinha fama de pessoa sincera. Um dia, alguém pediu vinagre. Gao pegou com um vizinho e entregou. Por causa disso, Confúcio duvidava da fama.",
      "uma leitura possível é que faltou dizer de onde o vinagre veio. Pedir ajuda, então, não seria o problema. O problema seria deixar sua amiga pensar que tudo saiu da sua despensa.",
    ],
    outro: "quem precisava de vinagre recebeu vinagre. Contar o trabalho que deu também pode soar como cobrança.",
    fonte: ANALECTOS(5, 23),
  },
  {
    d: 107,
    lado: -1.9,
    y: 1.7,
    m: 1,
    som: 3,
    nome: "O grão",
    titulo: "O luto tem prazo?",
    texto: [
      "O costume pedia três anos de luto pelos pais. Zai Wo achava um ano suficiente. Confúcio respondeu: se você fica em paz assim, faça. Depois, criticou o aluno: os pais nos carregam por três anos, e o luto responde a esse cuidado.",
      "se o luto responde a um cuidado tão longo, ele não cabe na primeira semana. A carta de hoje fica pronta em minutos. Lembrar da sua amiga daqui a um ano é a parte que leva tempo.",
    ],
    outro: "cada pessoa tem o seu ritmo. Para algumas, voltar logo à vida é um jeito de honrar quem partiu.",
    fonte: ANALECTOS(17, 21),
  },
  {
    d: 158,
    lado: 1.9,
    y: 1.9,
    m: 2,
    som: 2,
    nome: "A faixa branca",
    titulo: "Deixar a tristeza aparecer",
    texto: [
      "Quando morreu Yan Hui, um aluno muito querido, Confúcio chorou tanto que os outros estranharam. A resposta dele: se eu não chorar assim por este homem, por quem vou chorar?",
      "textos prontos costumam ser calmos e medidos. Se a perda também dói em você, esse tom esconde uma coisa importante para sua amiga: mais alguém sente falta do pai dela.",
    ],
    outro: "quem acabou de perder o pai pode não ter força para consolar você também. Às vezes, segurar o choro é cuidado.",
    fonte: ANALECTOS(11, 9),
  },
  {
    d: 218,
    lado: -1.8,
    y: 1.7,
    m: 3,
    som: 5,
    nome: "A pedra que soa",
    titulo: "Três perguntas do dia",
    texto: [
      "Zengzi, aluno de Confúcio, se perguntava todos os dias: fui leal a quem ajudei? Tive sinceridade com meus amigos? Pratico o que aprendi?",
      "as três viram um teste. Este texto serve à sua amiga ou só resolve o seu incômodo? Diz o que você sente? E, se promete “conte comigo”, você vai cumprir?",
    ],
    outro: "quem responde às três é você, sem perguntar a ninguém. Do que sua amiga precisa agora, só ela sabe.",
    fonte: ANALECTOS(1, 4),
  },
  {
    d: 262,
    lado: 1.9,
    y: 1.9,
    m: 4,
    som: 1,
    nome: "A taça",
    titulo: "Participar",
    texto: [
      "Ao homenagear os mortos, Confúcio agia como se eles estivessem ali. Dizia que, se não participasse, era como se não tivesse feito a cerimônia.",
      "a ferramenta consegue deixar tudo pronto sem você. Por esse raciocínio, a carta só acontece na parte em que você participa: lembrar, escolher, reler pensando na sua amiga.",
    ],
    outro: "sua amiga não vê quanto você participou. Para ela, a carta chega, é lida e pode consolar do mesmo jeito.",
    fonte: ANALECTOS(3, 12),
  },
  {
    d: 302,
    lado: -2.6,
    y: 2,
    m: 5,
    som: 6,
    nome: "A balsa",
    titulo: "Quem vai junto",
    texto: [
      "Confúcio achava que os seus ensinamentos não avançavam. Um dia, falou em sair pelo mar numa balsa e disse que Zilu, um dos alunos, iria junto.",
      "“conte comigo” é fácil de escrever, e uma ferramenta escreve muito bem. Mas a frase promete ir junto, como Zilu. Quem cumpre é você, num dia comum, quando as visitas já acabaram.",
    ],
    outro:
      "prometer companhia pesa. Oferecer uma coisa pequena e certa, como levar o almoço, pode valer mais do que um “sempre”.",
    fonte: ANALECTOS(5, 6),
  },
  {
    d: 352,
    lado: 1.9,
    y: 1.9,
    m: 6,
    som: 4,
    nome: "O sino",
    titulo: "Só sinos e tambores?",
    texto: [
      "Confúcio perguntava se a música é só sino e tambor, e se a cerimônia é só jade e seda. A pergunta sugere que os objetos não bastam: falta o que dá sentido a eles.",
      "abertura, consolo e despedida são os sinos e os tambores, e a ferramenta conhece bem essa forma. O sentido está no que liga você à sua amiga, e isso precisa vir de você.",
    ],
    outro: "a forma também ampara. Quando falta o que dizer, repetir o que todos dizem já é um jeito de estar junto.",
    fonte: ANALECTOS(17, 11),
  },
  {
    d: 404,
    lado: -1.7,
    y: 2.5,
    m: 7,
    som: 8,
    nome: "A esteira",
    titulo: "Guiar pela voz",
    texto: [
      "Um músico cego foi visitar Confúcio, que o guiou com a voz: aqui está o degrau, aqui está o assento. Depois, contou quem estava sentado em cada lugar.",
      "Confúcio não fez discurso. Disse só o que a visita precisava saber naquele momento. Para sua amiga, “estou aqui” e “amanhã passo aí” talvez guiem melhor do que uma página bonita.",
    ],
    outro: "uma carta comprida pode fazer companhia por mais tempo, porque dá para reler.",
    fonte: ANALECTOS(15, 41),
  },
]

export const RESUMO: Ideia[] = [
  {
    titulo: "Dizer de onde veio",
    texto: "Buscar palavras fora pode ser cuidado. No caso do vinagre, talvez faltasse só avisar.",
  },
  {
    titulo: "O luto é mais longo",
    texto: "A carta chega na primeira semana. Quem lembra meses depois cuida da parte que muita gente esquece.",
  },
  { titulo: "Estar na carta", texto: "A ferramenta dá a forma. Quem lembra, escolhe e cumpre o que prometeu é você." },
  { titulo: "E dá para discordar", texto: "Palavra emprestada também consola, e a forma ampara quem não sabe o que dizer." },
]

export const LEGGE = { link: "https://www.gutenberg.org/ebooks/3330", onde: "Ler no Project Gutenberg, em inglês" }

export const VOZES: Citacao[] = [
  {
    em: -1,
    quem: "Confúcio",
    obra: "Analectos, livro 3, capítulo 4",
    fala: "Nas cerimônias de luto, mais vale a tristeza profunda do que o cuidado com cada detalhe do rito.",
    nota: "Os Analectos foram reunidos por seguidores, depois da morte dele.",
    ...LEGGE,
  },
  {
    em: 0,
    quem: "Confúcio",
    obra: "Analectos, livro 3, capítulo 12",
    fala: "Se não estou presente no rito, é como se eu não o tivesse feito.",
    ...LEGGE,
  },
  {
    em: 0,
    quem: "Confúcio, sobre Yan Hui",
    obra: "Analectos, livro 11, capítulo 9",
    fala: "Se eu não chorar com toda a força por este homem, por quem vou chorar?",
    ...LEGGE,
  },
  {
    em: 0,
    quem: "Confúcio",
    obra: "Analectos, livro 1, capítulo 3",
    fala: "Palavras bonitas e aparência que agrada raramente andam com a verdadeira virtude.",
    ...LEGGE,
  },
  {
    em: 0,
    quem: "Confúcio",
    obra: "Analectos, livro 15, capítulo 40",
    fala: "Da linguagem, só se pede que ela transmita o sentido.",
    ...LEGGE,
  },
]

export const TONS: Tom[] = [
  [56, ["#40517f", "#c69fae", "#2f3d69", "#ffdcae", "#857da2", "#293358", "#10152c"]],
  [94, ["#5a6893", "#dcb6b0", "#434f7c", "#ffe6bf", "#a08fab", "#343f66", "#151a34"]],
  [116, ["#93bdb6", "#f4e4a8", "#64948a", "#fffadd", "#cfca8d", "#516c46", "#212f20"]],
  [148, ["#b3cfb8", "#f8e9a4", "#7fa57f", "#fffbdf", "#e0d183", "#6a7a41", "#2b331b"]],
  [172, ["#dfb795", "#f8e8cd", "#b48263", "#fff7e8", "#e6caa8", "#7f5440", "#372320"]],
  [192, ["#c9a9a8", "#f5e2d6", "#97797f", "#fff6ee", "#d9c1b9", "#6b5059", "#2c2029"]],
  [212, ["#84c3b5", "#f0ddd6", "#4f998b", "#fff7f1", "#aad2c4", "#2f665c", "#11322e"]],
  [250, ["#8fc4c4", "#f3dedb", "#559a9c", "#fff8f3", "#b1d3d0", "#30656b", "#113136"]],
  [280, ["#62a3ba", "#d9e9df", "#3a7892", "#fbfbf1", "#96c3cb", "#285a70", "#0e2a37"]],
  [318, ["#79aeb9", "#ece7cf", "#4a8494", "#fffbea", "#a7c9c5", "#31606d", "#122e36"]],
  [346, ["#a3bd80", "#f2ebbd", "#6f9155", "#fffbe0", "#c4d093", "#4f6b40", "#202f1f"]],
  [376, ["#dca268", "#f9dca2", "#ac6d44", "#fff0c4", "#e6ba7f", "#7c4a35", "#361e1c"]],
  [394, ["#6d6a8f", "#e6a887", "#524f78", "#ffdf9f", "#a68391", "#3a3860", "#191a34"]],
  [410, ["#22395a", "#8d86a2", "#182b48", "#ffd894", "#4f6480", "#162940", "#07111f"]],
]
