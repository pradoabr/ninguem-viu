import * as THREE from "three"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMontaigne } from "./ferramentas"
import { faixa, suave } from "../../../util/conta"

export function* montaCasasDeBoneca(
  cenario: Base & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Moldes & Gente & FerramentasMontaigne,
) {
  const {
    passeio,
    poe,
    extruda,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    luzM,
    escuro,
    escuroL,
    guardaGeo,
    caixaGeo,
    fixa,
    vivos,
    punhadoPedra,
    criaGente,
    tons6,
  } = cenario
  const g = lugarNovo(108, 236)
  const P = punhadoPedra()
  const Ma = punhado(...tinge("#c08a5c", "#5d3626"))
  const Te = punhado(...tinge("#c7705a", "#6b2c33"))
  const Lz = punhado(luzM, null)
  const Es = punhado(escuro, escuroL)
  const Pn = tons6.map(([a, b]) => punhado(...tinge(a, b)))
  const gt = criaGente()

  const W = 5
  const H = 5.6
  const D = 3.6
  const folha = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.lineTo(W / 2, 0)
    s.lineTo(W / 2, H + 1.5)
    s.lineTo(0, H)
    s.closePath()
    for (const y of [0.75, 3.4]) {
      const h = new THREE.Path()
      h.moveTo(0.75, y)
      h.lineTo(0.75, y + 1.2)
      h.quadraticCurveTo(1.3, y + 1.65, 1.85, y + 1.2)
      h.lineTo(1.85, y)
      h.closePath()
      s.holes.push(h)
    }
    return guardaGeo(extruda(s, 0.14))
  })()

  const empena = (() => {
    const s = new THREE.Shape()
    s.moveTo(-W / 2, 0)
    s.lineTo(W / 2, 0)
    s.lineTo(W / 2, H)
    s.lineTo(0, H + 1.5)
    s.lineTo(-W / 2, H)
    s.closePath()
    return guardaGeo(extruda(s, 0.12))
  })()
  const agua1 = caixaGeo(3.35, 0.14, D + 0.7)

  const abas: { o: THREE.Object3D; s: number; d: number }[] = []

  ;[
    [155, -1],
    [161.5, 1],
    [167.5, -1],
    [174, 1],
    [180, -1],
    [186.5, 1],
  ].forEach(([dd, s], i) => {
    const l = s * (7.4 + (i % 2) * 0.5)
    const B = fixa(dd, l, 0, (-s * Math.PI) / 2 + s * 0.12)
    const em = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const [a1, a2] = tinge(
      ...(
        [
          ["#f1e2c2", "#a98b66"],
          ["#c5d2c0", "#6b8478"],
          ["#e9c9ae", "#96655a"],
        ] as [string, string][]
      )[i % 3],
    )
    P.por(empena, em(0, 0, -D / 2))
    for (const x of [-1, 1]) {
      P.por(caixaGeo(0.12, H, D), em((x * W) / 2, H / 2, 0))
      Te.por(agua1, em(x * 1.42, H + 0.72, 0, 0, 1, 0, -x * 0.541))
    }
    Ma.por(caixaGeo(W, 0.12, D), em(0, 0.06, 0))
    Ma.por(caixaGeo(W, 0.14, D), em(0, 2.85, 0))
    P.por(caixaGeo(0.55, 1.5, 0.55), em(1.5, H + 1.5, -0.7))

    Ma.por(caixaGeo(1.5, 0.09, 0.85), em(-0.7, 0.95, -0.1))
    for (const x of [-1.35, -0.05]) {
      for (const zz of [-0.42, 0.22]) {
        Ma.por(caixaGeo(0.08, 0.85, 0.08), em(x, 0.5, zz))
      }
    }
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.1, 10, 8).scale(1, 1.6, 1)), em(-0.7, 1.32, -0.1), { d: -(dd - 12) })
    Es.por(guardaGeo(new THREE.CylinderGeometry(0.045, 0.07, 0.2, 8)), em(-0.7, 1.08, -0.1))
    gt.por(Pn[(i * 2 + 1) % 6], em(-0.7 + (i % 2 ? 1.35 : -1.25), 0.12, -0.1, i % 2 ? -Math.PI / 2 : Math.PI / 2, 0.92), i, 1)
    for (let k = 0; k < 3; k++) {
      Ma.por(caixaGeo(1.3, 0.06, 0.3), em(1.55, 1.2 + k * 0.5, -1.55))
      for (let q = 0; q < 4; q++) {
        Pn[(q + k + i) % 6].por(
          q % 2 ? caixaGeo(0.16, 0.22, 0.2) : guardaGeo(new THREE.CylinderGeometry(0.09, 0.07, 0.2, 9)),
          em(1.12 + q * 0.28, 1.34 + k * 0.5, -1.55),
        )
      }
    }
    Ma.por(caixaGeo(2.2, 0.3, 1.15), em(-1.1, 3.2, -0.7))
    P.por(caixaGeo(2.1, 0.22, 1.05), em(-1.1, 3.44, -0.7))
    Pn[i % 6].por(caixaGeo(1.4, 0.12, 1.15), em(-0.75, 3.6, -0.7))
    P.por(caixaGeo(0.5, 0.18, 0.8), em(-1.85, 3.62, -0.7))
    Ma.por(caixaGeo(0.1, 1.2, 1.2), em(-2.22, 3.6, -0.7))
    Es.por(caixaGeo(1, 0.55, 0.6), em(1.35, 3.2, -0.9))
    Pn[(i + 3) % 6].por(caixaGeo(0.7, 0.9, 0.05), em(1.2, 4.6, -1.7))
    for (const x of [-1, 1]) {
      const q = new THREE.Group()
      const f = poe(folha, a1, a2)
      if (x > 0) {
        f.scale.x = -1
      }
      q.add(f)
      q.applyMatrix4(em((x * W) / 2, 0, D / 2 + 0.08))
      q.updateMatrix()
      const giraE = new THREE.Group()
      giraE.position.copy(q.position)
      giraE.quaternion.copy(q.quaternion)
      q.position.set(0, 0, 0)
      q.quaternion.identity()
      giraE.add(q)
      g.add(giraE)
      abas.push({ o: q, s: x, d: dd })
    }
  })

  vivos.push(() => {
    if (g.visible) {
      for (const q of abas) {
        q.o.rotation.y = q.s * 2.5 * suave(faixa(passeio.metroGuia, q.d - 15, q.d - 6.5))
      }
    }
  })
  for (const k of [P, Ma, Te, Lz, Es, gt.pele, gt.fio, ...Pn]) {
    k.fecha(g)
    yield
  }
  yield
}
