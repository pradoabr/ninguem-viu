import type { Achado, Citacao, Frase, Ideia, Oculto, Tom } from "./tipos"

export const FRASES: Frase[] = [
  { d: 63, lado: -3.4, texto: "Sua amiga respondeu", sub: "“Só você escreveria isso para mim”" },
  { d: 92, lado: 3.2, texto: "A resposta incomoda um pouco", sub: "Sua amiga não sabe que uma inteligência artificial ajudou" },
  {
    d: 124,
    lado: -3.4,
    texto: "Platão imaginou uma caverna",
    sub: "Nela, as pessoas veem sombras e acreditam que são a realidade inteira",
  },
  { d: 144, lado: 3.2, texto: "E contou a história de um anel", sub: "Quem o usa fica invisível e pode fazer o que quiser" },
  { d: 178, lado: 0, texto: "Você também está invisível", sub: "Por enquanto, só você sabe da ajuda que a carta teve" },
  { d: 196, lado: 0, texto: "Parecer e ser", sub: "Em Platão, alguém pergunta: vale mais ser justo ou só parecer?" },
  { d: 240, lado: -3.4, texto: "Três vozes discutem em você", sub: "Platão dividiu a alma em desejo, orgulho e razão" },
  {
    d: 288,
    lado: 3.2,
    texto: "Cada uma puxa para um lado",
    sub: "O desejo quer sossego, o orgulho quer elogio e a razão tenta conduzir",
  },
  { d: 325, lado: 0, texto: "Até a escrita já foi suspeita", sub: "Em Platão, um rei teme que ela enfraqueça a memória" },
  { d: 403, lado: 0, texto: "Ninguém viu como a carta nasceu", sub: "Isso muda o consolo que sua amiga sentiu?" },
  { d: 424, lado: 0, texto: "E você, contaria?", sub: "Quando, de que jeito e por qual motivo?" },
]

export const OCULTOS: Oculto[] = [
  [70, 3.4, 3.6, 0.8, "será que é só isso?"],
  [84, -3.6, 3.8, 0.8, "quem segura a figura?"],
  [118, 3.4, 5.4, 0.9, "e se eu olhar melhor?"],
  [186, -3.4, 4.4, 0.9, "conto ou não conto?"],
  [207, 3.4, 5.6, 0.9, "pareço perto?"],
  [220, -3.6, 5.6, 0.9, "foi você mesmo?"],
  [272, -4.6, 3.4, 0.9, "aceito o elogio?"],
  [279, 4.6, 4.2, 0.9, "divido o crédito?"],
  [286, -4.2, 5, 0.9, "o que faz bem a ela?"],
  [362, -4.4, 4.2, 0.9, "treino mais uma vez?"],
  [402, 4.6, 5.4, 0.9, "como eu contaria?"],
]

