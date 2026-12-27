export const CONTO = [
  { t: "Uma amiga sua perdeu o pai.", de: 1.4, ate: 5.2 },
  { t: "Você quer consolar, começa a escrever e apaga. Nenhuma palavra parece boa o bastante.", de: 6.2, ate: 14.2 },
  { t: "Dá para copiar uma frase pronta.", de: 15, ate: 19 },
  { t: "Dá para contar tudo a uma inteligência artificial e pedir que ela escreva.", de: 19.8, ate: 26.8 },
  { t: "Ou insistir nas suas próprias palavras, mesmo tortas.", de: 27.8, ate: 33.6 },
  { t: "Ninguém vai saber como a carta foi feita. Só você.", de: 34.4, ate: 39.6 },
  { t: "Será que isso importa?", de: 40.4, ate: 43.8 },
  { t: "Oito pensadores ajudam a olhar para essa pergunta. Nenhum traz a resposta pronta.", de: 44.8, ate: 52 },
]

export const DESCE = [31, 39.4]
export type Prologo = { capa: boolean; S: number; T: number; salta: number; pula: number }
const RELOGIO = [
  [0, 0],
  [6, 7.6],
  [14.6, 14.4],
  [19.6, 15.8],
  [26.8, 21.4],
  [34, 22.3],
  [40, 25.6],
  [44.6, 28.2],
  [49.8, 31.4],
  [57.8, 39.4],
]

export const relogio = (x: number, de = 0, para = 1) => {
  let i = 1
  while (i < RELOGIO.length - 1 && RELOGIO[i][de] < x) {
    i++
  }
  const a = RELOGIO[i - 1]
  const b = RELOGIO[i]
  return a[para] + ((x - a[de]) / (b[de] - a[de])) * (b[para] - a[para])
}
