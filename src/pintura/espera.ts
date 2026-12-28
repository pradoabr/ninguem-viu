import { PORTAIS } from "../pensadores/portais"
import { faixa, limita, mix, sorteio, suave } from "../util/conta"
import { graos, misto, type Tela2 } from "./papel"

export const GOLES = 15000
export const ETAPAS = 9
export const PINTADA = 2
export const FOLGA = { lado: 0.24, cima: 0.24, baixo: 0.22, alto: 0.7 }

const PAPEL2 = "#dfe1dc"
const LAPIS = "#4a5563"
const QUEDA = 430
const PINGA = 950

type Ponto = readonly [number, number]

const BORDA: Ponto[] = [
  [0.02, 0.5],
  [0.085, 0.24],
  [0.27, 0.06],
  [0.53, 0.01],
  [0.79, 0.09],
  [0.96, 0.32],
  [0.975, 0.58],
  [0.87, 0.745],
  [0.73, 0.75],
  [0.635, 0.815],
  [0.565, 0.94],
  [0.4, 0.99],
  [0.19, 0.92],
  [0.06, 0.74],
]
const COVAS: Ponto[] = [
  [0.262, 0.775],
  [0.142, 0.575],
  [0.165, 0.345],
  [0.297, 0.192],
  [0.465, 0.132],
  [0.635, 0.142],
  [0.787, 0.232],
  [0.875, 0.405],
]
const DEDO = [0.752, 0.572, -0.35] as const
const POCA: Ponto = [0.468, 0.54]
const PONTA: Ponto = [0.7, 1.03]
const CABO: Ponto = [1.2, 0.5]

const mancha = (y: Tela2, a: number, b: number, r: number, f: number, torto: number) => {
  y.beginPath()
  for (let i = 0; i <= 56; i++) {
    const g = (i / 56) * Math.PI * 2
    const k = r * (1 + torto * (0.5 * Math.sin(g * 2 + f) + 0.32 * Math.sin(g * 3 + f * 2.3) + 0.18 * Math.sin(g * 7 + f * 4)))
    y.lineTo(a + Math.cos(g) * k, b + Math.sin(g) * k)
  }
  y.closePath()
}

export const pintaMesa = (c: HTMLCanvasElement) => {
  const W = (c.width = c.clientWidth)
  const H = (c.height = c.clientHeight)
  const y = c.getContext("2d")!
  const q = sorteio(23)
  y.fillStyle = PAPEL2
  y.fillRect(0, 0, W, H)
  for (let k = 0; k < 44; k++) {
    y.globalAlpha = 0.05
    y.fillStyle = ["#9db4c2", "#b7c4c9", "#e6d6bd", "#bdb4c6"][k % 4]
    mancha(y, W * q(), H * q(), H * (0.12 + q() * 0.2), q() * 9, 0.4)
    y.fill()
  }
  y.globalAlpha = 0.4
  y.fillStyle = y.createPattern(graos(), "repeat")!
  y.fillRect(0, 0, W, H)
}