export const ACHADOS: Achado[] = [
  {
    d: 76,
    lado: 1.7,
    y: 1.5,
    m: 0,
    som: 7,
    nome: "A sombra",
    titulo: "A parte que aparece",
    texto: [
      "Na caverna de Platão, prisioneiros só veem sombras na parede. Como nunca viram outra coisa, acreditam que elas são tudo o que existe.",
      "sua amiga leu o texto pronto e concluiu que só você escreveria aquilo. A conclusão faz sentido com o que ela viu. Falta a parte que só você conhece: como o texto foi feito.",
    ],
    outro:
      "toda carta mostra só uma parte. Quase ninguém conta quantas vezes apagou e recomeçou, e ninguém chama isso de engano.",
    fonte: "Platão, A República, livro VII, 514a a 515c",
  },
  {
    d: 107,
    lado: -1.9,
    y: 2,
    m: 1,
    som: 4,
    nome: "A corrente",
    titulo: "Uma lembrança que não aconteceu",
    texto: [
      "Na caverna, quem se solta das correntes precisa virar o rosto e olhar de novo. No começo, a luz incomoda, e a sombra ainda parece mais real do que as coisas.",
      "numa das versões, veio “lembro do seu pai sorrindo na varanda”. Soava verdadeiro, mas essa varanda nunca existiu. Uma inteligência artificial às vezes inventa detalhes. Conferir foi o seu jeito de virar o rosto.",
    ],
    outro: "a memória da gente também completa o que falta. Sem ajuda nenhuma, alguém pode lembrar de outra varanda.",
    fonte: "Platão, A República, livro VII, 515c a 516b",
  },
  {
    d: 158,
    lado: 1.9,
    y: 1.9,
    m: 2,
    som: 6,
    nome: "O anel",
    titulo: "Se ninguém pudesse descobrir",
    texto: [
      "Num cavalo de bronze, um pastor acha um anel que o deixa invisível. A história levanta uma dúvida: as pessoas agem bem porque acham certo ou só porque alguém pode ver?",
      "suponha que ninguém vá descobrir essa ajuda. Sem o medo de alguém saber, sobra a pergunta principal: existe um bom motivo para contar à sua amiga?",
    ],
    outro:
      "ficar em silêncio nem sempre é se esconder. Contar agora pode trocar o consolo dela por uma dúvida, e isso também conta.",
    fonte: "Platão, A República, livro II, 359d a 360d",
  },
  {
    d: 210,
    lado: -1.8,
    y: 1.8,
    m: 3,
    som: 7,
    nome: "A máscara",
    titulo: "Parecer e ser",
    texto: [
      "Glauco, personagem de A República, compara dois extremos: uma pessoa injusta que todos acham justa e uma pessoa justa que todos acham injusta. Depois pergunta qual delas é mais feliz.",
      "compare uma carta sincera que saiu fria com outra bonita, enviada quase sem ler. A primeira parece ter pouco carinho, e tem muito. A segunda parece ter muito. Será que tem? Qual das duas você gostaria de receber?",
    ],
    outro:
      "no teatro, a máscara empresta um rosto, e a emoção de quem atua pode ser real. Aparência e verdade nem sempre brigam.",
    fonte: "Platão, A República, livro II, 360e a 362c",
  },
  {
    d: 262,
    lado: 1.9,
    y: 2,
    m: 4,
    som: 1,
    nome: "As rédeas",
    titulo: "Três vozes diante do elogio",
    texto: [
      "Para Platão, a alma tem três partes: o desejo, que busca prazer e conforto, o orgulho, que busca reconhecimento, e a razão. Elas podem discordar, e cabe à razão conduzir.",
      "o desejo quer sossego e prefere não tocar no assunto. O orgulho quer o elogio e se envergonha, porque o mérito não foi todo seu. A razão pergunta o que faz bem à amizade.",
    ],
    outro: "nem sempre a razão percebe primeiro. Às vezes, é o incômodo que avisa que falta dizer alguma coisa.",
    fonte: "Platão, A República, livro IV, 439d a 441a",
  },
  {
    d: 311,
    lado: -1.8,
    y: 1.8,
    m: 5,
    som: 9,
    nome: "A lira",
    titulo: "Estar em acordo",
    texto: [
      "Platão compara a pessoa justa a um acorde: as partes dela são diferentes, mas cada uma faz o que lhe cabe, e todas soam juntas.",
      "há três notas para afinar, o que você sente, o que está escrito e o que você deixa sua amiga pensar. Se as três combinam, a ajuda incomoda menos. Se uma desafina, vale começar por ela.",
    ],
    outro:
      "dá para escrever cada palavra sem ajuda e ainda assim dizer o que não sente. Afinar depende mais da sinceridade do que da ferramenta.",
    fonte: "Platão, A República, livro IV, 443d e 443e",
  },
  {
    d: 340,
    lado: 1.9,
    y: 1.8,
    m: "papiro",
    som: 5,
    nome: "O papiro",
    titulo: "A invenção que preocupou um rei",
    texto: [
      "Num diálogo de Platão, um deus oferece a escrita a um rei do Egito. O rei não se convence: quem confiar nela vai deixar de exercitar a memória e parecer sábio sem ser.",
      "o argumento serve para qualquer ferramenta que faz algo por nós: o que deixamos de praticar pode enfraquecer. O que você não quer perder: achar as palavras ou pensar na sua amiga?",
    ],
    outro: "a escrita ficou, e foi por ela que essa crítica chegou até aqui. Uma ferramenta pode tirar um costume e abrir outro.",
    fonte: "Platão, Fedro, 274c a 275b",
  },
  {
    d: 358,
    lado: -1.9,
    y: 1.9,
    m: 6,
    som: 5,
    nome: "O ramo",
    titulo: "Consolar se aprende",
    texto: [
      "Para Aristóteles, aluno de Platão, a gente se torna justo praticando ações justas, como aprende a construir construindo.",
      "se consolar também se aprende assim, cada carta difícil é um treino. Quando a ferramenta faz a parte difícil, sua amiga recebe um bom texto, e você treina menos para a próxima vez.",
    ],
    outro:
      "bons exemplos também ensinam. Quem lê com atenção o que a ferramenta escreveu pode aprender a dizer melhor da próxima vez.",
    fonte: "Aristóteles, Ética a Nicômaco, livro II, capítulo 1",
  },
  {
    d: 404,
    lado: -1.7,
    y: 2.7,
    m: 7,
    som: 8,
    nome: "O sol",
    titulo: "Com o anel ou sem ele",
    texto: [
      "No fim de A República, Sócrates volta ao anel. Para ele, agir com justiça já faz bem à alma, mesmo que ninguém veja e nenhum prêmio venha depois.",
      "deixe de lado, por um instante, a chance de ela descobrir. Como você ficaria se contasse? E se guardasse? Por esse caminho, a resposta depende do que cada escolha faz com você.",
    ],
    outro:
      "o que alivia uma pessoa pode pesar na outra. Numa semana de luto, o que ela precisa talvez venha antes do que você quer dizer.",
    fonte: "Platão, A República, livro X, 612b",
  },
]

