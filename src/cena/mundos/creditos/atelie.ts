import * as THREE from "three"
import type { Ferramentas } from "../../base/ferramentas"
import type { Placas } from "../../base/placas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Volta } from "./volta"
import { sorteio } from "../../../util/conta"

export function montaAtelie(cenario: Base & Placas & Plantio & Ferramentas & Volta) {
  const { placa, matriz, guardaGeo, caixaGeo, fv, Ma, g, Pa } = cenario

  const quadro2 = (pinta2: (x: CanvasRenderingContext2D) => void, w: number, h: number) => {
    const c = document.createElement("canvas")
    c.width = Math.round((512 * w) / h)
    c.height = 512
    const x = c.getContext("2d")!
    x.fillStyle = "#f8f1e0"
    x.fillRect(0, 0, c.width, 512)
    pinta2(x)
    return placa(new THREE.CanvasTexture(c), h)
  }

  const mancha = (x: CanvasRenderingContext2D, cor: string, a: number, b: number, r0: number, s0: number) => {
    const q = sorteio(s0)
    for (let k = 0; k < 9; k++) {
      x.globalAlpha = 0.16
      x.fillStyle = cor
      x.beginPath()
      for (let i = 0; i <= 22; i++) {
        const u = (i / 22) * Math.PI * 2
        const e = r0 * (0.72 + 0.3 * Math.sin(u * 3 + s0 + k * 0.4) * 0.4 + q() * 0.16)
        x.lineTo(a + Math.cos(u) * e, b + Math.sin(u) * e)
      }
      x.fill()
    }
    x.globalAlpha = 1
  }

  const toca = (x: CanvasRenderingContext2D) => {
    mancha(x, "#8db6cf", 200, 110, 210, 3)
    mancha(x, "#f0c98a", 430, 130, 80, 5)
    x.fillStyle = "#7f9f5c"
    x.beginPath()
    x.moveTo(0, 400)
    x.bezierCurveTo(120, 170, 430, 150, 620, 390)
    x.lineTo(620, 512)
    x.lineTo(0, 512)
    x.fill()
    mancha(x, "#4f7a48", 150, 440, 150, 8)
    mancha(x, "#a9bf6a", 420, 430, 140, 9)
    x.fillStyle = "#8a5a3a"
    x.beginPath()
    x.arc(310, 370, 78, 0, 7)
    x.fill()
    x.fillStyle = "#3f7a5c"
    x.beginPath()
    x.arc(310, 370, 62, 0, 7)
    x.fill()
    x.fillStyle = "#e8b75a"
    x.beginPath()
    x.arc(310, 370, 9, 0, 7)
    x.fill()
    x.fillStyle = "#f6df9a"
    for (const a of [180, 440]) {
      x.beginPath()
      x.arc(a, 372, 24, 0, 7)
      x.fill()
    }
    x.fillStyle = "#e9d3a8"
    x.beginPath()
    x.moveTo(270, 446)
    x.lineTo(350, 446)
    x.lineTo(410, 512)
    x.lineTo(230, 512)
    x.fill()
  }

  const flores = (cor: string, s0: number) => (x: CanvasRenderingContext2D) => {
    const w = x.canvas.width
    mancha(x, cor, w * 0.5, 180, 120, s0)
    mancha(x, "#e9b36a", w * 0.5, 190, 34, s0 + 2)
    x.strokeStyle = "#5b7f5a"
    x.lineWidth = 9
    x.lineCap = "round"
    x.beginPath()
    x.moveTo(w * 0.5, 280)
    x.quadraticCurveTo(w * 0.44, 380, w * 0.5, 470)
    x.stroke()
    mancha(x, "#7fa872", w * 0.33, 400, 46, s0 + 4)
    mancha(x, "#7fa872", w * 0.68, 370, 46, s0 + 6)
  }

  const cavalete = (v: number, l: number, ry: number, q: THREE.Mesh, h: number) => {
    const b = fv(v, l, 0, ry)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    for (const s of [-1, 1]) {
      Ma.por(guardaGeo(new THREE.CylinderGeometry(0.05, 0.06, 3.7, 7)), em(s * 0.62, 1.82, -0.1, 0, 1, -0.1, -s * 0.13), {
        angulo: 60,
      })
    }
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.05, 0.06, 3.4, 7)), em(0, 1.6, -0.7, 0, 1, 0.3), { angulo: 60 })
    Ma.por(caixaGeo(2, 0.09, 0.26), em(0, 1.02, 0.08))
    const o = new THREE.Group()
    q.rotation.x = -0.1
    q.position.set(0, 1.08, 0.12)
    o.add(q)
    o.applyMatrix4(b)
    g.add(o)
    Pa.por(
      caixaGeo(
        (h * (q.geometry as THREE.PlaneGeometry).parameters.width) / (q.geometry as THREE.PlaneGeometry).parameters.height + 0.14,
        h + 0.14,
        0.06,
      ),
      em(0, 1.08 + h / 2, -0.05, 0, 1, -0.1),
    )
  }

  return { quadro2, mancha, toca, flores, cavalete }
}

export type Atelie = ReturnType<typeof montaAtelie>
