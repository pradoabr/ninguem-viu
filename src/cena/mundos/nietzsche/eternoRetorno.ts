import * as THREE from "three"
import type { Punhado } from "../../tipos"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa, suave } from "../../../util/conta"

export function* montaEternoRetorno(
  cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Moldes & Letreiros,
) {
  const {
    passeio,
    extruda,
    arcoForma,
    matriz,
    V3,
    punhado,
    lugarNovo,
    caixaGeo,
    guardaGeo,
    escuro,
    escuroL,
    luzM,
    fixa,
    tinge,
    noChao,
    vivos,
    copaG,
    galho,
    tingeF,
    loft,
    ouro,
    ouroL,
    rocha,
    punhadoPedra,
    escrito,
    lateG,
  } = cenario
  const g = lugarNovo(306, 412)
  const portalN = extruda(arcoForma(6.4, 6.2, 3.9, 5, 0.13), 1)
  const pedra3 = rocha[1]
  const banco = [caixaGeo(2, 0.16, 0.6), caixaGeo(0.2, 0.5, 0.5)]

  const modelo = (P: Punhado, T: Punhado, Lz: Punhado, C: Punhado, B: THREE.Matrix4) => {
    const em = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const pt = (x: number, y: number, zz: number) => new V3(x, y, zz).applyMatrix4(B)
    P.por(portalN, B)
    P.por(pedra3, em(-4.6, 0, 1.6, 1, 0.7), { angulo: 48 })
    P.por(banco[0], em(4.6, 0.62, 2.4, -0.5))
    for (const s of [-1, 1]) {
      P.por(banco[1], em(4.6 + s * 0.65, 0.3, 2.4 + s * 0.36, -0.5))
    }
    T.por(
      loft(
        [
          [-5.7, -0.5, 0.5],
          [-5.45, 0.3, 0.32],
          [-5.3, 1.6, 0.27],
          [-5.65, 3.2, 0.21],
          [-5.1, 4.6, 0.15],
          [-4.4, 5.5, 0.09],
          [-3.8, 6.6, 0.02],
        ],
        9,
      ),
      em(0, 0, -0.35),
      { angulo: 80 },
    )
    for (const r1 of [
      [
        [-5.6, 2.9, 0.13],
        [-6.3, 3.7, 0.11],
        [-7.2, 4.6, 0.08],
        [-7.8, 5.9, 0.015],
      ],
      [
        [-5.15, 4.4, 0.11],
        [-5.6, 5.1, 0.08],
        [-5.9, 5.6, 0.05],
        [-6.2, 6.1, 0.012],
      ],
      [
        [-5.45, 2.2, 0.1],
        [-5.1, 2.7, 0.08],
        [-4.7, 3.1, 0.05],
        [-4.35, 3.5, 0.012],
      ],
      [
        [-4.5, 5.4, 0.07],
        [-4.1, 5.55, 0.05],
        [-3.7, 5.6, 0.035],
        [-3.3, 5.8, 0.01],
      ],
    ]) {
      T.por(loft(r1, 7), em(0, 0, -0.33), { angulo: 80 })
    }
    for (const [x, y] of [
      [-7.6, 5.4],
      [-6.2, 6],
      [-4, 6.2],
    ]) {
      C.por(copaG[1], em(x, y, -0.2, 0, [1.05, 0.8, 1]), { peso: () => 0.12 })
    }
    galho(T, pt(5.4, -0.2, 0.4), pt(5.4, 3.6, 0.4), 0.09, 0.06)
    galho(T, pt(5.4, 3.6, 0.4), pt(4.5, 3.75, 0.4), 0.05, 0.04)
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.27, 14, 10)), em(4.5, 3.36, 0.4), { d: -(-B.elements[14] - 21) })
    T.por(guardaGeo(new THREE.ConeGeometry(0.3, 0.26, 10)), em(4.5, 3.7, 0.4))
  }

  for (const dd of [329.5, 338, 346.5, 355]) {
    const P = punhadoPedra()
    const T = punhado(escuro, escuroL)
    const Lz = punhado(luzM, null)
    const C = punhado(tingeF("#b98ab0", "#4a2f66"), null, true)
    const B = fixa(dd, 0, -0.1)
    modelo(P, T, Lz, C, B)
    const f = escrito("instante", 0.72, "#f0d9c8")
    f.applyMatrix4(B.clone().multiply(matriz(0, 5.16, 0.56)))
    g.add(f)
    for (const k of [P, T, Lz, C]) {
      k.fecha(g)
      yield
    }
  }

  const am = new THREE.Group()
  const vid = lateG(
    [
      [0.12, 0],
      [0.3, 0.3],
      [1, 1.1],
      [1.15, 1.9],
      [1, 2.5],
      [0.9, 2.6],
    ],
    24,
  )
  const tampa = guardaGeo(new THREE.CylinderGeometry(1.45, 1.45, 0.24, 24))
  const q = punhado(...tinge("#b9a9d0", "#54457e"))
  const a2 = punhado(ouro, ouroL)
  const m2 = punhado(...tinge("#8a5a50", "#3a1c2c"))
  for (const s of [-1, 1]) {
    q.por(vid, matriz(0, 0, 0, 0, [1, s, 1]), { angulo: 60 })
    m2.por(tampa, matriz(0, s * 2.72, 0), { angulo: 60 })
  }
  for (let k = 0; k < 3; k++) {
    const an = (k / 3) * Math.PI * 2 + 0.4
    galho(
      m2,
      new V3(Math.cos(an) * 1.32, -2.7, Math.sin(an) * 1.32),
      new V3(Math.cos(an) * 1.32, 2.7, Math.sin(an) * 1.32),
      0.08,
      0.08,
    )
  }
  a2.por(guardaGeo(new THREE.ConeGeometry(0.98, 0.9, 20)), matriz(0, -2.1, 0.12, 0, 1.06), { angulo: 60 })
  a2.por(guardaGeo(new THREE.CylinderGeometry(0.045, 0.045, 1.9, 6)), matriz(0, -0.9, 0.12))
  q.fecha(am)
  a2.fecha(am)
  m2.fecha(am)
  const pa2 = noChao(388, 7.4, 3.4)
  am.position.copy(pa2)
  am.scale.setScalar(1.25)
  g.add(am)
  vivos.push(() => {
    am.rotation.set(0, giro(388) - 0.3, Math.PI * suave(faixa(passeio.metro, 366, 380)))
  })
  yield
}
