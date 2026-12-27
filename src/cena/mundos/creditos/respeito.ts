import * as THREE from "three"
import { VOLTA_D } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Volta } from "./volta"
import type { Totens } from "../kant/totens"
import { faixa, suave } from "../../../util/conta"

export function montaRespeito(
  cenario: Base & Terreno & Pecas & Totens & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros & Volta,
) {
  const {
    passeio,
    calmo,
    extruda,
    emPe0,
    matriz,
    V3,
    M4,
    punhado,
    guardaGeo,
    caixaGeo,
    tinge,
    escuro,
    escuroL,
    vivos,
    tronco2,
    copaG,
    loft,
    lateS,
    fv,
    Ru,
    Es,
    fv0,
    T,
    C4,
    C5,
    FAIXAS,
    g,
  } = cenario
  const M = fv(119, 0, 0)
  const em = (...a: Parameters<typeof matriz>) => M.clone().multiply(matriz(...a))
  for (const s of [-1, 1]) {
    Ru.por(guardaGeo(new THREE.CylinderGeometry(0.2, 0.24, 4.9, 16)), em(s * 2.75, 2.4, 0, 0, 1, 0, s * 0.045), { angulo: 60 })
    Es.por(guardaGeo(new THREE.CylinderGeometry(0.29, 0.32, 0.5, 16)), em(s * 2.87, 0.22, 0), { angulo: 60 })
  }
  Ru.por(caixaGeo(6.1, 0.3, 0.28), em(0, 3.75, 0))
  Ru.por(caixaGeo(0.4, 0.8, 0.16), em(0, 4.3, 0))

  {
    const s = new THREE.Shape()
    s.moveTo(-3.9, 0.34)
    s.quadraticCurveTo(0, -0.12, 3.9, 0.34)
    s.lineTo(4.15, 0.86)
    s.quadraticCurveTo(0, 0.36, -4.15, 0.86)
    s.closePath()
    Ru.por(guardaGeo(extruda(s, 0.42)), em(0, 4.72, 0))
    const u = new THREE.Shape()
    u.moveTo(-4.15, 0.86)
    u.quadraticCurveTo(0, 0.36, 4.15, 0.86)
    u.lineTo(4.25, 1.06)
    u.quadraticCurveTo(0, 0.56, -4.25, 1.06)
    u.closePath()
    Es.por(guardaGeo(extruda(u, 0.6)), em(0, 4.72, 0))
  }

  {
    const p = new V3().setFromMatrixPosition(fv0(147, 4.6, 0))
    const topo = tronco2(T, p, 3, 0.2, 0.9)
    for (let k = 0; k < 15; k++) {
      const a = k * 2.4
      const q = 1.75 * Math.sqrt((k + 1) / 15)
      const c = new V3(topo.x + Math.cos(a) * q, topo.y + 0.5 * Math.sin(k * 1.7) + 0.35, topo.z + Math.sin(a) * q)
      ;[C4, C4, C5][k % 3].por(copaG[k % 4], matriz(c.x, c.y, c.z, k * 1.3, 0.62 + (k % 3) * 0.12), { peso: () => 0.08 })
    }
  }

  const dobok = tinge("#fbf7ec", "#a9a39a")
  const curvas: { o: THREE.Group; c: THREE.Group; b: THREE.Group }[] = []

  const PARES = [
    {
      v0: 144.3,
      ry: Math.PI + 0.2,
      ela: true,
      e: 1.04,
      pele: ["#f7d6b8", "#b57a5e"],
      fio: ["#e06a34", "#8f2f1c"],
      faixa1: FAIXAS[3],
    },
    {
      v0: 146.7,
      ry: 0.06,
      ela: false,
      e: 1.14,
      pele: ["#f6d3b4", "#ad7358"],
      fio: ["#5a3a28", "#22130f"],
      faixa1: ["#8f5c38", "#43251a"],
    },
  ] as {
    v0: number
    ry: number
    ela: boolean
    e: number
    pele: [string, string]
    fio: [string, string]
    faixa1: [string, string]
  }[]

  PARES.forEach(({ v0, ry, ela, e, pele: pl, fio: fi, faixa1 }) => {
    const o = new THREE.Group()
    const cima = new THREE.Group()
    const cinta = new THREE.Group()
    const Fx2 = punhado(...tinge(...faixa1))
    const D = punhado(...dobok)
    const U = punhado(...dobok)
    const U2 = punhado(...dobok)
    const Pl = punhado(...tinge(...pl))
    const PlB = punhado(...tinge(...pl))
    const Cb = punhado(...tinge(...fi))
    const Lp = punhado(escuro, escuroL)
    const Fx = punhado(...tinge(...faixa1))
    o.applyMatrix4(emPe0 ? fv0(v0 + 0.7, -3.8, 0, ry, e * 1.14) : fv0(v0, -4.3, 0, ry, e))
    for (const q of [-1, 1]) {
      D.por(
        lateS(
          [
            [0.105, 0.06],
            [0.1, 0.3],
            [0.115, 0.6],
            [0.125, 0.9],
            [0, 0.93],
          ],
          18,
        ),
        matriz(q * 0.105, 0, 0),
        { angulo: 70 },
      )
      PlB.por(guardaGeo(new THREE.SphereGeometry(0.07, 12, 9).scale(0.8, 0.55, 1.5)), matriz(q * 0.105, 0.04, 0.035), {
        angulo: 90,
      })
    }
    const lg = ela ? 0.92 : 1.08
    U.por(
      guardaGeo(
        lateS(
          [
            [0.15, -0.1],
            [0.19, -0.02],
            [0.2, 0.12],
            [0.225, 0.36],
            [0.2, 0.5],
            [0.08, 0.57],
            [0, 0.575],
          ],
          26,
        )
          .clone()
          .scale(lg, 1, 0.72 * lg),
      ),
      new M4(),
      { angulo: 90 },
    )
    U2.por(
      guardaGeo(
        lateS(
          [
            [0.24, -0.16],
            [0.222, -0.04],
            [0.208, 0.05],
            [0.17, 0.09],
            [0, 0.1],
          ],
          26,
        )
          .clone()
          .scale(lg, 1, 0.74 * lg),
      ),
      new M4(),
      { angulo: 70 },
    )
    Fx.por(guardaGeo(new THREE.CylinderGeometry(0.222 * lg, 0.226 * lg, 0.065, 26).scale(1, 1, 0.76)), matriz(0, 0.03, 0), {
      angulo: 60,
    })
    for (const q of [-1, 1]) {
      Fx.por(caixaGeo(0.05, 0.24, 0.016), matriz(q * 0.05, -0.1, 0.184 * lg, 0, 1, 0, q * 0.22))
    }
    Fx.por(guardaGeo(new THREE.SphereGeometry(0.035, 10, 8)), matriz(0, 0.03, 0.18 * lg), { angulo: 90 })
    for (const q of [-1, 1]) {
      Lp.por(caixaGeo(0.022, 0.4, 0.01), matriz(q * 0.058, 0.33, 0.157 * lg, 0, 1, -0.05, q * 0.3))
      U.por(
        loft(
          [
            [0, 0, 0.075],
            [0.035, -0.22, 0.066],
            [0.03, -0.45, 0.07],
            [0.03, -0.5, 0.02],
          ],
          10,
        ),
        matriz(q * 0.235 * lg, 0.47, 0.02, q > 0 ? 0 : Math.PI),
        { angulo: 80 },
      )
      Pl.por(guardaGeo(new THREE.SphereGeometry(0.046, 12, 9).scale(0.8, 1.3, 1)), matriz(q * 0.266 * lg, -0.06, 0.02), {
        angulo: 90,
      })
    }
    Pl.por(guardaGeo(new THREE.CylinderGeometry(0.055 * lg, 0.065 * lg, 0.14, 12)), matriz(0, 0.61, 0), { angulo: 80 })
    Pl.por(guardaGeo(new THREE.SphereGeometry(0.135, 22, 16).scale(0.9, 1.15, 0.96)), matriz(0, 0.78, 0.015), { angulo: 90 })
    Pl.por(guardaGeo(new THREE.SphereGeometry(0.018, 10, 8).scale(0.8, 1.1, 1)), matriz(0, 0.748, 0.143), { angulo: 90 })
    for (const q of [-1, 1]) {
      Pl.por(guardaGeo(new THREE.SphereGeometry(0.026, 10, 8).scale(0.5, 1, 0.8)), matriz(q * 0.122, 0.765, 0.01), { angulo: 90 })
      Lp.por(guardaGeo(new THREE.SphereGeometry(0.0155, 10, 8)), matriz(q * 0.046, 0.782, 0.135), { angulo: 90 })
    }
    if (ela) {
      Cb.por(
        guardaGeo(new THREE.SphereGeometry(0.149, 28, 18, 0, 7, 0, 1.92).scale(0.93, 1.13, 1)),
        matriz(0, 0.793, -0.02, 0, 1, -0.66),
        { angulo: 90 },
      )
      for (const q of [-1, 1]) {
        Cb.por(
          loft(
            [
              [0, 0.07, 0.03, 0.045],
              [q * 0.012, 0, 0.022, 0.04],
              [q * 0.008, -0.07, 0.006],
            ],
            9,
          ),
          matriz(q * 0.118, 0.8, 0.035),
          { angulo: 90 },
        )
      }
      Cb.por(guardaGeo(new THREE.SphereGeometry(0.05, 14, 10)), matriz(0, 0.82, -0.168), { angulo: 90 })
      Fx2.por(guardaGeo(new THREE.TorusGeometry(0.034, 0.013, 8, 16)), matriz(0, 0.795, -0.198, 0, 1, 1.1), { angulo: 90 })
      Cb.por(
        loft(
          [
            [0, 0.02, 0.028, 0.026],
            [0.004, -0.08, 0.062, 0.046],
            [-0.006, -0.22, 0.074, 0.05],
            [0.008, -0.36, 0.056, 0.038],
            [0.02, -0.46, 0.026, 0.02],
            [0.028, -0.51, 0.004],
          ],
          14,
        ),
        matriz(0, 0.785, -0.212),
        { angulo: 90 },
      )
    } else {
      Cb.por(
        guardaGeo(new THREE.SphereGeometry(0.146, 28, 18, 0, 7, 0, 1.8).scale(0.94, 1.14, 1)),
        matriz(0, 0.797, -0.018, 0, 1, -0.6),
        { angulo: 90 },
      )
      for (let k = 0; k < 5; k++) {
        Cb.por(
          guardaGeo(new THREE.SphereGeometry(0.042, 12, 9).scale(1.1, 0.8, 1)),
          matriz(
            -0.066 + k * 0.033,
            0.912 + 0.012 * Math.sin(k * 1.9) - 0.006 * Math.abs(k - 2),
            0.068 - 0.012 * Math.abs(k - 2),
          ),
          { angulo: 90 },
        )
      }
      Cb.por(
        guardaGeo(new THREE.SphereGeometry(0.145, 26, 14, 0.12, Math.PI - 0.24, 1.86, 1.0).scale(0.9, 1.13, 0.98)),
        matriz(0, 0.78, 0.017),
        { angulo: 90 },
      )
      for (const q of [-1, 1]) {
        Cb.por(
          guardaGeo(new THREE.CapsuleGeometry(0.011, 0.036, 4, 8).rotateZ(Math.PI / 2)),
          matriz(q * 0.023, 0.728, 0.148, q * 0.2, 1, 0, q * -0.3),
          { angulo: 90 },
        )
        Cb.por(
          loft(
            [
              [0, 0.05, 0.012, 0.024],
              [0, -0.03, 0.014, 0.03],
              [0, -0.07, 0.006],
            ],
            8,
          ),
          matriz(q * 0.12, 0.768, 0.04),
          { angulo: 90 },
        )
      }
    }
    cima.position.y = cinta.position.y = 0.93
    for (const k of [U, Pl, Cb, Lp, Fx2]) {
      k.fecha(cima)
    }
    for (const k of [U2, Fx]) {
      k.fecha(cinta)
    }
    D.fecha(o)
    PlB.fecha(o)
    o.add(cima, cinta)
    g.add(o)
    curvas.push({ o, c: cima, b: cinta })
  })

  let vezC = 0
  let relC = 9

  vivos.push((_t, dt) => {
    if (!g.visible) {
      return void ((vezC = 0), (relC = 9))
    }
    const q = passeio.volteia ? passeio.andadoGuia - VOLTA_D : 0
    const z0 = q > (emPe0 ? 139.6 : 142.4) ? 2 : q > 128.6 ? 1 : 0
    if (z0 !== vezC) {
      if (z0 > vezC) {
        relC = 0
      }
      vezC = z0
    }
    relC += dt
    const c = calmo.matches ? (vezC ? 2.6 : 9) : relC
    curvas.forEach((k, i) => {
      const s = i * 0.5
      const u = suave(faixa(c, 0.4 + s, 1.7 + s)) * (1 - suave(faixa(c, 3.1 + s, 4.6 + s)))
      k.c.rotation.x = 0.72 * u
      k.c.position.z = -0.07 * u
      k.b.rotation.x = 0.2 * u
      k.b.position.z = -0.05 * u
    })
  })
}
