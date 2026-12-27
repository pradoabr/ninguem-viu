import type { Achado, Citacao, Frase, Ideia, Oculto, Tom } from "./tipos"

export const FRASES: Frase[] = [
  { d: 63, lado: -3.4, texto: "A carta ficou bonita", sub: "Mas você não sabe de onde vieram as palavras" },
  { d: 92, lado: 3.2, texto: "Muita gente escreveu antes", sub: "E a inteligência artificial aprendeu com esses textos" },
  { d: 124, lado: -3.4, texto: "Nietzsche batia nos ídolos", sub: "De leve, com um martelo, para ouvir se eram ocos" },
  {
    d: 144,
    lado: 1.2,
    texto: "Ele contava três transformações",
    sub: "Na primeira, o espírito é um camelo e carrega o que recebeu",
  },
  {
    d: 172,
    lado: 0,
    texto: "O trabalho torna uma coisa sua?",
    sub: "John Locke achava que sim, quando a coisa ainda era de todos",
  },
  {
    d: 200,
    lado: 0,
    texto: "Segunda transformação: o camelo vira leão",
    sub: "E enfrenta um dragão coberto de ordens: “tu deves”",
  },
  { d: 238, lado: 0, texto: "Terceira transformação: o leão vira criança", sub: "E cria um jogo novo com o que encontrou" },
  {
    d: 284,
    lado: 3.2,
    texto: "Entre repetir e criar",
    sub: "Para Nietzsche, somos uma corda sobre um abismo, sempre em travessia",
  },
  {
    d: 339,
    lado: 0,
    texto: "E se fosse para sempre?",
    sub: "Nietzsche propõe pensar na mesma vida repetida sem fim, escolha por escolha",
  },
  { d: 403, lado: 0, texto: "Ninguém viu de onde as palavras vieram", sub: "Você faz questão de saber?" },
  { d: 424, lado: 0, texto: "De quem é esta carta?", sub: "Sua, da ferramenta ou de quem escreveu antes?" },
]

export const OCULTOS: Oculto[] = [
  [72, 3.6, 4, 0.8, "posso copiar?"],
  [86, -3.6, 4.4, 0.8, "preciso ser original?"],
  [116, 3.4, 5.4, 0.9, "tem alguém aqui?"],
  [168, -3.8, 5, 0.9, "só estou repetindo?"],
  [205, 3.4, 5.6, 0.9, "será que devo usar?"],
  [212, -3.6, 6, 0.9, "e se eu não usar?"],
  [224, 3.6, 5.4, 0.9, "quem disse?"],
  [292, 4.6, 4.4, 0.9, "como atravesso?"],
  [350, 3.8, 4.6, 0.8, "faria de novo?"],
  [362, 3.8, 4.6, 0.8, "faria de novo?"],
  [374, 3.8, 4.6, 0.8, "faria de novo?"],
  [402, 4.6, 5.4, 0.9, "posso chamar de minha?"],
]

