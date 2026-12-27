import type { Achado, Citacao, Frase, Ideia, Oculto, Tom } from "./tipos"

export const FRASES: Frase[] = [
  {
    d: 63,
    lado: -3.4,
    texto: "À noite, Maquiavel lia os antigos",
    sub: "Fazia perguntas aos livros e dizia que eles respondiam",
  },
  { d: 92, lado: 3.2, texto: "Você também fez uma pergunta", sub: "A uma inteligência artificial, que respondeu com uma carta" },
  { d: 124, lado: -3.4, texto: "Sua amiga vai ver a frente", sub: "As palavras bonitas, sem as dúvidas nem os cortes" },
  {
    d: 144,
    lado: 3.2,
    texto: "Toda tapeçaria tem um avesso",
    sub: "Maquiavel dizia que todos veem a aparência, e poucos, o que há por trás",
  },
  { d: 178, lado: 0, texto: "A raposa e o leão", sub: "Para Maquiavel, quem governa precisa de esperteza e de força" },
  {
    d: 200,
    lado: 0,
    texto: "De onde se vê melhor a montanha?",
    sub: "Da planície, dizia Maquiavel. Cada lugar mostra uma parte",
  },
  { d: 246, lado: -3.4, texto: "“Que carta linda!”", sub: "Maquiavel desconfiava de quem só elogia" },
  { d: 279, lado: 3.2, texto: "O rio sobe sem avisar", sub: "Para Maquiavel, a sorte decide cerca de metade do que fazemos" },
  { d: 337, lado: -3.4, texto: "A carta acertou o alvo", sub: "Para Maquiavel, as ações costumam ser julgadas pelo resultado" },
  {
    d: 403,
    lado: 0,
    texto: "Ninguém viu como você fez",
    sub: "Só o resultado aparece: sua amiga mais tranquila, com a carta na mão",
  },
  { d: 424, lado: 0, texto: "Se consolou, está tudo bem?", sub: "E se a mesma carta não tivesse consolado?" },
]

export const OCULTOS: Oculto[] = [
  [72, 3.6, 4, 0.8, "será que perguntei direito?"],
  [86, -3.6, 4.4, 0.8, "e se eu perguntar de novo?"],
  [112, 3.4, 5.2, 0.9, "dá para perceber?"],
  [134, -3.6, 5.2, 0.9, "mostro o avesso?"],
  [166, 3.6, 5, 0.9, "essa frase serve para todo mundo?"],
  [188, -3.6, 5, 0.9, "foi esperteza ou cuidado?"],
  [214, -4.6, 5.4, 0.9, "estou vendo de longe?"],
  [234, 4.6, 5.4, 0.9, "como chego mais perto?"],
  [262, -4.2, 4.6, 0.9, "ficou bom mesmo?"],
  [290, 4.4, 4.2, 0.9, "e se eu tivesse ligado antes?"],
  [306, -4.4, 4.2, 0.9, "dá para se preparar?"],
  [364, 4.2, 4.6, 0.9, "ajudou de verdade?"],
  [400, 4.6, 5.2, 0.9, "eu faria igual outra vez?"],
]

export const PRINCIPE = (c: number) => `O Príncipe, capítulo ${c}, na tradução de W. K. Marriott`

