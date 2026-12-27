import * as THREE from "three"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function* montaEnvelope(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Esculturas & LuzDosCreditos) {
  const {
    extruda,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    fixa,
    guardaGeo,
    caixaGeo,
    papelC,
    papelCL,
    rubro,
    rubroL,
    papel,
  } = cenario
  const g = lugarNovo(100, 182)
  const P = punhado(papelC, papelCL)
  const Es = punhado(escuro, escuroL)
  const Ca = punhado(...papel)
  const V1 = punhado(rubro, rubroL)
  const B = fixa(146, 0, -0.15)
  const em = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
  const W = 13
  const H = 8.4
  const vao = 4.2
  const vh = 5.4
  const a = W / 2

  const corpo = (h: number, bico: number) => {
    const s = new THREE.Shape()
    s.moveTo(-a, 0)
    s.lineTo(-a, h)
    if (bico) {
      s.lineTo(0, h + bico)
    }
    s.lineTo(a, h)
    s.lineTo(a, 0)
    s.lineTo(vao / 2, 0)
    s.lineTo(vao / 2, vh - vao / 2)
    s.absarc(0, vh - vao / 2, vao / 2, 0, Math.PI, false)
    s.lineTo(-vao / 2, 0)
    s.closePath()
    return guardaGeo(extruda(s, 0.16))
  }

  P.por(corpo(H, 4.6), em(0, 0, -0.95))
  P.por(corpo(H - 1.3, -1.35), em(0, 0, 0.85))
  for (const s of [-1, 1]) {
    P.por(caixaGeo(0.14, H - 0.2, 1.8), em(s * a, (H - 0.2) / 2, -0.05))
  }
  for (const s of [-1, 1]) {
    const f = new THREE.Shape()
    f.moveTo(s * a, 0)
    f.lineTo(s * a, H - 1.5)
    f.lineTo(s * 2.35, 4.4)
    f.lineTo(s * 2.35, 0)
    f.closePath()
    P.por(guardaGeo(extruda(f, 0.07)), em(0, 0, 0.98))
  }
  const folhaG = guardaGeo(new THREE.PlaneGeometry(10.4, 6.6, 10, 10))
  {
    const p = folhaG.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      p.setZ(i, 0.16 * Math.sin(p.getX(i) * 0.6) + 0.05 * p.getY(i))
    }
    folhaG.computeVertexNormals()
  }
  Ca.por(folhaG, em(-0.2, 8.7, -0.2, 0, 1, 0, 0.035))
  ;[7.4, 6.6, 7.1, 3.4].forEach((l, k) =>
    Es.por(caixaGeo(l, 0.09, 0.03), em(-4 + l / 2 - 0.2, 11 - k * 0.72, 0.12, 0, 1, 0, 0.035)),
  )
  V1.por(guardaGeo(new THREE.CylinderGeometry(0.62, 0.68, 0.16, 26).rotateX(Math.PI / 2)), em(3.9, 6.3, 1.05), { angulo: 60 })
  V1.por(guardaGeo(new THREE.TorusGeometry(0.42, 0.045, 7, 24)), em(3.9, 6.3, 1.15), { angulo: 80 })
  for (const k of [P, Es, Ca, V1]) {
    k.fecha(g)
    yield
  }
  yield
}