export const ACHADOS: Achado[] = [
  {
    d: 76,
    lado: 1.7,
    y: 1.5,
    m: 0,
    som: 3,
    nome: "A regra",
    titulo: "De onde vem uma regra?",
    texto: [
      "Nietzsche queria saber mais do que se uma regra é boa ou má. Perguntava em que condições as pessoas a inventaram e se ela ajudou ou atrapalhou a vida.",
      "“carta de verdade é a que sai só de você” parece uma regra eterna. Mas manuais com modelos de carta existem há séculos. Quando essa regra passou a valer para você, e o que ela protege?",
    ],
    outro:
      "saber de onde uma regra veio não prova que ela está errada. Ela pode proteger uma coisa boa, como a sinceridade entre amigos.",
    fonte: "Nietzsche, Genealogia da Moral, prólogo, seções 3 e 6",
  },
  {
    d: 107,
    lado: -1.9,
    y: 2,
    m: 1,
    som: 6,
    nome: "O martelo",
    titulo: "Ouvir se está oco",
    texto: [
      "Nietzsche chamava de ídolos as ideias que quase ninguém questiona. Batia nelas com um martelo, de leve, como quem bate num vaso para ouvir se é oco.",
      "bata em duas frases. “Fui eu que escrevi” soa oco se você mal leu o texto. “Quem pede ajuda está trapaceando” soa oco se você escolheu, cortou e mudou quase tudo.",
    ],
    outro: "uma frase pode soar oca para quem ouve e ter sido sincera para quem disse. O martelo não mede a intenção.",
    fonte: "Nietzsche, Crepúsculo dos Ídolos, prefácio",
  },
  {
    d: 158,
    lado: 1.9,
    y: 1.9,
    m: 2,
    som: 0,
    nome: "A carga",
    titulo: "O camelo carrega",
    texto: [
      "Nietzsche conta três transformações do espírito. Na primeira, ele é um camelo: ajoelha, pede o peso maior e o leva com respeito.",
      "enviar o texto exatamente como veio é carregar uma coisa pronta. Isso tem um lado bom, porque todo mundo aprende a falar repetindo. Fica a dúvida: você concorda com cada frase ou só aceitou?",
    ],
    outro: "no luto, ninguém cobra originalidade. “Meus sentimentos” é uma frase pronta, e mesmo assim consola.",
    fonte: "Nietzsche, Assim Falou Zaratustra, parte 1, Das três metamorfoses",
  },
  {
    d: 186,
    lado: -1.8,
    y: 1.7,
    m: "maca",
    som: 7,
    nome: "A maçã",
    titulo: "O trabalho torna meu?",
    texto: [
      "Para John Locke, a maçã no mato era de todos. Quem colhe mistura nela o próprio trabalho, e ela passa a ser sua, desde que ainda sobrem muitas e boas para os outros.",
      "você também trabalhou: explicou, escolheu, cortou. Pelo argumento de Locke, isso conta. Só que a maçã do exemplo não tinha autor, e os textos com que a ferramenta aprendeu tinham.",
    ],
    outro:
      "quem escreve também aprendeu lendo os outros, quase sempre sem pedir licença. Falta decidir se uma máquina que lê milhões de textos é o mesmo caso.",
    fonte: "Locke, Segundo Tratado sobre o Governo, parágrafos 27 e 28",
  },
  {
    d: 214,
    lado: -1.8,
    y: 1.8,
    m: 3,
    som: 2,
    nome: "A escama",
    titulo: "Cada escama, uma ordem",
    texto: [
      "O dragão de Nietzsche tem o corpo coberto de escamas, e em cada uma brilha um “tu deves”. O leão responde “eu quero” e abre espaço para decidir por conta própria.",
      "as ordens vêm de todo lado. “Escreva sem ajuda.” “Use ou fique para trás.” “Avise que usou.” O leão perguntaria a cada uma quem mandou e por que obedecer.",
    ],
    outro:
      "dizer não a tudo também pode ser obedecer, só que ao contrário. Algumas ordens continuam fazendo sentido depois da pergunta.",
    fonte: "Nietzsche, Assim Falou Zaratustra, parte 1, Das três metamorfoses",
  },
  {
    d: 254,
    lado: 1.9,
    y: 1.8,
    m: 4,
    som: 7,
    nome: "O pião",
    titulo: "A criança cria",
    texto: [
      "Na última transformação, o leão vira criança. Dizer não abre espaço, mas ainda não cria nada. A criança é um novo começo, um jogo que se inventa.",
      "você corta uma frase, troca outra e põe uma lembrança que só vocês têm. O material veio de fora, mas o jogo passou a ser seu. Em que momento a carta deixou de ser só uma resposta da ferramenta?",
    ],
    outro: "brincar com o material dos outros é leve para quem brinca. Quem escreveu antes pode sentir de outro jeito.",
    fonte: "Nietzsche, Assim Falou Zaratustra, parte 1, Das três metamorfoses",
  },
  {
    d: 311,
    lado: -1.8,
    y: 1.8,
    m: 5,
    som: 6,
    nome: "O frasco",
    titulo: "Opinião ou mágoa?",
    texto: [
      "Nietzsche chamava de ressentimento a mágoa de quem não consegue reagir e se vinga por dentro, chamando o outro de mau.",
      "quem critica a ajuda pode estar cuidando da verdade, ou ter mágoa por ter penado para aprender a escrever. Quem defende pode ter bons motivos, ou medo de ficar para trás. De onde vem a sua opinião?",
    ],
    outro: "uma crítica pode nascer da mágoa e ainda assim ter razão. A origem de um argumento não decide se ele é bom.",
    fonte: "Nietzsche, Genealogia da Moral, primeira dissertação, seção 10",
  },
  {
    d: 351,
    lado: 2.1,
    y: 1.9,
    m: 6,
    som: 5,
    nome: "A ampulheta",
    titulo: "E se fosse sempre assim?",
    texto: [
      "Nietzsche imagina um demônio que avisa: você vai viver esta mesma vida outra vez, por incontáveis vezes. A ideia pesa sobre cada escolha: você quer isto de novo?",
      "suponha viver esta carta de novo, sem fim: o pedido, os cortes, o envio. Se a ideia traz alívio, talvez você esteja em paz com a escolha. Se incomoda, o incômodo mostra o que você faria diferente.",
    ],
    outro: "ninguém quer repetir um dia difícil, mesmo tendo feito o que podia.",
    fonte: "Nietzsche, A Gaia Ciência, seção 341",
  },
  {
    d: 404,
    lado: -1.7,
    y: 2.5,
    m: "pena",
    som: 8,
    nome: "A pena",
    titulo: "Escrever com sangue",
    texto: [
      "Zaratustra, personagem de Nietzsche, só ama o que alguém escreveu com o próprio sangue. É uma imagem para o que custou alguma coisa a quem escreveu.",
      "a ferramenta escreve sobre perda sem ter perdido ninguém. Quem tem alguma coisa em jogo é você. O que esta carta pediu de você: lembrar, escolher, ter coragem de enviar?",
    ],
    outro: "sofrer para escrever não torna um texto mais sincero. Uma frase que saiu fácil também pode ser verdadeira.",
    fonte: "Nietzsche, Assim Falou Zaratustra, parte 1, Do ler e escrever",
  },
]

