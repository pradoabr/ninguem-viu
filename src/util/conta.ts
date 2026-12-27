export const limita = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const suave = (x: number) => {
  x = limita(x)
  return x * x * x * (x * (x * 6 - 15) + 10)
}
export const faixa = (x: number, a: number, b: number) => suave((x - a) / (b - a))

export function sorteio(s: number) {
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
