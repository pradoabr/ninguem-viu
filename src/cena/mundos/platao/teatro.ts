import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa, suave } from "../../../util/conta"

export function* montaTeatro(cenario: Base & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Esculturas & Moldes) {
  const {
    passeio,
    poe,
    pinta,
    extruda,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    guardaGeo,
    noChao,
    vivos,
    caixaGeo,
    fixa,
    mascaraG,
    buracoG,
    punhadoPedra,
  } = cenario
  const g = lugarNovo(160, 268)
  const P = punhadoPedra()
  const Es = punhado(escuro, escuroL)
  const Az = punhado(...tinge("#7fa0a8", "#2f4f62"))
  const Ru = punhado(...tinge("#c9564a", "#702030"))
  const vira2: { o: THREE.Object3D; d: number; base: number; s: number }[] = []
  const haste = guardaGeo(new THREE.CylinderGeometry(0.07, 0.09, 1, 8))
  const tons = [tinge("#f3dcb4", "#a8623f"), tinge("#e58a6a", "#7d2534"), tinge("#9fc0bd", "#2f5a66")]

  ;[
    [192, 4.4, 3, 0],
    [197, -4.8, 3.9, 1],
    [203, 5.4, 4.4, 1],
    [208, -6.4, 5.2, 0],
    [215, 4.8, 3.4, 0],
    [220, -5, 3.8, 1],
    [226, 6, 5, 0],
    [232, -5.6, 3.5, 0],
    [238, 5, 3.8, 1],
  ].forEach(([dd, l, y, triste], i) => {
    const o = new THREE.Group()
    const e = 0.92 + (i % 3) * 0.16
    const [f1, f2] = tons[i % 3]
    const b = noChao(dd, l)
    const r1 = poe(mascaraG[triste], f1, f2, 40)
    const oca = new THREE.Mesh(mascaraG[triste], escuro)
    const luzB = new THREE.Mesh(buracoG[triste][1], pinta({ tinta: ["#fff3d6", "#f3cf9c"] }))
    oca.scale.setScalar(0.965)
    oca.position.z = -0.02
    luzB.position.z = -0.05
    r1.add(new THREE.Mesh(buracoG[triste][0], escuro), oca, luzB)
    o.add(r1)
    o.position.set(b.x, b.y + y, b.z)
    o.scale.setScalar(e)
    g.add(o)
    vira2.push({ o, d: dd, base: giro(dd) - Math.sign(l) * 0.35, s: Math.sign(l) })
    Es.por(haste, matriz(b.x, b.y + (y - 1.3) / 2, b.z, 0, [1, y - 0.6, 1]))
  })

  vivos.push(() => {
    for (const q of vira2) {
      q.o.rotation.y = q.base + q.s * 2.55 * suave(faixa(passeio.metro, q.d - 13, q.d - 5.5))
    }
  })

  const front = (() => {
    const s = new THREE.Shape()
    s.moveTo(-3.6, 0)
    s.lineTo(-3.6, 5.2)
    s.lineTo(-4, 5.2)
    s.lineTo(-4, 5.9)
    s.lineTo(0, 7.7)
    s.lineTo(4, 5.9)
    s.lineTo(4, 5.2)
    s.lineTo(3.6, 5.2)
    s.lineTo(3.6, 0)
    s.lineTo(1.5, 0)
    s.lineTo(1.5, 4)
    s.lineTo(-1.5, 4)
    s.lineTo(-1.5, 0)
    s.closePath()
    return guardaGeo(extruda(s, 0.14))
  })()

  const cl = guardaGeo(
    new THREE.LatheGeometry(
      [
        [0.42, 0],
        [0.42, 0.2],
        [0.3, 0.3],
        [0.24, 4.5],
        [0.4, 4.7],
        [0.4, 4.95],
        [0, 4.95],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      14,
      Math.PI * 1.5,
      Math.PI,
    ),
  )
  const friso = caixaGeo(8.1, 0.34, 0.24)
  const escora = caixaGeo(0.13, 5.4, 0.13)
  const trav = caixaGeo(0.12, 2.9, 0.12)
  const pano2 = caixaGeo(1.2, 3.8, 0.05)
  const degr = [caixaGeo(8.6, 0.2, 1.5), caixaGeo(8.2, 0.2, 0.9)]

  for (const [dd, l, ry, e] of [
    [205, 10, -0.75, 1],
    [213, -10.5, 0.7, 1.05],
    [224, 11, -0.8, 1.1],
    [231, -11, 0.75, 0.95],
    [246, 0, 0, 1.12],
  ]) {
    const b = fixa(dd, l, -0.1, ry, e)
    const em = (x: number, y: number, zz: number, r: [number, number, number] = [0, 0, 0]) =>
      b.clone().multiply(matriz(x, y, zz, r[1], 1, r[0], r[2]))
    ;(l > 0 ? Az : P).por(front, b)
    for (const x of [-3.05, -2.05, 2.05, 3.05]) {
      P.por(cl, em(x, 0.1, 0.07))
    }
    Ru.por(friso, em(0, 5.3, 0.1))
    degr.forEach((q, i) => l && P.por(q, em(0, 0.1 + i * 0.16, 0.5)))
    for (const x of [-3, 0, 3]) {
      if (x || l) {
        Es.por(escora, em(x, 2.5, -1.45, [0.55, 0, 0]))
        Es.por(trav, em(x, 1.2, -1.4, [Math.PI / 2, 0, 0]))
      }
    }
    if (!l) {
      for (const s of [-1, 1]) {
        Ru.por(pano2, em(s * 1.55, 2.2, -0.2, [0, s * 0.5, 0]))
      }
    }
  }

  P.fecha(g)
  yield
  Es.fecha(g)
  yield
  Az.fecha(g)
  yield
  Ru.fecha(g)
  yield
}