export const ACHADOS: Achado[] = [
  {
    d: 76,
    lado: 1.7,
    y: 1.6,
    m: 0,
    som: 6,
    nome: "A roupa",
    titulo: "Vestir-se para conversar",
    texto: [
      "Numa carta de 1513, Maquiavel conta que, à noite, tirava a roupa suja de barro e vestia uma digna da corte antes de abrir os livros. Depois, anotava o que tinha aproveitado e escrevia o próprio livro.",
      "você também fez perguntas e recebeu respostas. Dá para fazer como ele: tratar a resposta da ferramenta como conversa, anotar o que serviu e só então escrever a sua carta.",
    ],
    outro: "num dia difícil, a resposta pronta pode ser tudo o que dá para enviar.",
    fonte: "Maquiavel, carta a Francesco Vettori, dezembro de 1513, na tradução de W. K. Marriott",
  },
  {
    d: 107,
    lado: -1.9,
    y: 1.8,
    m: 1,
    som: 0,
    nome: "A tapeçaria",
    titulo: "O desenho e o avesso",
    texto: [
      "Maquiavel dizia que todos veem o que um príncipe parece ser, e poucos sabem o que ele é. Dá para pensar numa tapeçaria, com o desenho na frente e os nós atrás.",
      "sua amiga vai ver o desenho pronto. O pedido, os cortes e as trocas ficam no avesso. Pelo raciocínio de Maquiavel, a frente basta para causar efeito. Falta decidir se basta para uma amizade.",
    ],
    outro: "ninguém entrega um presente explicando como fez o embrulho. Guardar o avesso também pode ser delicadeza.",
    fonte: PRINCIPE(18),
  },
  {
    d: 158,
    lado: 1.9,
    y: 1.7,
    m: 2,
    som: 2,
    nome: "A raposa",
    titulo: "Perceber a armadilha",
    texto: [
      "Para Maquiavel, quem governa precisa ser raposa e leão. O leão assusta os lobos, mas cai nas armadilhas. A raposa percebe as armadilhas, mas não se defende dos lobos.",
      "a armadilha é a frase que serve para qualquer perda. A raposa percebe: troque o nome e, se nada muda, o pai da sua amiga ainda não está ali. Cortar uma frase bonita pede a coragem do leão.",
    ],
    outro: "frase pronta também ampara. Às vezes, “meus sentimentos” é tudo o que alguém consegue ler naquele dia.",
    fonte: PRINCIPE(18),
  },
  {
    d: 218,
    lado: -1.8,
    y: 1.7,
    m: 3,
    som: 1,
    nome: "O cavalete",
    titulo: "De onde você olha?",
    texto: [
      "Maquiavel lembrava que quem desenha montanhas desce até a planície, e quem desenha a planície sobe a montanha. Cada posição mostra uma parte e esconde outra.",
      "de perto, você pode não notar uma frase confusa, porque já sabe o que quis dizer. A ferramenta olha de longe e talvez note, mas só conhece o que você contou.",
    ],
    outro: "certas coisas só aparecem de perto. Nenhuma distância mostra como era a risada do pai dela.",
    fonte: "O Príncipe, dedicatória, na tradução de W. K. Marriott",
  },
  {
    d: 258,
    lado: 1.9,
    y: 1.9,
    m: 4,
    som: 5,
    nome: "O espelho",
    titulo: "Quem só elogia",
    texto: [
      "Maquiavel avisava que os príncipes vivem cercados de bajuladores. A defesa era deixar claro que a verdade não ofende e escolher poucas pessoas sábias para dizê-la.",
      "ferramentas de conversa tendem a concordar com quem pergunta. Se você só ouviu “ficou linda”, peça à ferramenta que aponte o que está frio, vago ou exagerado. Ou mostre a alguém de confiança.",
    ],
    outro: "um elogio na hora certa também dá coragem. Sem ele, talvez a carta nunca saísse da gaveta.",
    fonte: PRINCIPE(23),
  },
  {
    d: 302,
    lado: -1.7,
    y: 1.9,
    m: 5,
    som: 3,
    nome: "A comporta",
    titulo: "Antes da cheia",
    texto: [
      "Maquiavel comparou a sorte a um rio que transborda e arrasta tudo. Na hora da cheia, ninguém segura a água. Os diques precisam ser feitos antes, com tempo bom.",
      "o texto vem depois da cheia, e nenhuma frase segura uma perda. Os diques da amizade são anteriores: as conversas, as visitas, o costume de perguntar como a outra pessoa está.",
    ],
    outro: "ninguém está sempre por perto. Chegar depois, com o que deu para trazer, também conta.",
    fonte: PRINCIPE(25),
  },
  {
    d: 352,
    lado: 1.9,
    y: 1.9,
    m: 6,
    som: 4,
    nome: "O alvo",
    titulo: "“Os fins justificam os meios”",
    texto: [
      "Essa frase famosa não está em O Príncipe. O que o livro diz é que, nas ações das pessoas, e mais ainda nas dos príncipes, o que se olha é o resultado.",
      "sua amiga ficou mais tranquila, e por esse critério deu certo. Só que o resultado também depende da sorte. Num dia pior, a mesma carta poderia ter machucado. Ela seria menos cuidadosa por isso?",
    ],
    outro: "para quem está sofrendo, o consolo pode importar muito mais do que o jeito de escrever.",
    fonte: PRINCIPE(18),
  },
  {
    d: 404,
    lado: -1.7,
    y: 2.6,
    m: 7,
    som: 8,
    nome: "A vela",
    titulo: "Como as coisas são",
    texto: [
      "Maquiavel preferia escrever sobre o mundo como ele é. Dizia que quem troca o que se faz pelo que se deveria fazer caminha para a ruína.",
      "talvez você tenha imaginado um texto só seu, escrito de uma vez. O de verdade teve ajuda, dúvida e rascunho, e chegou a alguém que precisava. Dá para julgar a carta real em vez da ideal.",
    ],
    outro: "pensar em como deveria ser também tem valor. É assim que se descobre o que mudar na próxima.",
    fonte: PRINCIPE(15),
  },
]

