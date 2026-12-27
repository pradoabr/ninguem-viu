import { borrao, graos } from "./papel"
import { sorteio } from "../util/conta"

export const pintaMarca = (c: HTMLCanvasElement, corpo: number, dpr: number) => {
  const x = c.getContext("2d")!
  const s = corpo * dpr
  const fonte = `300 ${s}px 'Josefin Sans','Jost',sans-serif`
  const letras = [..."Ninguém vıu"]
  const folga = s * 0.16
  x.font = fonte
  const larg = letras.map((l) => x.measureText(l).width - s * 0.032)
  const total = larg.reduce((a, b) => a + b, 0)
  c.width = Math.ceil(total + folga * 2)
  c.height = Math.ceil(s * 1.32)
  c.style.width = c.width / dpr + "px"
  c.style.height = c.height / dpr + "px"
  const base = s * 0.93
  const xs: number[] = []
  let px = folga
  for (const w of larg) {
    xs.push(px)
    px += w
  }
  x.font = fonte
  x.textBaseline = "alphabetic"
  const escreve = (f: (l: string, a: number) => void) => letras.forEach((l, i) => f(l, xs[i]))
  const q = sorteio(31)
  x.fillStyle = "#2c5a82"
  escreve((l, a) => x.fillText(l, a, base))
  x.globalCompositeOperation = "source-atop"
  for (let k = 0; k < 46; k++) {
    x.globalAlpha = 0.2
    x.fillStyle = ["#6fa3c4", "#173a5c", "#5c5a92", "#8fb9cf", "#1d4468"][k % 5]
    borrao(x, folga + q() * total, s * (0.15 + q() * 0.95), s * (0.08 + q() * 0.2), q)
  }
  x.globalAlpha = 0.5
  x.strokeStyle = "#12304d"
  x.lineWidth = s * 0.012
  escreve((l, a) => x.strokeText(l, a, base))
  x.globalAlpha = 0.7
  x.fillStyle = x.createPattern(graos(), "repeat")!
  x.fillRect(0, 0, c.width, c.height)
  x.globalAlpha = 1
  x.globalCompositeOperation = "destination-in"
  if (!Number.isFinite(folga + total)) {
    return
  }
  const g = x.createLinearGradient(folga, 0, folga + total, 0)
  g.addColorStop(0, "rgba(0,0,0,1)")
  g.addColorStop(0.66, "rgba(0,0,0,.96)")
  g.addColorStop(1, "rgba(0,0,0,.56)")
  x.fillStyle = g
  x.fillRect(0, 0, c.width, c.height)
  x.globalCompositeOperation = "destination-over"
  for (let k = 0; k < 7; k++) {
    x.globalAlpha = 0.035
    x.fillStyle = "#5f93b8"
    borrao(x, folga + total * (0.8 + 0.18 * q()), base - s * (0.1 + 0.2 * q()), s * (0.16 + 0.16 * q()), q, 0.5)
  }
  x.globalCompositeOperation = "source-over"

  const i = letras.indexOf("ı")
  const m = x.measureText("ı")
  const gx = xs[i] + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2
  const topo = x.measureText("i").actualBoundingBoxAscent
  const r = s * 0.05
  const gy = base - topo + r * 0.4
  for (let k = 0; k < 9; k++) {
    x.globalAlpha = 0.1
    x.fillStyle = "#d9584f"
    borrao(x, gx + (q() - 0.5) * r * 0.7, gy + (q() - 0.5) * r * 0.7, r * (1.1 + q() * 0.75), q, 0.55)
  }
  x.globalAlpha = 0.9
  x.fillStyle = "#c8403c"
  borrao(x, gx, gy, r, q, 0.16)
  x.globalAlpha = 0.55
  x.strokeStyle = "#86202a"
  x.lineWidth = r * 0.16
  x.stroke()
  x.globalAlpha = 0.4
  x.fillStyle = "#f3a58f"
  borrao(x, gx - r * 0.28, gy - r * 0.3, r * 0.3, q, 0.3)
  x.globalAlpha = 0.6
  x.fillStyle = "#c8403c"
  for (const [a, b, e] of [
    [2.1, -0.9, 0.2],
    [2.7, 0.3, 0.12],
    [-1.9, 0.5, 0.13],
  ]) {
    borrao(x, gx + a * r, gy + b * r, r * e, q, 0.2)
  }
  x.globalAlpha = 1
}
