import { PORTAIS } from "../pensadores/portais"
import { borrao, graos, misto } from "./papel"
import MENINA from "./menina-de-costas.webp"
import { faixa, limita, sorteio } from "../util/conta"

export const GOLES = 15000

const PAPEL2 = "#e6e6df"

export const pintorEspera = (c: HTMLCanvasElement) => {
  const x = c.getContext("2d")!
  const dpr = Math.min(1.5, devicePixelRatio || 1, 1600 / c.clientWidth)
  const W = (c.width = Math.round(c.clientWidth * dpr))
  const H = (c.height = Math.round(c.clientHeight * dpr))
  const pe = H > W
  const camadas: HTMLCanvasElement[] = []
  const nova = () => {
    const o = document.createElement("canvas")
    o.width = W
    o.height = H
    return o
  }
  const ORDEM = [5, 0, 6, 3, 1, 4, 2, 7]
  const onda = (i: number, a: number) =>
    Math.sin(a * (3.1 + i * 0.37) + i * 2.3) * 0.55 + Math.sin(a * (7.3 - i * 0.3) + i * 4.1) * 0.27 + Math.sin(a * 17 + i) * 0.05
  const crista = (i: number, px: number) =>
    H * ((pe ? 0.6 : 0.58) + i * 0.043 + onda(i, (px / W) * (pe ? 0.62 : 1) + i * 0.31) * (i > 6 ? 0.014 : 0.05 - i * 0.002))

  const colina = (i: number) => {
    const o = nova()
    const y = o.getContext("2d")!
    const q = sorteio(101 + i * 37)
    const cor = PORTAIS[ORDEM[i]].cor
    const longe = 0.66 - i * 0.075
    const base = misto(cor[0], PAPEL2, longe)
    const linha = () => {
      y.beginPath()
      y.moveTo(-9, H + 9)
      const n = Math.round(W / (H * 0.02))
      for (let k = -1; k <= n + 1; k++) {
        const a = (k / n) * W
        y.lineTo(a, crista(i, a) + (q() - 0.5) * H * 0.0022)
      }
      y.lineTo(W + 9, H + 9)
      y.closePath()
    }
    linha()
    y.fillStyle = base
    y.fill()
    y.globalCompositeOperation = "source-atop"
    for (let k = 0; k < 26; k++) {
      const a = q() * W
      y.globalAlpha = 0.09
      y.fillStyle = k % 3 ? misto(cor[1], cor[0], 0.35 + longe * 0.5) : PAPEL2
      borrao(y, a, crista(i, a) + q() * H * 0.16, H * (0.03 + q() * 0.09), q, 0.6)
    }
    const n = y.createLinearGradient(0, H * (0.6 + i * 0.05), 0, H * (0.6 + i * 0.05) + H * 0.3)
    n.addColorStop(0, "rgba(230,230,223,0)")
    n.addColorStop(1, "rgba(230,230,223,.8)")
    y.globalAlpha = 1
    y.fillStyle = n
    y.fillRect(0, 0, W, H)
    linha()
    y.strokeStyle = misto(cor[1], PAPEL2, longe * 0.55)
    y.lineJoin = "round"
    for (const [w, a] of [
      [H * 0.03, 0.08],
      [H * 0.013, 0.12],
      [H * 0.0035, 0.5],
    ]) {
      y.lineWidth = w
      y.globalAlpha = a
      y.stroke()
    }
    y.globalAlpha = 0.8
    y.fillStyle = y.createPattern(graos(), "repeat")!
    y.fillRect(0, 0, W, H)
    return o
  }

  const ceu = () => {
    const o = nova()
    const y = o.getContext("2d")!
    const q = sorteio(9)
    for (let k = 0; k < (pe ? 34 : 60); k++) {
      const u = q()
      y.globalAlpha = 0.038
      y.fillStyle = ["#7fa4bb", "#9fb7c4", "#e9c9a4", "#b8a9c4"][k % 4]
      borrao(y, W * q(), H * (0.05 + (k % 4 === 2 ? 0.42 + 0.14 * u : 0.5 * u)), H * (0.12 + q() * 0.2), q, 0.7)
    }
    y.globalAlpha = 1
    y.fillStyle = "#fbf8ee"
    borrao(y, W * (pe ? 0.7 : 0.84), H * (pe ? 0.56 : 0.53), H * (pe ? 0.05 : 0.085), q, 0.025)
    y.globalAlpha = 0.6
    y.fillStyle = y.createPattern(graos(), "repeat")!
    y.fillRect(0, 0, W, H)
    return o
  }

  const ela = new Image()
  ela.src = MENINA

  const menina = (a: number) => {
    if (!a || !ela.naturalWidth) {
      return
    }
    const h = H * (pe ? 0.075 : 0.105)
    const px = W * (pe ? 0.3 : 0.31)
    x.globalAlpha = a
    x.drawImage(ela, px, crista(5, px + h * 0.2) - h * 0.94, (h * ela.naturalWidth) / ela.naturalHeight, h)
    x.globalAlpha = 1
  }

  let sky: HTMLCanvasElement | null = null

  return (k: number) => {
    x.globalAlpha = 1
    x.fillStyle = PAPEL2
    x.fillRect(0, 0, W, H)
    sky ??= ceu()
    x.globalAlpha = faixa(k, 0, 0.16)
    x.drawImage(sky, 0, 0)
    x.globalAlpha = 1
    for (let i = 0; i < 8; i++) {
      const u = limita((k - 0.05 - i * 0.1) / 0.24)
      if (u <= 0) {
        break
      }
      const o = (camadas[i] ??= colina(i))
      const dir = i % 2 ? -1 : 1

      for (const [a, f] of u >= 1
        ? [[1, 9]]
        : [
            [0.3, 0.12],
            [0.5, 0.06],
            [1, 0],
          ]) {
        x.save()
        x.beginPath()
        const fr = (u * 1.3 - 0.12 + f) * W
        const y0 = H * 0.45
        x.moveTo(dir > 0 ? -9 : W + 9, y0)
        for (let j = 0; j <= 26; j++) {
          const v = j / 26
          const e =
            fr + W * (0.05 * Math.sin(v * 9 + i * 2) + 0.022 * Math.sin(v * 23 + i * 5 + f * 30) + 0.05 * Math.sin(v * 3.1))
          x.lineTo(dir > 0 ? e : W - e, y0 + (H - y0 + 9) * v)
        }
        x.lineTo(dir > 0 ? -9 : W + 9, H + 9)
        x.closePath()
        x.clip()
        x.globalAlpha = a
        x.drawImage(o, 0, 0)
        x.restore()
      }
      if (i === 5) {
        menina(faixa(k, 0.72, 0.86))
      }
    }
  }
}
