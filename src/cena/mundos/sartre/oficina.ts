import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Placas } from "../../base/placas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaOficina(
  cenario: Base & Materiais & Pecas & Placas & Plantio & Crescimento & Ferramentas & Arvores & Moldes,
) {
  const {
    uniformes,
    extruda,
    placa,
    V3,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    noChao,
    fixa,
    vivos,
    galho,
    acasoPlantas,
    punhadoPedra,
  } = cenario
  const g = lugarNovo(78, 182)
  const Fe = punhado(...tinge("#b9c2bb", "#47575a"))
  const Ma = punhado(...tinge("#c58f5c", "#5b3524"))
  const Es = punhado(escuro, escuroL)
  const P = punhadoPedra()
  const ba = caixaGeo(3, 0.4, 2.2)

  const lam = (() => {
    const s = new THREE.Shape()
    s.moveTo(-0.34, 0)
    s.lineTo(-0.42, 4.4)
    s.quadraticCurveTo(-0.3, 5.6, 0.05, 6.2)
    s.quadraticCurveTo(0.42, 5.2, 0.4, 3.6)
    s.lineTo(0.32, 0)
    s.closePath()
    return guardaGeo(extruda(s, 0.14))
  })()

  const desenhos: Record<string, (x: CanvasRenderingContext2D) => void> = {
    faca: (x) => {
      x.moveTo(236, 560)
      x.lineTo(236, 240)
      x.quadraticCurveTo(250, 130, 268, 110)
      x.quadraticCurveTo(292, 180, 286, 300)
      x.lineTo(286, 560)
      x.closePath()
      x.rect(228, 560, 66, 150)
    },
    chave: (x) => {
      x.arc(256, 210, 82, 0, 7)
      x.moveTo(296, 210)
      x.arc(256, 210, 40, 0, 7)
      x.moveTo(240, 292)
      x.lineTo(240, 690)
      x.lineTo(272, 690)
      x.lineTo(272, 292)
      x.moveTo(272, 640)
      x.lineTo(340, 640)
      x.lineTo(340, 600)
      x.lineTo(272, 600)
      x.moveTo(272, 560)
      x.lineTo(324, 560)
      x.lineTo(324, 524)
      x.lineTo(272, 524)
    },
    cadeira: (x) => {
      x.rect(160, 130, 30, 580)
      x.rect(322, 420, 30, 290)
      x.rect(160, 400, 192, 30)
      x.rect(190, 170, 10, 190)
      x.moveTo(175, 160)
      x.lineTo(175, 160)
    },
    tesoura: (x) => {
      x.arc(180, 620, 62, 0, 7)
      x.moveTo(394, 620)
      x.arc(332, 620, 62, 0, 7)
      x.moveTo(206, 562)
      x.lineTo(330, 120)
      x.lineTo(300, 420)
      x.lineTo(232, 580)
      x.moveTo(306, 562)
      x.lineTo(182, 120)
      x.lineTo(212, 420)
      x.lineTo(280, 580)
    },
    vazio: () => {},
  }

  const planta = (qual: string, h: number) => {
    const c = document.createElement("canvas")
    c.width = 512
    c.height = 800
    const x = c.getContext("2d")!
    x.fillStyle = qual === "vazio" ? "#f7f1dd" : "#3f6f86"
    x.fillRect(6, 6, 500, 788)
    x.strokeStyle = qual === "vazio" ? "#c9bd9a" : "#dceaf0"
    x.lineWidth = 3
    x.globalAlpha = 0.28
    for (let k = 1; k < 10; k++) {
      x.beginPath()
      x.moveTo(k * 51, 6)
      x.lineTo(k * 51, 794)
      x.moveTo(6, k * 79)
      x.lineTo(506, k * 79)
      if (qual !== "vazio") {
        x.stroke()
      }
    }
    x.globalAlpha = 1
    x.lineWidth = 8
    x.strokeRect(26, 26, 460, 748)
    x.lineWidth = 7
    x.beginPath()
    desenhos[qual](x)
    x.stroke()
    return placa(new THREE.CanvasTexture(c), h)
  }

  const folhas2: { o: THREE.Object3D; f: number }[] = []
  const pend = (qual: string, dd: number, l: number, ry: number, h: number) => {
    const o = new THREE.Group()
    const b = noChao(dd, l)
    const q = planta(qual, h)
    q.position.y = -h
    o.add(q)
    o.position.set(b.x, b.y + h + 1, b.z)
    o.rotation.y = giro(dd) + ry
    g.add(o)
    folhas2.push({ o, f: dd })
    const w = h * 0.32
    const a = new V3(-w - 0.5, 0.06, 0).applyEuler(o.rotation).add(o.position)
    const c = new V3(w + 0.5, 0.06, 0).applyEuler(o.rotation).add(o.position)
    galho(Ma, a, c, 0.07, 0.07)
    for (const q2 of [a, c]) {
      galho(Ma, q2.clone().setY(b.y - 0.3), q2.clone().setY(q2.y + 0.3), 0.09, 0.07)
    }
  }

  {
    const b = fixa(113, -5.2, -0.2, 0.45)
    P.por(ba, b)
    Fe.por(lam, b.clone().multiply(matriz(0, 2.1, 0)))
    Ma.por(caixaGeo(0.62, 2, 0.42), b.clone().multiply(matriz(0, 1.2, 0)))
    for (const y of [0.7, 1.6]) {
      Fe.por(caixaGeo(0.7, 0.12, 0.48), b.clone().multiply(matriz(0, y, 0)))
    }
    pend("faca", 116.5, -8.6, 0.5, 5)
  }

  {
    const b = fixa(121, 5.8, -0.2, -0.5)
    P.por(ba, b)
    Fe.por(guardaGeo(new THREE.TorusGeometry(0.95, 0.2, 10, 34)), b.clone().multiply(matriz(0, 5.6, 0)), { angulo: 60 })
    Fe.por(guardaGeo(new THREE.CylinderGeometry(0.2, 0.2, 4.4, 12)), b.clone().multiply(matriz(0, 2.5, 0)), { angulo: 60 })
    for (const [y, w] of [
      [0.9, 1.05],
      [1.6, 0.8],
    ]) {
      Fe.por(caixaGeo(w, 0.4, 0.24), b.clone().multiply(matriz(w / 2, y, 0)))
    }
    pend("chave", 124.5, 9.4, -0.5, 5.2)
  }

  {
    const b = fixa(129, -6, -0.2, 0.6, 1.9)
    for (const [x, zz, h] of [
      [-0.55, -0.5, 2.9],
      [0.55, -0.5, 2.9],
      [-0.55, 0.5, 1.35],
      [0.55, 0.5, 1.35],
    ]) {
      Ma.por(caixaGeo(0.14, h, 0.14), b.clone().multiply(matriz(x, h / 2, zz)))
    }
    Ma.por(caixaGeo(1.35, 0.14, 1.25), b.clone().multiply(matriz(0, 1.35, 0)))
    for (const y of [2, 2.4, 2.78]) {
      Ma.por(caixaGeo(1.2, 0.2, 0.08), b.clone().multiply(matriz(0, y, -0.5)))
    }
    pend("cadeira", 133, -9.6, 0.55, 5.4)
  }

  {
    const b = fixa(136, 6.6, 1.5, -0.45, 1.5)
    for (const s of [-1, 1]) {
      const m = b.clone().multiply(matriz(0, 0, s * 0.08, 0, 1, 0, s * 0.2))
      Fe.por(lam, m.clone().multiply(matriz(0, 0.4, 0, 0, [0.7, 0.62, 0.8])))
      Ma.por(guardaGeo(new THREE.TorusGeometry(0.46, 0.1, 8, 26)), m.clone().multiply(matriz(-s * 0.12, -0.35, 0)), {
        angulo: 60,
      })
    }
    pend("tesoura", 139.5, 10, -0.45, 5.2)
  }
  pend("vazio", 150, -4.9, 0.4, 5.6)
  for (let i = 0; i < 22; i++) {
    const s = i % 2 ? 1 : -1
    const l = s * (3.6 + acasoPlantas() * 7)
    const dd = 108 + i * 1.9
    if (dd > 125 && dd < 146 && Math.abs(l) < 6) {
      continue
    }
    Ma.por(caixaGeo(0.5 + acasoPlantas(), 0.12, 0.2 + acasoPlantas() * 0.3), fixa(dd, l, 0, acasoPlantas() * 3))
  }
  for (const k of [Fe, Ma, Es, P]) {
    k.fecha(g)
    yield
  }
  vivos.push((t) => {
    if (g.visible) {
      for (const q of folhas2) {
        q.o.rotation.x = 0.05 * Math.sin(t * 0.9 + q.f) + uniformes.uVento.value * 0.05
      }
    }
  })
  yield
}