export const RESUMO: Ideia[] = [
  {
    titulo: "Toda regra tem história",
    texto: "“Escreva sem ajuda” também nasceu um dia. Saber o que a regra protege ajuda a decidir se ela vale aqui.",
  },
  {
    titulo: "Bata nas duas frases",
    texto: "“Fui eu” soa oco para quem mal leu. “É trapaça” soa oco para quem mudou quase tudo.",
  },
  {
    titulo: "Criar com o que recebeu",
    texto: "O camelo carrega, o leão recusa, a criança cria. A carta pode ficar mais sua a cada mudança.",
  },
  {
    titulo: "E dá para discordar",
    texto: "Mesmo que a carta fique sua, alguém escreveu antes. Reconhecer isso também é honesto.",
  },
]

export const VOZES: Citacao[] = [
  {
    em: -1,
    quem: "Nietzsche, 1883",
    obra: "Assim Falou Zaratustra, parte 1, Do ler e escrever",
    fala: "De tudo o que se escreve, só amo o que alguém escreveu com o próprio sangue.",
    link: "https://www.gutenberg.org/ebooks/1998",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Locke, 1689",
    obra: "Segundo Tratado sobre o Governo, parágrafo 27",
    fala: "[…] ao menos onde sobra o bastante, e tão bom quanto, em comum para os outros.",
    nota: "É a condição para o trabalho tornar uma coisa sua.",
    link: "https://www.gutenberg.org/ebooks/7370",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Nietzsche, 1887",
    obra: "Genealogia da Moral, prólogo, seção 6",
    fala: "Precisamos de uma crítica dos valores morais. O valor desses valores deve ser, pela primeira vez, posto em questão.",
    link: "https://www.gutenberg.org/ebooks/52319",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Nietzsche, 1883",
    obra: "Assim Falou Zaratustra, parte 1, Das três metamorfoses",
    fala: "Inocência é a criança, e esquecimento, um novo começo, um jogo, uma roda que gira por si mesma.",
    link: "https://www.gutenberg.org/ebooks/1998",
    onde: "Ler no Project Gutenberg, em inglês",
  },
  {
    em: 0,
    quem: "Nietzsche, 1882",
    obra: "A Gaia Ciência, seção 341",
    fala: "Você quer isto mais uma vez, e também por incontáveis vezes?",
    link: "https://www.gutenberg.org/ebooks/52881",
    onde: "Ler no Project Gutenberg, em inglês",
  },
]

export const TONS: Tom[] = [
  [56, ["#8b8794", "#cdc6c6", "#6a6474", "#efe8e0", "#a59ea6", "#4d4656", "#251f2c"]],
  [98, ["#a78890", "#dcc9c1", "#83606c", "#f6eadf", "#bfa3a2", "#5d4250", "#2a1a26"]],
  [122, ["#b98e86", "#e8d0ba", "#94645f", "#fbeedb", "#cda795", "#664246", "#2e1a22"]],
  [152, ["#d6916c", "#f3d0a2", "#ae5e4a", "#fff0cf", "#e4b080", "#84423c", "#3a1a22"]],
  [192, ["#bd5450", "#efa276", "#80283c", "#ffdfa8", "#d87c56", "#601f32", "#2c0d1e"]],
  [220, ["#c4604f", "#f3b382", "#8c3040", "#ffe4b2", "#de8a60", "#672536", "#2e0f20"]],
  [242, ["#dfa58e", "#f6dfc0", "#be7270", "#fff5df", "#ecc4a0", "#8a4c54", "#3d1e2d"]],
  [276, ["#7f9fc0", "#dfe4e6", "#56789e", "#fbf8ee", "#a9bfce", "#37547a", "#15273f"]],
  [318, ["#7488b8", "#e6d5d8", "#4f6096", "#fdf0e4", "#a6add0", "#37406f", "#161b3a"]],
  [344, ["#5c5190", "#c593a6", "#413269", "#f8d5ba", "#8d7dac", "#362961", "#160f2e"]],
  [382, ["#322d62", "#8d5f92", "#272050", "#f0bcaa", "#635293", "#251c49", "#0e0a22"]],
  [410, ["#473775", "#e98a7e", "#7f3a70", "#ffdfa8", "#a05e8a", "#3a2157", "#180d2c"]],
]
