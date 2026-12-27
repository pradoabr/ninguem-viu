import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Tempo } from "../../base/tempo"
import type { Base } from "../../contexto"
import type { FerramentasSchopenhauer } from "./ferramentas"
import { faixa, suave } from "../../../util/conta"

export function* montaChuva(
  cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Moldes & Gente & Tempo & FerramentasSchopenhauer,
) {
  const {
    passeio,
    poe,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    fixa,
    vivos,
    luzM,
    caixaGeo,
    acasoPlantas,
    punhadoPedra,
    criaGente,
    cai,
    tons7,
  } = cenario
  const g = lugarNovo(112, 232)
  const gt = criaGente()
  const Cs = tons7.map(([a, b]) => punhado(...tinge(a, b)))
  const Es = punhado(escuro, escuroL)
  const poca = guardaGeo(new THREE.CircleGeometry(1, 26).rotateX(-Math.PI / 2))
  const Pc = punhado(...tinge("#a9bccb", "#5d7388"))

  const cupG = (() => {
    const q = new THREE.SphereGeometry(1.25, 24, 7, 0, Math.PI * 2, 0, 1.12)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i)
      const zz = a.getZ(i)
      const r0 = Math.hypot(x, zz)
      const an = Math.atan2(zz, x)
      a.setY(i, a.getY(i) * 0.72 - 0.5 - 0.1 * (r0 / 1.13) ** 3 * Math.abs(Math.cos(an * 4)))
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })()
  const vara = guardaGeo(new THREE.CylinderGeometry(0.022, 0.022, 1.5, 7))
  const gancho = guardaGeo(new THREE.TorusGeometry(0.07, 0.02, 6, 12, Math.PI).rotateX(Math.PI))

  const cores = [
    ["#d8605a", "#7a2136"],
    ["#e2b25c", "#8a5a28"],
    ["#7fa9c0", "#2f5470"],
    ["#8f7bb8", "#413069"],
  ] as const

  const guardas = [
    [154.5, -3.6],
    [158.5, 5],
    [163, -5.4],
    [167, 3.7],
    [171.5, -3.6],
    [176, 5.6],
    [180.5, -5],
    [185, 3.7],
    [189.5, -3.9],
  ].map(([dd, l], i) => {
    const s = Math.sign(l)
    const B = fixa(dd, l, 0, -s * 0.5)
    const e2 = B.clone().multiply(matriz(s * 1.25, 0, -0.15, -s * 0.55))
    gt.por(Cs[i % 6], B, i, 1, 0.35)
    gt.por(Cs[(i + 2) % 6], e2.multiply(matriz(0, 0, 0, 0, i % 3 === 1 ? 0.68 : 0.95)), i + 1, 0)
    Pc.por(poca, fixa(dd + 1.6, l * 0.72, 0.05, 0, [0.9 + acasoPlantas() * 0.5, 1, 0.55]), { angulo: 90 })
    const o = new THREE.Group()
    const [a, b] = cores[i % 4]
    const c = poe(cupG, ...tinge(a, b), 60)
    const v2 = poe(vara, escuro, escuroL, 90)
    const h = poe(gancho, escuro, escuroL, 90)
    c.position.y = 1.5
    v2.position.y = 0.75
    h.position.set(-0.07, 0, 0)
    o.add(c, v2, h)
    o.position.setFromMatrixPosition(B.clone().multiply(matriz(0, 1.12, 0.42)))
    o.rotation.y = giro(dd) - s * 0.5
    g.add(o)
    return {
      o,
      d: dd,
      s,
      de: o.position.clone(),
      ate: new V3().setFromMatrixPosition(B.clone().multiply(matriz(s * 0.6, 1.16, 0.3))),
    }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of guardas) {
      const k = suave(faixa(passeio.metroGuia, q.d - 11, q.d - 4))
      q.o.position.lerpVectors(q.de, q.ate, k)
      q.o.rotation.z = -q.s * (0.3 * Math.sin(k * Math.PI) - 0.07 * k) + 0.02 * Math.sin(t * 1.1 + q.d)
    }
  })

  const Lz = punhado(luzM, null)
  const P = punhadoPedra()
  const jan = caixaGeo(0.62, 1.05, 0.06)

  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const h = 7 + ((i * 3 + (s > 0 ? 2 : 0)) % 4) * 1.6
      const B = fixa(151 + i * 6.4, s * 12.5, 0)
      B.elements[13] = -0.4
      const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
      P.por(caixaGeo(5, h, 5.6), c(0, h / 2, 0))
      P.por(caixaGeo(5.3, 0.24, 5.9), c(0, h, 0))
      Es.por(guardaGeo(new THREE.CylinderGeometry(0.05, 3.7, 1.8, 4).rotateY(Math.PI / 4)), c(0, h + 1, 0))
      for (let y = 1.9; y < h - 1; y += 2.1) {
        for (const q of [-1.5, 0, 1.5]) {
          const w = c(-s * 2.52, y, q, Math.PI / 2)
          ;((i * 5 + Math.round(y) + Math.round(q)) % 4 === 0 ? Lz : Es).por(jan, w, { d: 9999 })
        }
      }
    }
  }

  for (const [dd, l] of [
    [152, 4.6],
    [161, -7.6],
    [173.5, 7.9],
    [183, -7.6],
  ]) {
    const b = fixa(dd, l, -0.1)
    Es.por(guardaGeo(new THREE.CylinderGeometry(0.06, 0.09, 4.2, 8)), b.clone().multiply(matriz(0, 2.1, 0)))
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.22, 12, 10)), b.clone().multiply(matriz(0, 4.3, 0)), { d: 9999 })
    Es.por(guardaGeo(new THREE.ConeGeometry(0.32, 0.22, 10)), b.clone().multiply(matriz(0, 4.56, 0)))
  }

  for (const k of [P, Lz, Es, Pc, gt.pele, gt.fio, ...Cs]) {
    k.fecha(g)
    yield
  }
  const chuva = cai(g, false, 620)
  vivos.push((t) => {
    if (g.visible) {
      chuva(t, faixa(passeio.metro, 144, 156) * (1 - faixa(passeio.metro, 184, 198)))
    }
  })
  yield
}
