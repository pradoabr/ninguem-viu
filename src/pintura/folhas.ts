import * as THREE from "three"
import { limita, mix, sorteio } from "../util/conta"

export function pintaFolhas() {
  const el = document.createElement("canvas")
  el.width = 2048
  el.height = 1536
  const c = el.getContext("2d")!
  const r = sorteio(4021)
  const cor = (v: number) => {
    const k = Math.round(limita(v) * 255)
    return `rgb(${k},${k},${k})`
  }

  const folha = (x: number, y: number, a: number, l: number, g: number, tom: number) => {
    c.fillStyle = cor(tom)
    const cx = Math.cos(a)
    const sy = Math.sin(a)
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(x + cx * l * 0.45 - sy * g, y + sy * l * 0.45 + cx * g, x + cx * l, y + sy * l)
    c.quadraticCurveTo(x + cx * l * 0.45 + sy * g, y + sy * l * 0.45 - cx * g, x, y)
    c.fill()
  }

  const tufo = (x: number, y: number, R: number, claro: number, tam: number) => {
    c.fillStyle = cor(0.16 + claro * 0.3)
    c.beginPath()
    for (let i = 0; i <= 26; i++) {
      const a = (i / 26) * Math.PI * 2
      const q = R * (0.8 + r() * 0.1)
      c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.82)
    }
    c.fill()
    const n = Math.round((R * 48) / tam)
    for (let i = 0; i < n; i++) {
      const k = i / n
      const a = r() * Math.PI * 2
      const q = R * Math.sqrt(r()) * mix(1.02, 0.78, k)
      const px = x + Math.cos(a) * q - R * 0.2 * k
      const py = y + Math.sin(a) * q * 0.82 - R * 0.24 * k
      folha(
        px,
        py,
        a + (r() - 0.5) * 1.5 + 0.35,
        tam * (0.7 + r() * 0.7),
        tam * (0.2 + r() * 0.12),
        0.14 + 0.62 * k * (0.75 + claro * 0.4) + (r() - 0.5) * 0.16,
      )
    }
  }

  for (let v = 0; v < 4; v++) {
    c.save()
    c.beginPath()
    c.rect(v * 512, 0, 512, 512)
    c.clip()
    const X = v * 512 + 256
    const l: number[][] = []
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + v
      l.push([X + Math.cos(a) * (100 + r() * 42), 262 + Math.sin(a) * (74 + r() * 30), 58 + r() * 28])
    }
    l.push([X, 262, 105])
    l.sort((p, q) => (p[1] === q[1] ? 0 : q[1] - p[1]))
    for (const [x, y, R] of l) {
      tufo(x, y, R, limita(1 - (y - 150) / 230), 19)
    }
    for (let i = 0; i < 46; i++) {
      const a = r() * 6.3
      const q = 0.92 + r() * 0.2
      folha(X + Math.cos(a) * 196 * q, 262 + Math.sin(a) * 160 * q, r() * 6.3, 13 + r() * 9, 4, 0.2 + r() * 0.5)
    }
    c.restore()
  }

  for (let v = 0; v < 2; v++) {
    c.save()
    c.beginPath()
    c.rect(v * 1024, 512, 1024, 1024)
    c.clip()
    const X = v * 1024 + 512
    const Y = 512
    const ramos = (n: number, tom: number, de: number) => {
      for (let i = 0; i < n; i++) {
        const u = ((i + r() * 0.9) / n) * 2 - 1
        const x0 = X + u * 372
        const y0 = Y + 200 + u * u * 120 + r() * 60
        const cai = (de + r() * 270) * (1 - 0.22 * Math.abs(u) * r())
        const abre = u * (26 + r() * 40)
        const fase = r() * 6
        const em = (k: number) => [x0 + abre * Math.sin(k * 1.5) + Math.sin(k * 3.6 + fase) * 9 * k, y0 + cai * k]
        const tm = tom + (r() - 0.5) * 0.16
        c.strokeStyle = cor(tm - 0.1)
        c.lineCap = "round"
        c.beginPath()
        c.moveTo(x0, y0)
        for (let k = 1; k <= 16; k++) {
          const [x, y] = em(k / 16)
          c.lineWidth = 3.4 * (1 - k / 18)
          c.lineTo(x, y)
        }
        c.stroke()
        const nf = Math.floor(cai / 19)
        for (let k = 1; k <= nf; k++) {
          const q = k / nf
          const [x, y] = em(q)
          const L = 42 * (1 - 0.45 * q) * (0.8 + r() * 0.4)
          folha(x, y, Math.PI / 2 + (k % 2 ? 1 : -1) * (0.12 + r() * 0.3), L * 1.25, 6, tm + q * 0.2 + (r() - 0.5) * 0.14)
        }
      }
    }
    ramos(30, 0.2, 430)
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI
      tufo(X + Math.cos(a) * 292, Y + 300 + Math.sin(a) * 150, 82 + r() * 26, 0.35 + 0.4 * r(), 34)
    }
    tufo(X, Y + 235, 165, 0.8, 34)
    ramos(24, 0.42, 330)
    for (let i = 0; i < 5; i++) {
      tufo(X + (i - 2) * 118, Y + 176 + Math.abs(i - 2) * 26, 66 + r() * 20, 0.95, 30)
    }
    ramos(11, 0.64, 210)
    c.restore()
  }

  const t = new THREE.CanvasTexture(el)
  t.anisotropy = 4
  return t
}