export const RESUMO: Ideia[] = [
  { titulo: "Ela viu só uma parte", texto: "Sua amiga julgou pelo que viu. O que falta para julgar melhor está com você." },
  { titulo: "Sobra o motivo", texto: "Se ninguém pode descobrir, o medo sai da conta e fica a sua escolha." },
  {
    titulo: "Um custo possível",
    texto: "O que uma ferramenta faz por nós, a gente pratica menos. Vale escolher o que não quer perder.",
  },
  {
    titulo: "E dá para discordar",
    texto: "Uma carta feita com ajuda pode dizer a verdade. E contar na hora errada também machuca.",
  },
]

export const VOZES: Citacao[] = [
  {
    em: -1,
    quem: "O rei Thamus, em Platão",
    obra: "Fedro, 274e",
    fala: "Quem inventa uma arte nem sempre é quem melhor julga a utilidade dela para quem vai usar.",
    nota: "Sócrates conta que o rei disse isso ao deus que inventou a escrita.",
    link: "https://www.gutenberg.org/ebooks/1636",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Glauco, em Platão",
    obra: "A República, livro II, 361a",
    fala: "O ponto mais alto da injustiça é ser tido por justo sem ser.",
    link: "https://www.gutenberg.org/ebooks/1497",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Sócrates, em Platão",
    obra: "A República, livro IV, 443d",
    fala: "O justo põe em ordem a sua vida interior, é senhor e lei de si mesmo e fica em paz consigo.",
    link: "https://www.gutenberg.org/ebooks/1497",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Sócrates, em Platão",
    obra: "A República, livro X, 612b",
    fala: "Que a pessoa faça o que é justo, tenha ou não o anel de Giges.",
    link: "https://www.gutenberg.org/ebooks/1497",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Aristóteles",
    obra: "Ética a Nicômaco, livro II, capítulo 1",
    fala: "É fazendo ações justas que nos tornamos justos.",
    link: "https://www.gutenberg.org/ebooks/8438",
    onde: "Ler no Project Gutenberg, em inglês",
  },
]

export const TONS: Tom[] = [
  [30, ["#c3ccc9", "#e6e0cd", "#9fa79c", "#f8f2e0", "#c8cbbf", "#66706c", "#2b3336"]],
  [38, ["#b7b9ad", "#e2d3b8", "#97907f", "#f8ecd2", "#c2b9a4", "#675a55", "#2c2628"]],
  [43.5, ["#3d2a2c", "#50352f", "#2a1b22", "#c08450", "#6b4738", "#271820", "#150c12"]],
  [50, ["#54393a", "#7d5040", "#352430", "#eda664", "#a06a50", "#33212a", "#170e16"]],
  [56, ["#54393a", "#7d5040", "#352430", "#eda664", "#a06a50", "#33212a", "#170e16"]],
  [94, ["#5e4040", "#a56a48", "#3d2934", "#f6bb74", "#b0755a", "#38242d", "#190f18"]],
  [114, ["#d3a777", "#f1d8aa", "#a9704a", "#fff0ca", "#dcb07e", "#74432f", "#38201f"]],
  [146, ["#9db49a", "#e6e2c2", "#66896f", "#fbf5de", "#afc39c", "#476252", "#22332d"]],
  [172, ["#86a3a0", "#cdd9cd", "#52777a", "#eef1e2", "#97b3ab", "#335458", "#152c31"]],
  [198, ["#c98f7c", "#efd2b4", "#9c524c", "#fbead2", "#dba98e", "#6f303a", "#371723"]],
  [240, ["#d3a081", "#f2dcbb", "#a8624d", "#fdf0da", "#dfb591", "#79403c", "#3a1c22"]],
  [266, ["#8fbcc4", "#ebe5cc", "#4f8d9a", "#fdf6df", "#a5ccca", "#2c6271", "#14343f"]],
  [304, ["#7fb0bd", "#f0e0bd", "#41808f", "#fff3d4", "#9ac4c6", "#28586a", "#12303c"]],
  [334, ["#b3b483", "#ede3b8", "#7c8350", "#fdf6da", "#c3c394", "#565f3c", "#2a3022"]],
  [370, ["#cf9560", "#f7d08e", "#a85a44", "#fff1c6", "#e3ab6c", "#743a3a", "#351a28"]],
  [398, ["#7d4358", "#eb9d5e", "#8f3f50", "#ffdc94", "#cf8453", "#4f2239", "#231023"]],
  [410, ["#3d2142", "#c9684c", "#6b2c4a", "#ffc97e", "#a5533f", "#331631", "#180a1b"]],
]
