import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import { faixa, limita, suave } from "../../../util/conta"

export function* montaOlival(
  cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & FerramentasMaquiavel,
) {
  const {
    passeio,
    extruda,
    matriz,
    M4,
    V3,
    reserva,
    punhado,
    lugarNovo,
    tinge,
    guardaGeo,
    fixa,
    caixaGeo,
    criaVolta,
    vivos,
    noChao,
    tingeF,
    arvore,
    acasoPlantas,
    galho,
    rubro,
    rubroL,
    loft,
    funde,
    canideo,
  } = cenario
  const g = lugarNovo(110, 214)
  const P = punhado(...tinge("#d8cbb6", "#7f7062"))
  const T = punhado(...tinge("#8d7a68", "#3b2f2c"))
  const C1 = punhado(tingeF("#b9c6a2", "#5c7053"), null, true)
  const Co = punhado(...tinge("#c9a468", "#6b4a26"))
  const Ve = punhado(rubro, rubroL)
  for (const [dd, l] of [
    [154, -8.5],
    [156, 9.2],
    [160.5, -11.5],
    [163, 12],
    [166.5, -8.8],
    [168, 8.8],
    [177.5, -9],
    [179, 9.4],
    [183, -13],
    [185, 12.6],
    [188.5, -8.4],
    [191, 8.8],
    [195, -12],
    [196.5, 13],
  ]) {
    arvore(T, C1, dd, l, 1.9 + acasoPlantas() * 0.7, 1.75)
  }

  const leaoP = (() => {
    const e = (a: number, b: number, c: number) => guardaGeo(new THREE.SphereGeometry(1, 18, 13).scale(a, b, c))
    const l: [THREE.BufferGeometry, THREE.Matrix4?][] = [
      [
        loft(
          [
            [-0.62, 0.18, 0.1],
            [-0.6, 0.42, 0.33, 0.33],
            [-0.38, 0.72, 0.4, 0.35],
            [-0.08, 1.05, 0.4, 0.33],
            [0.16, 1.4, 0.35, 0.31],
            [0.28, 1.72, 0.22, 0.22],
          ],
          18,
        ),
      ],
      [e(0.3, 0.33, 0.29), matriz(0.44, 1.94, 0)],
      [e(0.2, 0.15, 0.17), matriz(0.7, 1.84, 0)],
      [e(0.06, 0.045, 0.08), matriz(0.88, 1.92, 0)],
      [e(0.14, 0.06, 0.13), matriz(0.7, 1.72, 0)],
    ]
    for (const s of [-1, 1]) {
      l.push(
        [e(0.42, 0.34, 0.17), matriz(-0.32, 0.4, s * 0.31)],
        [e(0.27, 0.1, 0.13), matriz(0.12, 0.1, s * 0.36)],
        [e(0.09, 0.1, 0.05), matriz(0.36, 2.26, s * 0.2)],
        [e(0.03, 0.035, 0.03), matriz(0.69, 2.02, s * 0.12)],
        [e(0.09, 0.05, 0.07), matriz(0.64, 2.09, s * 0.12)],
      )
    }
    l.push(
      [
        loft(
          [
            [0.18, 1.24, 0.17],
            [0.32, 0.8, 0.13],
            [0.36, 0.3, 0.1],
            [0.4, 0.08, 0.12],
          ],
          12,
        ),
        matriz(0, 0, -0.2),
      ],
      [e(0.2, 0.1, 0.13), matriz(0.5, 0.08, -0.2)],
      [
        loft(
          [
            [0.18, 1.24, 0.17],
            [0.42, 1.0, 0.13],
            [0.64, 0.96, 0.1],
            [0.74, 0.98, 0.1],
          ],
          12,
        ),
        matriz(0, 0, 0.2),
      ],
      [e(0.16, 0.1, 0.13), matriz(0.78, 0.98, 0.2)],
    )

    for (let a = 0; a < 5; a++) {
      for (let k = 0; k < 13; k++) {
        const w = (k / 13) * Math.PI * 2 + a * 0.24
        const r0 = 0.27 + a * 0.045
        const x0 = 0.46 - a * 0.1
        const y0 = 1.96 - a * 0.13
        if (a < 2 && Math.sin(w) < -0.5) {
          continue
        }
        l.push([
          guardaGeo(new THREE.ConeGeometry(0.095, 0.34, 7)),
          new M4().compose(
            new V3(x0, y0 + Math.sin(w) * r0, Math.cos(w) * r0),
            new THREE.Quaternion().setFromUnitVectors(
              new V3(0, 1, 0),
              new V3(-0.65 - a * 0.08, Math.sin(w) * 0.75 - 0.35, Math.cos(w) * 0.8).normalize(),
            ),
            new V3(1, 1, 1),
          ),
        ])
      }
    }
    l.push(
      [
        loft(
          [
            [-0.66, 0.2, 0.06],
            [-0.95, 0.1, 0.055],
            [-0.9, 0.1, 0.05],
          ],
          8,
        ),
      ],
      [
        loft(
          [
            [0, 0, 0.055],
            [0.3, 0.02, 0.05],
            [0.6, 0.0, 0.05],
          ],
          8,
        ),
        matriz(-0.86, 0.09, 0.02, -0.9),
      ],
      [e(0.14, 0.08, 0.09), matriz(-0.42, 0.1, 0.56)],
    )
    return funde(l)
  })()

  const escudo = (() => {
    const f = new THREE.Shape()
    f.moveTo(-0.34, 0.92)
    f.lineTo(0.34, 0.92)
    f.quadraticCurveTo(0.42, 0.3, 0, 0)
    f.quadraticCurveTo(-0.42, 0.3, -0.34, 0.92)
    return guardaGeo(extruda(f, 0.1))
  })()
  const lirio = (() => {
    const f = new THREE.Shape()
    f.moveTo(0, 0.78)
    f.quadraticCurveTo(0.12, 0.58, 0.05, 0.42)
    f.quadraticCurveTo(0.16, 0.64, 0.24, 0.54)
    f.quadraticCurveTo(0.22, 0.4, 0.07, 0.36)
    f.lineTo(0.05, 0.3)
    f.quadraticCurveTo(0.03, 0.2, 0, 0.14)
    f.quadraticCurveTo(-0.03, 0.2, -0.05, 0.3)
    f.lineTo(-0.07, 0.36)
    f.quadraticCurveTo(-0.22, 0.4, -0.24, 0.54)
    f.quadraticCurveTo(-0.16, 0.64, -0.05, 0.42)
    f.quadraticCurveTo(-0.12, 0.58, 0, 0.78)
    return guardaGeo(extruda(f, 0.05))
  })()

  for (const s of [-1, 1]) {
    const B = fixa(173, s * 5.9, 0, -s * 0.55)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    P.por(caixaGeo(2.2, 0.4, 2.8), c(0, 0.1, 0))
    P.por(caixaGeo(1.7, 1.2, 2.3), c(0, 0.85, 0))
    P.por(caixaGeo(2, 0.24, 2.6), c(0, 1.55, 0))
    const M = c(0, 1.66, 0.25, -Math.PI / 2, 1.35)
    P.por(leaoP, M, { angulo: 60 })
    P.por(escudo, M.clone().multiply(matriz(0.82, 0.02, 0.2, Math.PI / 2)))
    Ve.por(lirio, M.clone().multiply(matriz(0.89, 0.06, 0.2, Math.PI / 2)))
    reserva(new V3().setFromMatrixPosition(B).x, new V3().setFromMatrixPosition(B).z, 1.8)
  }

  yield
  const LAC = [160, 168.5, 181, 189.5]
  const FL = -2.95

  for (const dd of LAC) {
    const b = fixa(dd, FL, 0)
    const c = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Co.por(guardaGeo(new THREE.TorusGeometry(0.3, 0.022, 7, 30)), c(0, 0.36, 0), { angulo: 80 })
    for (const x of [-0.42, 0.42]) {
      T.por(guardaGeo(new THREE.CylinderGeometry(0.025, 0.035, 0.8, 7)), c(x, 0.34, 0), { angulo: 60 })
    }
    galho(T, new V3(-0.42, 0.72, 0).applyMatrix4(b), new V3(0.42, 0.72, 0).applyMatrix4(b), 0.022, 0.022)
    galho(Co, new V3(0, 0.72, 0).applyMatrix4(b), new V3(0, 0.65, 0).applyMatrix4(b), 0.014, 0.014)
  }

  const ra = canideo(g, tinge("#e08142", "#7a3218"), tinge("#fbf0de", "#bda48a"), tinge("#5a3a34", "#241518"), 1.12, "raposa")
  let dR = 153
  let fase = 0
  let kR = 0
  const voltaR = criaVolta()
  const lobos = (
    [
      [170, -10.6, 1],
      [178, 11, 2],
      [184.5, -11, 3],
    ] as const
  ).map(([dd, l, n]) => ({
    ...canideo(g, tinge("#8b909c", "#3a3d4b"), tinge("#c4c4c4", "#6e6f78"), tinge("#5f6370", "#2a2c38"), 1.55, "lobo"),
    d: dd,
    l,
    n,
    f: 0,
    ant: 0,
    k: 0,
  }))

  vivos.push((t, dt) => {
    if (!g.visible) {
      return
    }
    const alvo = limita(passeio.metroGuia + 3.4, 153, 198)
    const antes = dR
    dR = Math.abs(alvo - dR) > 14 ? alvo : dR + (alvo - dR) * (1 - Math.exp(-dt * 3))
    const v1 = dt ? Math.abs(dR - antes) / Math.max(dt, 0.004) : 0
    const vR = voltaR(dt && Math.abs(dR - antes) < 6 ? (dR - antes) / Math.max(dt, 0.004) : 0, dt)
    kR += (limita(v1 / 2.2) - kR) * (1 - Math.exp(-dt * 6))
    fase += Math.abs(dR - antes) * 4.6
    const lado1 = FL - 6 * faixa(dR, 192, 197)
    const p = noChao(dR, lado1)
    const salto = LAC.reduce((n, x) => {
      const u = (dR - (x - 1.15)) / 2.3
      return u > 0 && u < 1 ? Math.max(n, 4 * u * (1 - u)) : n
    }, 0)
    ra.o.position.set(p.x, p.y + salto * 0.98 + 0.01, p.z)
    const sub = LAC.reduce((n, x) => {
      const u = (dR - (x - 1.15)) / 2.3
      return u > 0 && u < 1 ? 1 - 2 * u : n
    }, 0)
    ra.o.rotation.set(
      0.42 * sub * Math.cos(vR * Math.PI),
      giro(dR) + 0.9 * (1 - vR) * faixa(dR, 191, 195) - vR * Math.PI,
      0,
      "YXZ",
    )
    ra.move(fase, Math.max(kR, salto * 0.8), t)
    for (const q of lobos) {
      const u = suave(faixa(passeio.metroGuia, q.d - 13, q.d - 5))
      const s = Math.sign(q.l)
      const l1 = q.l + s * 6.5 * u
      const w = noChao(q.d + 1.5 * u, l1)
      q.o.position.copy(w)
      q.f += Math.abs(u - q.ant) * 26
      const anda1 = limita((Math.abs(u - q.ant) / Math.max(dt, 0.004)) * 6)
      const vem = u < q.ant - 1e-5 ? 0 : u > q.ant + 1e-5 ? suave(faixa(u, 0, 0.25)) : u < 0.01 ? 0 : q.k
      q.ant = u
      q.k += (vem - q.k) * (dt ? 1 - Math.exp(-dt * 7) : 1)
      q.o.rotation.y = giro(q.d) + s * (Math.PI / 2) * (1 - 2 * q.k)
      q.move(q.f, anda1, t + q.n)
    }
  })

  for (const k of [P, T, Co, Ve, C1]) {
    k.fecha(g)
    yield
  }
  yield
}
