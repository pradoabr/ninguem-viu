export const GARFO_D = { de: 354.5, para: 360, trava: 365.5 }
export const GARFO_P = { de: 302.5, para: 307, trava: 312 }
export const GARFO_C = { de: 331, para: 336, trava: 341 }
type Garfo = { pergunta: string; nomes: string[]; bom: string[]; aberto: string[] }

export const GARFOS: Record<string, Garfo> = {
  kant: {
    pergunta: "Quanto da história você conta?",
    nomes: ["Conto tudo", "Tiro os nomes"],
    bom: ["A carta fala do pai dela, com a vida que ele teve.", "A história fica mais protegida, e a ajuda ainda vem."],
    aberto: [
      "Sua amiga imaginava que a conversa de vocês chegaria até aqui?",
      "Se a carta servir para qualquer perda, onde está o pai dela?",
    ],
  },
  platao: {
    pergunta: "Sua amiga agradeceu. Você conta que teve ajuda?",
    nomes: ["Conto", "Guardo para mim"],
    bom: ["Ela sabe como a carta nasceu e decide o que sentir.", "O consolo continua inteiro."],
    aberto: [
      "A verdade veio para cuidar dela ou para aliviar você?",
      "Se ela descobrir daqui a um ano, o que acontece com a carta?",
    ],
  },
  nietzsche: {
    pergunta: "A carta mudou muito desde a primeira versão. De quem ela é?",
    nomes: ["É minha", "É de muita gente"],
    bom: ["Escolher, cortar e mudar foi trabalho seu.", "Você reconhece quem escreveu antes de você."],
    aberto: ["E o que a ferramenta aprendeu foi trabalho de quem?", "Se é de todos, quem responde pelo que a carta diz?"],
  },
  sartre: {
    pergunta: "Chega a notícia de outra perda. E agora?",
    nomes: ["Peço ajuda outra vez", "Escrevo do meu jeito"],
    bom: ["Você quer cuidar bem e já sabe que funciona.", "A voz é sua, com tropeço e tudo."],
    aberto: ["Quem lê essas cartas está conhecendo você?", "E se faltar justamente a palavra de que a pessoa precisava?"],
  },
  montaigne: {
    pergunta: "A frase mais bonita não parece sua. E agora?",
    nomes: ["Deixo como está", "Digo do meu jeito"],
    bom: ["A palavra certa chega a quem precisa dela.", "Sua amiga reconhece a sua voz."],
    aberto: [
      "Se sua amiga perguntar o que você quis dizer, você saberia responder?",
      "E se o seu jeito esconder o que ela precisava ouvir?",
    ],
  },
  schopenhauer: {
    pergunta: "A carta está pronta. Como ela chega?",
    nomes: ["Envio agora", "Levo em mãos"],
    bom: ["As palavras chegam logo, e dá para reler quando a saudade apertar.", "Presença também consola, até sem assunto."],
    aberto: ["Sua amiga vai ler sem ninguém por perto?", "E se ela ainda não quiser receber ninguém?"],
  },
  confucio: {
    pergunta: "Daqui a um ano, você escreve de novo?",
    nomes: ["Escrevo", "Dou espaço"],
    bom: ["Sua amiga descobre que você não esqueceu.", "Sua amiga segue no tempo dela, sem precisar responder a ninguém."],
    aberto: ["E se a carta mexer numa dor que já estava quieta?", "E se ela achar que todo mundo esqueceu?"],
  },
  maquiavel: {
    pergunta: "A carta consolou. E agora?",
    nomes: ["Deu certo, basta", "Quero rever como fiz"],
    bom: ["Sua amiga sofreu um pouco menos hoje.", "Você entende como chegou até aqui."],
    aberto: ["E se a mesma carta não tivesse ajudado?", "E se procurar defeito estragar o bem que a carta fez?"],
  },
}

GARFOS.pensadores = {
  pergunta: "Quer conhecer os pensadores?",
  nomes: ["Conhecer os pensadores", "Seguir a estrada"],
  bom: ["", ""],
  aberto: ["", ""],
}
GARFOS.creditos = {
  pergunta: "Quer conhecer a Bruna?",
  nomes: ["Seguir a estrada", "Dar uma volta com ela"],
  bom: ["", ""],
  aberto: ["", ""],
}

export const ORDEM = [
  { id: "kant", leva: "O que estou contando é meu para contar?" },
  { id: "nietzsche", leva: "De onde vieram estas palavras, e o que fiz com elas?" },
  { id: "montaigne", leva: "Eu diria isso em voz alta?" },
  { id: "confucio", leva: "Em que parte desta carta eu estou?" },
  { id: "schopenhauer", leva: "Isto é por mim ou pela outra pessoa?" },
  { id: "maquiavel", leva: "Se não tivesse dado certo, ainda teria valido?" },
  { id: "platao", leva: "O que o outro está vendo, e o que não está?" },
  { id: "sartre", leva: "O que eu quero continuar fazendo por conta própria?" },
]
