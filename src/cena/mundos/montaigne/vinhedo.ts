import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMontaigne } from "./ferramentas"

export function* montaVinhedo(
  cenario: Base &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Bichos &
    Moldes &
    Letreiros &
    Gente &
    FerramentasMontaigne,
) {
  const {
    passeio,
    matriz,
    livre,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    noChao,
    fixa,
    caixaGeo,
    vivos,
    tingeF,
    galho,
    acasoPlantas,
    copaG,
    funde,
    passarinho,
    punhadoPedra,
    rocha,
    lateG,
    criaGente,
    tons6,
    novaGata,
  } = cenario
  const g = lugarNovo(300, 430)
  const Ma = punhado(...tinge("#8f6a4a", "#40281f"))
  const Fo = punhado(tingeF("#b5bf6e", "#5a6b34"), null, true)
  const Fo2 = punhado(tingeF("#d9b45a", "#8a5a2c"), null, true)
  const Uv = punhado(...tinge("#8a4f7d", "#3a1f45"))
  const Pd = punhadoPedra()
  const Es = punhado(escuro, escuroL)
  const Pn = tons6.map(([a, b]) => punhado(...tinge(a, b)))
  const gt = criaGente()

  const cacho = funde(
    Array.from({ length: 13 }, (_, i) => {
      const k = i / 13
      const a = i * 2.4
      const r0 = 0.11 * (1 - k * 0.75)
      return [guardaGeo(new THREE.SphereGeometry(0.062, 8, 6)), matriz(Math.cos(a) * r0, -k * 0.36, Math.sin(a) * r0)] as [
        THREE.BufferGeometry,
        THREE.Matrix4,
      ]
    }),
  )

  for (const s of [-1, 1]) {
    for (let f = 0; f < 4; f++) {
      for (let i = 0; i < 11; i++) {
        const dd = 335 + i * 4.3 + f * 0.8
        const l = s * (4.3 + f * 3)
        const p = noChao(dd, l)
        const q = noChao(dd + 4.3, l)
        if (f === 0 && ((Math.abs(dd - 352) < 5 && s > 0) || (dd > 356 && dd < 367 && s < 0))) {
          continue
        }
        Ma.por(guardaGeo(new THREE.CylinderGeometry(0.05, 0.06, 1.9, 7)), matriz(p.x, p.y + 0.9, p.z))
        if (i < 10) {
          for (const y of [1, 1.6]) {
            galho(Es, p.clone().setY(p.y + y), q.clone().setY(q.y + y), 0.012, 0.012)
          }
        }
        if (i < 10) {
          for (let k = 0; k < (f < 2 ? 6 : 4); k++) {
            const u = (k + 0.5) / (f < 2 ? 6 : 4)
            const c = p.clone().lerp(q, u)
            if (!livre(dd + u * 4.3, l, 0.5)) {
              continue
            }
            ;(acasoPlantas() < 0.72 ? Fo : Fo2).por(
              copaG[(k + i) % 4],
              matriz(
                c.x + (acasoPlantas() - 0.5) * 0.3,
                c.y + 1.15 + acasoPlantas() * 0.5,
                c.z,
                giro(dd) + (acasoPlantas() - 0.5) * 1.6,
                0.36 + acasoPlantas() * 0.12,
              ),
              { peso: () => 0.05 },
            )
            if (f < 2 && k % 2 === 0) {
              Uv.por(cacho, matriz(c.x - s * 0.28, c.y + 0.95, c.z, acasoPlantas() * 6, 1.25), { angulo: 90 })
            }
          }
        }
      }
    }
  }

  yield
  const cesto = lateG(
    [
      [0, 0],
      [0.24, 0],
      [0.32, 0.36],
      [0.29, 0.36],
      [0, 0.26],
    ],
    14,
  )

  ;[
    [341, 3.2, 0],
    [347, -3.3, 1],
    [366.5, 3.3, 2],
    [375, -5.8, 3],
    [381, 5.8, 4],
    [386, -6, 5],
  ].forEach(([dd, l, i]) => {
    const s = Math.sign(l)
    const b = fixa(dd, l, 0, s * 1.35, 0.98)
    gt.por(Pn[i], b, i, 1, 2.2)
    Ma.por(cesto, b.clone().multiply(matriz(0.55, 0, 0.25)), { angulo: 60 })
    for (let k = 0; k < 4; k++) {
      Uv.por(cacho, b.clone().multiply(matriz(0.5 + (k % 2) * 0.12, 0.55, 0.18 + (k >> 1) * 0.14, k)), { angulo: 90 })
    }
  })

  {
    const b = fixa(361.5, -4.6, 0, 0.3)
    const c = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Ma.por(caixaGeo(2.6, 0.1, 1.1), c(0, 0.92, 0))
    for (const x of [-1.1, 1.1]) {
      for (const zz of [-0.42, 0.42]) {
        Ma.por(caixaGeo(0.1, 0.9, 0.1), c(x, 0.45, zz))
      }
    }
    for (const zz of [-1, 1]) {
      Ma.por(caixaGeo(2.4, 0.09, 0.36), c(0, 0.52, zz))
      Ma.por(caixaGeo(0.1, 0.5, 0.3), c(-0.9, 0.25, zz))
      Ma.por(caixaGeo(0.1, 0.5, 0.3), c(0.9, 0.25, zz))
    }
    Pd.por(guardaGeo(new THREE.SphereGeometry(0.24, 16, 10).scale(1.3, 0.62, 0.9)), c(-0.3, 1.08, 0.05), { angulo: 90 })
    Es.por(
      lateG(
        [
          [0, 0],
          [0.12, 0],
          [0.13, 0.3],
          [0.045, 0.42],
          [0.045, 0.6],
          [0, 0.6],
        ],
        14,
      ),
      c(0.35, 0.97, -0.1),
      { angulo: 60 },
    )
    for (const x of [-0.85, 0.8]) {
      Pn[0].por(
        lateG(
          [
            [0.06, 0],
            [0.02, 0.03],
            [0.02, 0.1],
            [0.07, 0.15],
            [0.075, 0.26],
            [0, 0.17],
          ],
          12,
        ),
        c(x, 0.97, 0.2),
        { angulo: 60 },
      )
    }
    gt.por(Pn[3], c(-0.7, 0.06, -1.02, 0, 0.92), 2, 1)
    gt.por(Pn[2], c(0.65, 0.06, -1.02, 0, 0.92), 1, 1)
    for (let k = 0; k < 7; k++) {
      Pd.por(
        guardaGeo(new THREE.SphereGeometry(0.03, 6, 5)),
        fixa(360.2 + 0.24 * Math.sin(k * 2.4), -2.7 + 0.22 * Math.cos(k * 1.7), 0.03),
        { angulo: 90 },
      )
    }
    passarinho(
      noChao(360.2, -2.7, 0.02),
      giro(360.2) + Math.PI - 0.5,
      noChao(376, -9, 5.5),
      () => passeio.metro > 338 && passeio.metro < 352.4,
      ["#54382d", "#2a1a17", "#f0935c"],
      true,
      1.25,
    )
  }

  for (let i = 0; i < 9; i++) {
    Pd.por(rocha[i % 3], fixa(389 + i * 0.62, 5.6 + Math.sin(i) * 0.12, 0.12, i * 1.7, [0.5, 0.5 + (i % 2) * 0.12, 0.42]), {
      angulo: 48,
    })
  }
  const gata = novaGata(0.92)
  const p0 = noChao(391.4, 5.6)
  gata.o.position.set(p0.x, p0.y + 0.62, p0.z)
  gata.o.rotation.y = giro(391) + 2.7
  gata.o.userData.quem = "gata"
  g.add(gata.o)
  vivos.push((t, dt) => {
    if (g.visible) {
      gata.olha(passeio.andante.position, t, dt)
    }
  })
  for (const k of [Ma, Fo, Fo2, Uv, Pd, Es, gt.pele, gt.fio, ...Pn]) {
    k.fecha(g)
    yield
  }
  yield
}
