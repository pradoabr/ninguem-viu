import { sorteio } from "../util/conta"

export type Tela2 = CanvasRenderingContext2D

export const misto = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const x = p(a)
  const y = p(b)
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(",")})`
}

export const borrao = (x: Tela2, cx: number, cy: number, r: number, q: () => number, tremor = 0.34) => {
  x.beginPath()
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    const k = r * (1 - tremor / 2 + q() * tremor)
    x.lineTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k)
  }
  x.closePath()
  x.fill()
}

let graoTinta: HTMLCanvasElement | null = null

export const graos = () => {
  if (graoTinta) {
    return graoTinta
  }
  const c = document.createElement("canvas")
  const n = 220
  const q = sorteio(77)
  c.width = c.height = n
  const x = c.getContext("2d")!
  const im = x.createImageData(n, n)
  for (let i = 0; i < n * n; i++) {
    const v = q()
    im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v > 0.5 ? 255 : 20
    im.data[i * 4 + 3] = Math.abs(v - 0.5) * 52
  }
  x.putImageData(im, 0, 0)
  return (graoTinta = c)
}