export const RESUMO: Ideia[] = [
  {
    titulo: "Conversar, depois escrever",
    texto: "Maquiavel anotava as respostas e escrevia o próprio livro. A ferramenta também pode ser só o começo.",
  },
  { titulo: "O resultado engana", texto: "Consolar depende também do dia e da sorte. Dar certo não prova que houve cuidado." },
  { titulo: "Os diques vêm antes", texto: "Nenhuma carta segura uma perda. O que ampara é o que vocês já tinham construído." },
  {
    titulo: "E dá para discordar",
    texto: "Para quem sofre, o consolo pode importar muito mais do que o jeito como a carta foi escrita.",
  },
]

export const MARRIOTT = { link: "https://www.gutenberg.org/ebooks/1232", onde: "Ler no Project Gutenberg, em inglês" }

export const VOZES: Citacao[] = [
  {
    em: -1,
    quem: "Maquiavel",
    obra: "O Príncipe, capítulo 25",
    fala: "A sorte decide metade das nossas ações, mas ainda nos deixa governar a outra metade, ou quase isso.",
    nota: "Maquiavel não chegou a publicar O Príncipe.",
    ...MARRIOTT,
  },
  {
    em: 0,
    quem: "Maquiavel",
    obra: "Carta a Francesco Vettori, dezembro de 1513",
    fala: "Não hesito em falar com eles [os autores antigos] e em perguntar por que agiram assim; e eles, com bondade, me respondem.",
    ...MARRIOTT,
  },
  {
    em: 0,
    quem: "Maquiavel",
    obra: "O Príncipe, capítulo 18",
    fala: "Todos veem o que você parece ser, poucos sabem de verdade o que você é.",
    ...MARRIOTT,
  },
  {
    em: 0,
    quem: "Maquiavel",
    obra: "O Príncipe, capítulo 18",
    fala: "É preciso ser raposa para descobrir as armadilhas e leão para assustar os lobos.",
    ...MARRIOTT,
  },
  {
    em: 0,
    quem: "Maquiavel",
    obra: "O Príncipe, capítulo 23",
    fala: "Não há outro jeito de se proteger dos bajuladores senão deixar claro que dizer a verdade não ofende você.",
    ...MARRIOTT,
  },
]

export const TONS: Tom[] = [
  [56, ["#2f3a6e", "#c08f86", "#222b56", "#ffd9a0", "#77719c", "#242d59", "#0e1230"]],
  [94, ["#525a8c", "#dcaa98", "#3d4574", "#ffe2b0", "#9d8aa4", "#333b67", "#151835"]],
  [116, ["#e2ae8c", "#f9e5c8", "#bf7450", "#fff5e2", "#e8bb95", "#87493a", "#3a1d1a"]],
  [148, ["#dfc793", "#f7ecca", "#b59656", "#fffae8", "#e2cd99", "#7b6238", "#322713"]],
  [174, ["#b4c09c", "#eff0d4", "#83946c", "#fffdea", "#c6cda5", "#5b6a44", "#252e1c"]],
  [200, ["#a4c3cb", "#f2ead0", "#6b98a0", "#fffcec", "#c6d2ba", "#4e6c58", "#1f3029"]],
  [232, ["#94bccf", "#f5e6c4", "#5d92aa", "#fff9e4", "#ccd0ab", "#596f49", "#23301f"]],
  [260, ["#c3b8b0", "#f4e3cd", "#91837d", "#fff6e8", "#d6c4ae", "#6a5547", "#2e231e"]],
  [284, ["#7690a0", "#d5dacf", "#4b6877", "#f4f2e4", "#98adb0", "#3a525f", "#14242c"]],
  [306, ["#84a3ac", "#e2e0ca", "#567c88", "#f9f4e0", "#a8bcb2", "#416062", "#182b2e"]],
  [326, ["#b9c4a6", "#f4e8c0", "#87986c", "#fffae2", "#d2d0a0", "#5e6c42", "#262e1a"]],
  [350, ["#e6ba78", "#fae8b4", "#bd8042", "#fff6d8", "#eacb8e", "#845532", "#392016"]],
  [378, ["#d8896c", "#f8d29c", "#a45342", "#ffeabd", "#dfa47b", "#733631", "#32151a"]],
  [394, ["#7b628d", "#eba88b", "#5b4573", "#ffdb9f", "#a98291", "#41325d", "#1c1632"]],
  [410, ["#26345f", "#9d859c", "#1b264b", "#ffd490", "#535a80", "#1a2449", "#090e23"]],
]