export const pintorEspera = (c: HTMLCanvasElement) => {
  const x = c.getContext("2d")!
  const dpr = Math.min(3, Math.max(2, devicePixelRatio || 1))
  const W = (c.width = Math.round(c.clientWidth * dpr))
  const H = (c.height = Math.round(c.clientHeight * dpr))
  const L = W / (1 + 2 * FOLGA.lado)
  const A = L * FOLGA.alto
  const X0 = L * FOLGA.lado
  const Y0 = A * FOLGA.cima
  const R = L * 0.057
  const px = (p: readonly number[]): [number, number] => [X0 + p[0] * L, Y0 + p[1] * A]

  const nova = (w = W, h = H) => {
    const o = document.createElement("canvas")
    o.width = Math.ceil(w)
    o.height = Math.ceil(h)
    return o
  }

  const contorno = (y: Tela2, q?: () => number) => {
    const n = BORDA.length
    const p = (i: number) => px(BORDA[(i + n) % n])
    const t = () => (q ? (q() - 0.5) * R * 0.22 : 0)
    y.beginPath()
    y.moveTo(...p(0))
    for (let i = 0; i < n; i++) {
      const [a, b, d, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)]
      y.bezierCurveTo(
        b[0] + (d[0] - a[0]) / 6 + t(),
        b[1] + (d[1] - a[1]) / 6 + t(),
        d[0] - (e[0] - b[0]) / 6 + t(),
        d[1] - (e[1] - b[1]) / 6 + t(),
        d[0],
        d[1],
      )
    }
    y.closePath()
  }
  const furo = (y: Tela2, k = 1) => {
    const [a, b] = px(DEDO)
    y.ellipse(a, b, R * 0.92 * k, R * 0.68 * k, DEDO[2], 0, Math.PI * 2)
  }
  const lapis = (y: Tela2, fino: number, a: number) => {
    y.globalAlpha = a
    y.lineWidth = dpr * fino
    y.lineCap = "round"
    y.strokeStyle = LAPIS
    y.stroke()
  }

  const pincel = (y: Tela2) => {
    const [a, b] = px(PONTA)
    const [d, e] = px(CABO)
    const t = Math.hypot(d - a, e - b)
    const corpo = (de: number, ate: number, g0: number, g1: number) => {
      y.beginPath()
      y.moveTo(de * t, -g0 * R)
      y.quadraticCurveTo(((de + ate) / 2) * t, -Math.max(g0, g1) * R * 1.12, ate * t, -g1 * R)
      y.lineTo(ate * t, g1 * R)
      y.quadraticCurveTo(((de + ate) / 2) * t, Math.max(g0, g1) * R * 1.12, de * t, g0 * R)
      y.closePath()
    }
    y.save()
    y.translate(a, b)
    y.rotate(Math.atan2(e - b, d - a))
    y.save()
    y.translate(R * 0.02, R * 0.26)
    y.globalAlpha = 0.13
    y.fillStyle = "#4b6076"
    corpo(0.05, 1, 0.13, 0.05)
    y.fill()
    y.restore()
    y.globalAlpha = 0.85
    y.fillStyle = "#b98a62"
    corpo(0.32, 1, 0.15, 0.05)
    y.fill()
    y.globalAlpha = 0.4
    y.fillStyle = "#7d5238"
    corpo(0.72, 1, 0.1, 0.05)
    y.fill()
    corpo(0.32, 1, 0.15, 0.05)
    lapis(y, 0.6, 0.5)
    y.globalAlpha = 0.95
    y.fillStyle = "#c9d0d3"
    corpo(0.17, 0.33, 0.14, 0.15)
    y.fill()
    lapis(y, 0.6, 0.5)
    y.restore()
  }
  const pelo = (y: Tela2, cor: string) => {
    const [a, b] = px(PONTA)
    const [d, e] = px(CABO)
    const t = Math.hypot(d - a, e - b)
    y.save()
    y.translate(a, b)
    y.rotate(Math.atan2(e - b, d - a))
    const forma = () => {
      y.beginPath()
      y.moveTo(0, 0)
      y.quadraticCurveTo(t * 0.09, -R * 0.27, t * 0.175, -R * 0.14)
      y.lineTo(t * 0.175, R * 0.14)
      y.quadraticCurveTo(t * 0.09, R * 0.27, 0, 0)
    }
    const g = y.createLinearGradient(0, 0, t * 0.175, 0)
    g.addColorStop(0, cor)
    g.addColorStop(0.5, cor)
    g.addColorStop(1, "#a8927c")
    forma()
    y.globalAlpha = 0.9
    y.fillStyle = g
    y.fill()
    lapis(y, 0.6, 0.45)
    y.restore()
  }

  const louca = () => {
    const o = nova()
    const y = o.getContext("2d")!
    const q = sorteio(23)
    for (const [d, a] of [
      [0.62, 0.05],
      [0.42, 0.07],
      [0.22, 0.09],
    ]) {
      y.save()
      y.translate(R * d * 0.6, R * d)
      contorno(y, q)
      furo(y)
      y.globalAlpha = a
      y.fillStyle = "#4f6a82"
      y.fill("evenodd")
      y.restore()
    }
    const l = nova()
    const w = l.getContext("2d")!
    contorno(w, q)
    furo(w)
    w.fillStyle = "#faf7ef"
    w.fill("evenodd")
    w.globalCompositeOperation = "source-atop"
    for (let k = 0; k < 26; k++) {
      w.globalAlpha = 0.06
      w.fillStyle = ["#b4c5d1", "#ead9bd", "#d3dadd", "#ffffff"][k % 4]
      mancha(w, X0 + L * q(), Y0 + A * q(), R * (0.7 + q() * 1.6), q() * 9, 0.4)
      w.fill()
    }
    for (const [g, a] of [
      [0.8, 0.06],
      [0.4, 0.09],
      [0.14, 0.16],
    ]) {
      contorno(w, q)
      w.globalAlpha = a
      w.lineWidth = R * g
      w.strokeStyle = "#7f97a9"
      w.stroke()
    }
    COVAS.forEach((p, n) => {
      const [a, b] = px(p)
      for (const [r, t] of [
        [1.04, 0.1],
        [0.86, 0.07],
      ]) {
        w.globalAlpha = t
        w.fillStyle = "#7f97a9"
        mancha(w, a, b, R * r, n * 2.1, 0.07)
        w.fill()
      }
    })
    w.globalCompositeOperation = "source-over"
    contorno(w, q)
    lapis(w, 0.6, 0.42)
    contorno(w, q)
    lapis(w, 0.5, 0.18)
    w.beginPath()
    furo(w)
    lapis(w, 0.7, 0.5)
    COVAS.forEach((p, n) => {
      const [a, b] = px(p)
      w.beginPath()
      w.ellipse(a, b, R * 1.05, R, n, n * 1.3, n * 1.3 + Math.PI * 1.86)
      lapis(w, 0.55, 0.34)
    })
    y.globalAlpha = 1
    y.drawImage(l, 0, 0)
    pincel(y)
    return o
  }

  const D = R * 2.8
  const tinta = (n: number) => {
    const o = nova(D, D)
    const y = o.getContext("2d")!
    const q = sorteio(300 + n * 17)
    const [claro, fundo] = PORTAIS[n].cor
    const m = D / 2
    const f = n * 2.7 + 1
    for (const [r, a] of [
      [1.1, 0.24],
      [1, 0.5],
      [0.94, 0.45],
    ]) {
      mancha(y, m, m, R * r, f + r * 2, 0.13)
      y.globalAlpha = a
      y.fillStyle = claro
      y.fill()
    }
    y.globalCompositeOperation = "source-atop"
    for (let k = 0; k < 12; k++) {
      y.globalAlpha = k % 3 ? 0.12 : 0.07
      y.fillStyle = k % 3 ? misto(claro, fundo, 0.2 + q() * 0.4) : "#ffffff"
      mancha(y, m + (q() - 0.35) * R * 1.3, m + (q() - 0.35) * R * 1.3, R * (0.25 + q() * 0.4), q() * 9, 0.4)
      y.fill()
    }
    y.fillStyle = "#ffffff"
    for (const r of [0.5, 0.38, 0.24]) {
      y.globalAlpha = 0.12
      mancha(y, m - R * 0.3, m - R * 0.32, R * r, f, 0.4)
      y.fill()
    }
    for (const [d, a] of [
      [0.3, 0.12],
      [0.1, 0.4],
    ]) {
      mancha(y, m, m, R, f + 2, 0.13)
      y.globalAlpha = a
      y.lineWidth = R * d
      y.strokeStyle = misto(claro, fundo, 0.65)
      y.stroke()
    }
    return o
  }

  const LM = R * 5.6
  const mistura = () => {
    const o = nova(LM, LM * 0.7)
    const y = o.getContext("2d")!
    const q = sorteio(61)
    const [a, b] = [LM / 2, LM * 0.35]
    for (let k = 0; k < 24; k++) {
      const g = (k / 24) * Math.PI * 2
      const d = 0.35 + q() * 0.65
      y.globalAlpha = 0.13
      y.fillStyle = k % 4 ? "#86b0cd" : misto(PORTAIS[(k >> 2) + 2].cor[0], "#86b0cd", 0.25)
      mancha(y, a + Math.cos(g) * d * LM * 0.24, b + Math.sin(g) * d * LM * 0.12, R * (0.55 + q() * 0.5), q() * 9, 0.4)
      y.fill()
    }
    return o
  }

  const gota = (n: number, u: number) => {
    const [a, b] = px(COVAS[n])
    const cai = u * u
    const y = b - (1 - cai) * R * 2.6
    const r = R * 0.17
    const alto = r * (1.7 + cai * 1.3)
    x.globalAlpha = 0.85 * faixa(u, 0, 0.25)
    x.fillStyle = misto(PORTAIS[n].cor[0], PORTAIS[n].cor[1], 0.15)
    x.beginPath()
    x.moveTo(a, y - alto)
    x.bezierCurveTo(a + r * 0.3, y - alto * 0.45, a + r, y - r * 0.3, a + r, y + r * 0.2)
    x.arc(a, y + r * 0.2, r, 0, Math.PI)
    x.bezierCurveTo(a - r, y - r * 0.3, a - r * 0.3, y - alto * 0.45, a, y - alto)
    x.fill()
  }

  let base: HTMLCanvasElement | null = null
  let mix2: HTMLCanvasElement | null = null
  let molhada = "#a8927c"
  const potes: HTMLCanvasElement[] = []
  const comeco: number[] = []
  const cheia: number[] = []
  const pronta: boolean[] = []

  const enche = (y: Tela2, n: number, u: number) => {
    const [a, b] = px(COVAS[n])
    const o = (potes[n] ??= tinta(n))
    if (u >= 1) {
      y.globalAlpha = 1
      y.drawImage(o, a - D / 2, b - D / 2)
      return
    }
    for (const [d, t] of [
      [1.2, 0.3],
      [1.08, 0.45],
      [0.96, 0.8],
    ]) {
      y.save()
      mancha(y, a, b, R * mix(0.14, 1.3, u) * d, n * 1.7 + d * 3, 0.36 * (1 - u * 0.6))
      y.clip()
      y.globalAlpha = t
      y.drawImage(o, a - D / 2, b - D / 2)
      y.restore()
    }
  }

  return (k: number, agora: number, parada = false) => {
    const e = k * ETAPAS
    base ??= louca()
    for (let n = 0; n < 8; n++) {
      if (pronta[n] || !(parada ? e >= n + 1 : (cheia[n] ?? 0) >= 1)) {
        continue
      }
      enche(base.getContext("2d")!, n, 1)
      molhada = PORTAIS[n].cor[0]
      pronta[n] = true
    }
    x.globalAlpha = 1
    x.clearRect(0, 0, W, H)
    x.drawImage(base, 0, 0)
    if (!parada) {
      for (let n = 0; n < 8; n++) {
        if (pronta[n] || e <= n) {
          continue
        }
        comeco[n] ??= agora
        const t = agora - comeco[n]
        const alvo = limita((t - QUEDA) / 420) * suave(limita((e - n) / 1.02))
        cheia[n] = t < QUEDA ? 0 : Math.max(cheia[n] ?? 0, 0.1, alvo)
        if (cheia[n] > 0.99) {
          cheia[n] = 1
        }
        if (cheia[n]) {
          enche(x, n, cheia[n])
          molhada = PORTAIS[n].cor[0]
        }
        if (t % PINGA < QUEDA && cheia[n] < 1) {
          gota(n, (t % PINGA) / QUEDA)
        }
      }
    }
    pelo(x, molhada)
    const u = faixa(e, 8, ETAPAS)
    if (u > 0) {
      mix2 ??= mistura()
      const [a, b] = px(POCA)
      for (const [d, t] of [
        [1.12, 0.35],
        [1, 0.75],
      ]) {
        x.save()
        x.translate(a, b)
        x.scale(1, 0.6)
        mancha(x, 0, 0, LM * 0.56 * u * d, 2 + d * 4, 0.3 * (1 - u * 0.6))
        x.restore()
        x.save()
        x.clip()
        x.globalAlpha = t
        x.drawImage(mix2, a - LM / 2, b - LM * 0.35)
        x.restore()
      }
    }
    x.globalAlpha = 1
    return u >= 1 && [0, 1, 2, 3, 4, 5, 6, 7].every((n) => pronta[n])
  }
}
