import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Ovelhas } from "../../base/ovelhas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { QuatroPatas } from "../../base/quatroPatas"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, limita, mix, suave } from "../../../util/conta"

export function* montaDeserto(
  cenario: Base &
    Terreno &
    Materiais &
    Pecas &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Moldes &
    Ovelhas &
    QuatroPatas &
    Letreiros,
) {
  const {
    passeio,
    calmo,
    relevo,
    poe,
    uniformes,
    extruda,
    matriz,
    V3,
    reserva,
    M4,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    criaVolta,
    vivos,
    voltaCurta,
    fixa,
    acasoPlantas,
    suaviza,
    funde,
    loft,
    ouro,
    ouroL,
    punhadoPedra,
    tingeB,
    rocha,
    sombraOv,
    sombraOvM,
    paraEla,
    poePernas,
    andaPernas,
    lateG,
    escrito,
  } = cenario
  const g = lugarNovo(116, 268)
  const Ju = punhado(...tinge("#b8533f", "#4e1a22"))
  const Az = punhado(...tinge("#5c7f96", "#27394e"))
  const P = punhadoPedra()
  const Es = punhado(escuro, escuroL)

  const pe2 =
    (Punhado: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial]) =>
    (x: THREE.BufferGeometry, ang = 60) =>
      poe(x, Punhado[0], Punhado[1], ang)
  const corCa = tingeB("#d6a067", "#7a4632")
  const corPe = tingeB("#a86a42", "#5a2e24")
  const corJu = tinge("#b8533f", "#4e1a22")
  const corAz = tinge("#5c7f96", "#27394e")
  const corCl = tinge("#efdfc0", "#9a7c6c")
  const corEs = tinge("#46303a", "#241722")
  const ca = pe2(corCa)
  const pe3 = pe2(corPe)
  const ju = pe2(corJu)
  const az2 = pe2(corAz)
  const cl = pe2(corCl)
  const es2 = pe2(corEs)

  const saco = lateG(
    suaviza(
      [
        [0, 0, 0],
        [0.42, 0.05, 0],
        [0.52, 0.35, 0],
        [0.42, 0.72, 0],
        [0.16, 0.86, 0],
        [0.26, 1, 0],
        [0, 1.02, 0],
      ],
      4,
    ),
    28,
  )
  const caixa = caixaGeo(0.75, 0.42, 0.55)

  const tronco3 = funde([
    [
      loft(
        [
          [-1.12, 1.62, 0.05],
          [-1.02, 1.6, 0.25, 0.22],
          [-0.7, 1.6, 0.4, 0.36],
          [-0.2, 1.56, 0.47, 0.42],
          [0.3, 1.58, 0.48, 0.41],
          [0.72, 1.62, 0.4, 0.33],
          [1, 1.66, 0.26, 0.22],
          [1.12, 1.68, 0.05],
        ],
        18,
      ),
    ],
    ...[-0.58, 0.46].map(
      (x) =>
        [
          loft(
            [
              [x, 1.7, 0.44, 0.33],
              [x - 0.01, 1.95, 0.39, 0.28],
              [x - 0.02, 2.17, 0.31, 0.22],
              [x - 0.04, 2.34, 0.21, 0.16],
              [x - 0.06, 2.44, 0.1, 0.09],
              [x - 0.07, 2.48, 0.01],
            ],
            18,
          ),
        ] as [THREE.BufferGeometry],
    ),
  ])

  const tufos = funde(
    [-0.58, 0.46].flatMap((x) =>
      Array.from(
        { length: 7 },
        (_, k) =>
          [
            loft(
              [
                [0, 0, 0.09, 0.07],
                [-0.05, 0.14, 0.055],
                [-0.13, 0.22, 0.004],
              ],
              6,
            ),
            matriz(x - 0.05 + 0.14 * Math.cos(k * 0.9), 2.3 + 0.08 * Math.sin(k * 2), 0.1 * Math.sin(k * 0.9), k * 0.9),
          ] as [THREE.BufferGeometry, THREE.Matrix4],
      ),
    ),
  )

  const pesco = loft(
    [
      [-0.18, -0.02, 0.3, 0.24],
      [0.12, -0.26, 0.24, 0.18],
      [0.42, -0.24, 0.19, 0.15],
      [0.62, 0.05, 0.155, 0.12],
      [0.69, 0.42, 0.13, 0.1],
      [0.74, 0.72, 0.12, 0.1],
      [0.78, 0.86, 0.05],
    ],
    16,
  )
  const barba = funde(
    Array.from({ length: 11 }, (_, k) => {
      const u = k / 10
      return [
        loft(
          [
            [0, 0, 0.075, 0.09],
            [0.03, -0.15, 0.05, 0.06],
            [-0.02, -0.29, 0.004],
          ],
          6,
        ),
        matriz(mix(0.02, 0.62, u), mix(-0.36, 0.02, u * u) - 0.08 * Math.sin(u * Math.PI), (k % 2 ? 1 : -1) * 0.05),
      ] as [THREE.BufferGeometry, THREE.Matrix4]
    }),
  )

  const cabCa = loft(
    [
      [-0.17, 0.05, 0.05],
      [-0.1, 0.05, 0.14, 0.12],
      [0.08, 0.05, 0.155, 0.13],
      [0.28, -0.01, 0.125, 0.105],
      [0.46, -0.07, 0.115, 0.1],
      [0.58, -0.11, 0.1, 0.09],
      [0.65, -0.14, 0.03],
    ],
    16,
  )
  const queixo = loft(
    [
      [0.02, 0, 0.07, 0.07],
      [0.22, -0.03, 0.065, 0.07],
      [0.4, -0.04, 0.07, 0.07],
      [0.5, -0.06, 0.02],
    ],
    10,
  )
  const oreC = loft(
    [
      [0, 0, 0.03, 0.045],
      [-0.03, 0.09, 0.035, 0.055],
      [-0.05, 0.17, 0.004],
    ],
    7,
  )
  const palp = loft(
    [
      [-0.07, 0, 0.02, 0.03],
      [0, 0.035, 0.032, 0.05],
      [0.08, 0, 0.012],
    ],
    8,
  )

  const coxaC = [
    loft(
      [
        [0.02, 0.36, 0.03],
        [0.02, 0.27, 0.15, 0.09],
        [0.02, 0, 0.2, 0.13],
        [0, -0.35, 0.125, 0.1],
        [0, -0.66, 0.085, 0.08],
        [0, -0.74, 0.1, 0.09],
        [0, -0.8, 0.03],
      ],
      12,
    ),
    loft(
      [
        [-0.04, 0.36, 0.03],
        [-0.03, 0.27, 0.18, 0.09],
        [0, 0, 0.26, 0.14],
        [-0.02, -0.35, 0.14, 0.1],
        [0, -0.66, 0.08, 0.075],
        [0, -0.74, 0.092, 0.085],
        [0, -0.8, 0.03],
      ],
      12,
    ),
  ]
  const canelaC = [0, 1].map(() =>
    loft(
      [
        [0, 0.04, 0.085, 0.08],
        [0, -0.14, 0.062],
        [0, -0.42, 0.055],
        [0.01, -0.6, 0.07, 0.066],
        [0.05, -0.68, 0.13, 0.12],
        [0.07, -0.73, 0.135, 0.125],
        [0.07, -0.745, 0.02],
      ],
      12,
    ),
  )

  const camelo = (e: number) => {
    const o = new THREE.Group()
    const corpo = new THREE.Group()
    const pes = new THREE.Group()
    const cab = new THREE.Group()
    const qx = new THREE.Group()
    const rab = new THREE.Group()
    const carga = new THREE.Group()
    corpo.add(ca(tronco3), pe3(tufos))
    pes.position.set(0.98, 1.64, 0)
    pes.add(ca(pesco), pe3(barba))
    cab.position.set(0.74, 0.86, 0)
    pes.add(cab)
    corpo.add(pes)
    cab.add(ca(cabCa))
    const topete = pe3(
      funde(
        [0, 1, 2, 3].map(
          (k) =>
            [
              loft(
                [
                  [0, 0, 0.05],
                  [0.07, 0.07, 0.04],
                  [0.15, 0.03, 0.004],
                ],
                6,
              ),
              matriz(-0.06 + k * 0.03, 0.17, (k - 1.5) * 0.05, (k - 1.5) * 0.5),
            ] as [THREE.BufferGeometry, THREE.Matrix4],
        ),
      ),
    )
    cab.add(topete)
    qx.position.set(0.1, -0.08, 0)
    qx.add(ca(queixo))
    cab.add(qx)
    const ores = [-1, 1].map((s) => {
      const q = ca(oreC)
      q.position.set(-0.07, 0.14, s * 0.1)
      q.rotation.set(s * 0.55, 0, 0.2)
      cab.add(q)
      const ol = es2(guardaGeo(new THREE.SphereGeometry(0.034, 12, 9)), 90)
      ol.position.set(0.14, 0.085, s * 0.122)
      const pl = ca(palp)
      pl.position.set(0.14, 0.11, s * 0.118)
      const na = es2(guardaGeo(new THREE.SphereGeometry(0.02, 8, 6).scale(1.6, 0.6, 0.6)), 90)
      na.position.set(0.56, -0.06, s * 0.07)
      cab.add(ol, pl, na)
      return q
    })
    rab.position.set(-1.08, 1.68, 0)
    rab.add(
      ca(
        loft(
          [
            [0, 0, 0.045],
            [-0.1, -0.3, 0.035],
            [-0.12, -0.62, 0.028],
            [-0.12, -0.68, 0.01],
          ],
          8,
        ),
      ),
      pe3(
        loft(
          [
            [-0.12, -0.6, 0.03],
            [-0.13, -0.76, 0.065],
            [-0.12, -0.92, 0.004],
          ],
          8,
        ),
      ),
    )
    corpo.add(rab)

    carga.position.set(-0.06, 1.95, 0)
    const manta = ju(
      guardaGeo(
        new THREE.CylinderGeometry(0.5, 0.56, 0.74, 20, 1, true, Math.PI * 0.08, Math.PI * 0.84)
          .rotateZ(Math.PI / 2)
          .rotateX(-Math.PI / 2),
      ),
    )
    manta.position.y = -0.36
    carga.add(manta)
    for (const s of [-1, 1]) {
      const a = az2(saco)
      const b = ju(saco)
      a.position.set(-0.24, -0.92, s * 0.62)
      a.scale.setScalar(0.72)
      b.position.set(0.24, -0.84, s * 0.6)
      b.scale.setScalar(0.62)
      carga.add(a, b)
    }
    ;(
      [
        [cl, 0.02, 0.36, 0.08, 0.9],
        [az2, -0.03, 0.72, -0.18, 0.78],
        [ju, 0.03, 1.02, 0.3, 0.62],
      ] as const
    ).forEach(([f, x, y, ry, k]) => {
      const q = f(caixa)
      q.position.set(x, y, 0)
      q.rotation.y = ry
      q.scale.setScalar(k)
      carga.add(q)
    })
    corpo.add(carga)
    const pernas = poePernas(o, coxaC, canelaC, corCa[0], corCa[1], [0.72, -0.72], 1.46, 0.2, 0.72, [
      [0.03, -0.04],
      [-0.05, 0.06],
    ])
    const chao = new THREE.Mesh(sombraOv, sombraOvM)
    chao.position.y = 0.04
    chao.scale.set(1.5, 1, 0.8)
    o.add(corpo, chao)
    o.scale.setScalar(e)
    o.userData.quem = "camelo"
    g.add(o)
    let vira = 0
    let sopra = 0
    return {
      o,
      move(fase: number, anda: number, olha: number, lado: number, t: number, dt: number) {
        const w = fase * Math.PI * 2
        const kk = 1 - Math.exp(-dt * 1.8)
        vira += (olha * limita(lado, -1.1, 1.1) - vira) * kk
        sopra += (anda - sopra) * kk
        andaPernas(pernas, fase, anda, 0.33, 0.75)
        corpo.position.y = 0.022 * anda * Math.sin(w * 2)
        corpo.rotation.set(0.035 * anda * Math.sin(w), 0, 0.02 * anda * Math.sin(w * 2 + 0.6))
        carga.rotation.set(0.05 * anda * Math.sin(w - 0.8), 0, 0.025 * anda * Math.sin(w * 2 - 0.5))
        pes.rotation.set(
          0,
          vira * 0.55,
          0.07 * anda * Math.sin(w * 2 + 1.2) - 0.05 + 0.035 * Math.sin(t * 0.5) * (1 - anda),
          "YXZ",
        )
        cab.rotation.set(0, vira * 0.6, -0.12 - 0.07 * anda * Math.sin(w * 2 + 1.7) + 0.05 * olha, "YXZ")
        const mas = faixa(Math.sin(t * 0.37), -0.35, 0.1)
        qx.position.z = 0.022 * Math.sin(t * 5) * mas
        qx.rotation.z = -0.07 - 0.07 * (0.5 + 0.5 * Math.cos(t * 5)) * mas
        ores.forEach((q, i) => {
          const u = (t * 0.17 + i * 0.43) % 1
          q.rotation.z = 0.2 + (u < 0.06 ? 0.6 * Math.sin((u / 0.06) * Math.PI * 2) : 0)
        })
        rab.rotation.set(0.3 * Math.sin(t * 1.4 + 1) * faixa(Math.sin(t * 0.6), -0.2, 0.5), 0, -0.08 * anda)
      },
    }
  }

  {
    const pt = new V3()
    const car = [
      [156.5, -6.2, 1.5, 11, 0],
      [148.5, -6.9, 1.32, 11.5, 1.3],
      [160, 9.4, 1.4, 9, 2.4],
    ].map(([a, l, e, vai, f]) => ({ ...camelo(e), a, l, e, vai, f, dd: NaN, v: 0, fase: f, vira3: criaVolta(2.2) }))
    vivos.push((t, dt0) => {
      if (!g.visible) {
        return
      }
      const dt = calmo.matches ? 0 : dt0
      car.forEach((c, i) => {
        const quer =
          c.a + c.vai * faixa(passeio.metro, 128 + i * 2, 176 + i * 2) * 0.72 + c.vai * 0.28 * limita((passeio.metro - 128) / 48)
        if (Number.isNaN(c.dd)) {
          c.dd = quer
        }
        const falta = quer - c.dd
        const v0 =
          falta > 0.03 ? Math.min(1.15, falta * 1.4) : falta < (c.v < -0.1 ? -0.1 : -0.8) ? Math.max(-2.4, falta * 1.4) : 0
        c.v += (v0 - c.v) * (dt ? 1 - Math.exp(-dt * 2.5) : 1)
        if (dt) {
          c.dd += c.v * dt
          c.fase += (Math.abs(c.v) * dt) / (1.48 * c.e)
        } else {
          c.dd = quer
          c.v = 0
        }
        const l = c.l + 0.25 * Math.sin(c.dd * 0.5 + c.f)
        lugar(c.dd, l, 0, c.o.position)
        lugar(c.dd + 0.8, c.l + 0.25 * Math.sin((c.dd + 0.8) * 0.5 + c.f), 0, pt)
        c.o.rotation.y = Math.atan2(-(pt.z - c.o.position.z), pt.x - c.o.position.x) + c.vira3(c.v, dt) * Math.PI * Math.sign(c.l)
        c.o.position.y = relevo(c.o.position.x, c.o.position.z) - 0.03
        const perto = 1 - faixa(c.o.position.distanceTo(passeio.andante.position), 6.5 + i, 10 + i)
        c.move(c.fase, limita(Math.abs(c.v) / 0.5), perto, perto > 0.02 ? paraEla(c.o) : 0, t + c.f * 3, dt)
      })
    })
  }

  const corLe = tingeB("#e3a54f", "#8a4526")
  const corJb = tingeB("#a94a34", "#4e1c20")
  const corJ2 = tingeB("#c96b3c", "#6a2a22")
  const le = pe2(corLe)
  const jb = pe2(corJb)
  const jb2 = pe2(corJ2)
  for (const [a, b, l, r1] of [
    [146, 169, -6.5, 2],
    [158, 171, 9.4, 1.9],
    [179, 197, 4.7, 1.9],
  ]) {
    for (let q = a; q < b; q++) {
      const p = lugar(q, l, 0)
      reserva(p.x, p.z, r1)
    }
  }

  const leao = (() => {
    const o = new THREE.Group()
    const corpo = new THREE.Group()
    const pes = new THREE.Group()
    const cab = new THREE.Group()
    const qx = new THREE.Group()
    corpo.add(
      le(
        loft(
          [
            [-0.98, 1.02, 0.05],
            [-0.9, 1.02, 0.23, 0.2],
            [-0.62, 1, 0.31, 0.25],
            [-0.2, 0.97, 0.275, 0.235],
            [0.2, 0.99, 0.32, 0.27],
            [0.55, 1.05, 0.38, 0.3],
            [0.82, 1.14, 0.33, 0.26],
            [0.98, 1.2, 0.06],
          ],
          20,
        ),
      ),
    )
    const mecha = (a: number, b: number) =>
      loft(
        [
          [0, 0, 0.1 * b, 0.075 * b],
          [0.02, 0.2 * a, 0.115 * b, 0.07 * b],
          [-0.05, 0.42 * a, 0.07 * b, 0.045 * b],
          [-0.17, 0.6 * a, 0.004],
        ],
        7,
      )
    const anel = (n: number, r0: number, a: number, b: number, deita: number, f: number) =>
      funde(
        Array.from({ length: n }, (_, k) => {
          const an = ((k + f) / n) * Math.PI * 2
          const baixo = Math.max(0, -Math.cos(an))
          return [
            mecha(a * (1 + 0.28 * baixo + 0.1 * Math.sin(k * 2.7)), b),
            new M4().makeRotationX(an).multiply(matriz(0, r0, 0, 0, 1, 0, deita + 0.12 * Math.sin(k * 1.9))),
          ] as [THREE.BufferGeometry, THREE.Matrix4]
        }),
      )
    pes.position.set(0.72, 1.24, 0)
    corpo.add(pes)
    pes.add(
      le(
        loft(
          [
            [-0.25, -0.1, 0.3, 0.25],
            [0.05, 0.06, 0.27, 0.23],
            [0.3, 0.22, 0.2, 0.18],
            [0.42, 0.28, 0.04],
          ],
          14,
        ),
      ),
    )

    const camadasJ = (
      [
        [jb, 18, 0.2, 1.02, 1.3, 1.12, -0.14, 0.02],
        [jb2, 17, 0.21, 0.88, 1.15, 0.86, 0.06, 0.13],
        [jb, 16, 0.2, 0.72, 1, 0.55, 0.22, 0.22],
      ] as const
    ).map(([f, n, r0, a, b, deita, x, y], i) => {
      const h = new THREE.Group()
      h.position.set(x, y, 0)
      h.rotation.z = 0.45
      h.add(f(anel(n, r0, a, b, deita, i * 0.5), 70))
      pes.add(h)
      return h
    })
    cab.position.set(0.36, 0.3, 0)
    pes.add(cab)
    const orla = new THREE.Group()
    orla.position.set(0.02, 0.02, 0)
    orla.add(jb2(anel(15, 0.17, 0.46, 0.8, 0.2, 0), 70))
    cab.add(orla)
    cab.add(
      le(
        loft(
          [
            [-0.12, 0.03, 0.06],
            [-0.05, 0.04, 0.2, 0.19],
            [0.1, 0.03, 0.215, 0.2],
            [0.22, -0.01, 0.175, 0.165],
            [0.32, -0.05, 0.125, 0.135],
            [0.43, -0.07, 0.115, 0.128],
            [0.49, -0.08, 0.03],
          ],
          18,
        ),
      ),
    )
    const foc = cl(
      funde(
        [-1, 1].map(
          (s) =>
            [guardaGeo(new THREE.SphereGeometry(0.082, 16, 12).scale(1.05, 0.72, 0.95)), matriz(0.42, -0.115, s * 0.058)] as [
              THREE.BufferGeometry,
              THREE.Matrix4,
            ],
        ),
      ),
      90,
    )
    const nar = es2(
      loft(
        [
          [0, 0.035, 0.012, 0.03],
          [0.02, 0.01, 0.034, 0.062],
          [0.02, -0.03, 0.018, 0.022],
          [0.01, -0.05, 0.004],
        ],
        9,
      ),
      80,
    )
    nar.position.set(0.475, -0.025, 0)
    cab.add(foc, nar)
    for (const s of [-1, 1]) {
      const or2 = le(guardaGeo(new THREE.SphereGeometry(0.085, 14, 10).scale(0.5, 1, 0.9)))
      const ol = es2(guardaGeo(new THREE.SphereGeometry(0.03, 12, 9).scale(0.6, 0.9, 1)), 90)
      const so = es2(
        loft(
          [
            [0, 0, 0.012],
            [0.02, 0.012, 0.016, 0.05],
            [0, 0.02, 0.006],
          ],
          6,
        ),
        90,
      )
      or2.position.set(-0.03, 0.225, s * 0.15)
      ol.position.set(0.262, 0.045, s * 0.105)
      so.position.set(0.255, 0.085, s * 0.1)
      cab.add(or2, ol, so)
    }
    qx.position.set(0.16, -0.12, 0)
    qx.add(
      cl(
        loft(
          [
            [0, 0, 0.08, 0.1],
            [0.14, -0.015, 0.07, 0.095],
            [0.25, -0.02, 0.055, 0.075],
            [0.31, -0.01, 0.015],
          ],
          10,
        ),
      ),
      Object.assign(
        jb(
          loft(
            [
              [0.16, -0.05, 0.06],
              [0.13, -0.18, 0.05],
              [0.06, -0.3, 0.004],
            ],
            7,
          ),
        ),
      ),
    )
    const gar = ju(guardaGeo(new THREE.SphereGeometry(0.075, 14, 10).scale(1.5, 0.35, 0.95)), 90)
    gar.position.set(0.16, 0.045, 0)
    qx.add(gar)
    cab.add(qx)
    const dentes = cl(
      funde(
        [-1, 1].map(
          (s) =>
            [guardaGeo(new THREE.ConeGeometry(0.016, 0.075, 7)), matriz(0.4, -0.185, s * 0.06, 0, 1, Math.PI)] as [
              THREE.BufferGeometry,
              THREE.Matrix4,
            ],
        ),
      ),
      90,
    )
    cab.add(dentes)
    const cima = [
      loft(
        [
          [0, 0.28, 0.03],
          [0, 0.18, 0.14, 0.08],
          [0.01, -0.02, 0.17, 0.12],
          [0, -0.26, 0.105, 0.09],
          [0, -0.46, 0.085, 0.078],
          [0, -0.52, 0.03],
        ],
        12,
      ),
      loft(
        [
          [-0.02, 0.32, 0.03],
          [-0.02, 0.22, 0.17, 0.08],
          [0.02, 0, 0.24, 0.13],
          [0.03, -0.24, 0.14, 0.1],
          [0, -0.44, 0.08, 0.072],
          [0, -0.5, 0.03],
        ],
        12,
      ),
    ]
    const pata = (r1: number) =>
      loft(
        [
          [0, 0.04, 0.082, 0.075],
          [0, -0.16, r1, r1],
          [0.005, -0.34, r1 * 0.95, r1],
          [0.03, -0.42, 0.085, 0.09],
          [0.09, -0.455, 0.1, 0.11],
          [0.15, -0.49, 0.07, 0.1],
          [0.19, -0.5, 0.02],
        ],
        12,
      )
    const pernas = poePernas(o, cima, [pata(0.062), pata(0.054)], corLe[0], corLe[1], [0.6, -0.68], 0.98, 0.17, 0.48, [
      [0.02, -0.04],
      [0.32, -0.5],
    ])
    const elos: THREE.Group[] = []
    let pai: THREE.Object3D = corpo
    for (let k = 0; k < 6; k++) {
      const q = new THREE.Group()
      q.position.set(k ? -0.2 : -0.93, k ? 0 : 1.08, 0)
      q.add(
        k < 5
          ? le(
              loft(
                [
                  [0.02, 0, 0.044 - k * 0.004],
                  [-0.1, 0, 0.041 - k * 0.004],
                  [-0.21, 0, 0.037 - k * 0.004],
                ],
                7,
              ),
              80,
            )
          : jb(
              loft(
                [
                  [0.02, 0, 0.03],
                  [-0.09, 0, 0.085],
                  [-0.2, 0, 0.06],
                  [-0.3, 0, 0.004],
                ],
                9,
              ),
            ),
      )
      pai.add(q)
      elos.push(q)
      pai = q
    }
    const chao = new THREE.Mesh(sombraOv, sombraOvM)
    chao.position.y = 0.04
    chao.scale.set(1.35, 1, 0.75)
    o.add(corpo, chao)
    o.scale.setScalar(1.62)
    o.userData.quem = "leao"
    g.add(o)
    let vira = 0
    let sobe = 0
    return {
      o,
      move(fase: number, anda: number, ruge: number, olha: number, lado: number, t: number, dt: number) {
        const w = fase * Math.PI * 2
        const kk = 1 - Math.exp(-dt * 2.6)
        vira += (olha * limita(lado, -1, 1) - vira) * kk
        sobe += (ruge - sobe) * (dt ? 1 - Math.exp(-dt * 4.5) : 1)
        const tr = sobe * Math.sin(t * 34) * 0.012
        andaPernas(pernas, fase, anda, 0.36, 0.8)
        corpo.position.y = 0.018 * anda * Math.sin(w * 2) + 0.012 * Math.sin(t * 1.5) * (1 - anda)
        corpo.rotation.set(0.03 * anda * Math.sin(w), 0.03 * anda * Math.sin(w + 1), 0.07 * sobe)
        pes.rotation.set(
          0,
          vira * 0.5,
          -0.1 * anda + 0.05 * anda * Math.sin(w * 2 + 1) + 0.26 * sobe + 0.03 * Math.sin(t * 0.7) * (1 - anda),
          "YXZ",
        )
        cab.rotation.set(tr, vira * 0.55, -0.16 + 0.05 * anda * Math.sin(w * 2 + 2) + 0.3 * sobe, "YXZ")
        qx.rotation.z = -0.72 * sobe
        camadasJ.forEach((h, i) => {
          h.rotation.x = 0.05 * Math.sin(t * 1.25 - i * 0.7) + 0.06 * anda * Math.sin(w - i * 0.6) + uniformes.uVento.value * 0.05
          h.rotation.z = 0.45 + 0.04 * Math.sin(t * 1.7 - i * 0.9) - 0.05 * anda * Math.sin(w * 2 - i * 0.7) + 0.1 * sobe
        })
        orla.rotation.x = 0.05 * Math.sin(t * 1.45 - 2.4)
        elos.forEach((q, i) => {
          q.rotation.set(
            0,
            0.2 * Math.sin(t * 1.15 - i * 0.55) * (0.5 + 0.5 * Math.sin(t * 0.31)),
            [0.75, 0.22, 0.02, -0.3, -0.42, -0.36][i] + 0.08 * Math.sin(t * 0.9 - i * 0.5),
          )
        })
      },
    }
  })()

  {
    const pt = new V3()
    const alvoD = lugar(200.5, -4.6, 0)
    const onde = (u: number, p: THREE.Vector3) => lugar(mix(183, 196.6, u), 5.6 - 1.3 * suave(u), 0, p)
    let u0 = NaN
    let v = 0
    let fase = 0
    const voltaL = criaVolta(2.6)
    vivos.push((t, dt0) => {
      if (!g.visible) {
        return
      }
      const dt = calmo.matches ? 0 : dt0
      const quer = limita((passeio.metro - 160) / 24)
      if (Number.isNaN(u0) || !dt) {
        u0 = quer
      }
      const falta = (quer - u0) * 13.7
      const v0 = falta > 0.02 ? Math.min(3.4, falta * 1.7) : falta < (v < -0.1 ? -0.1 : -0.8) ? Math.max(-3.4, falta * 1.7) : 0
      v += (v0 - v) * (dt ? 1 - Math.exp(-dt * 3) : 1)
      if (!dt) {
        v = 0
      }
      u0 += (v * dt) / 13.7
      fase += (Math.abs(v) * dt) / 1.72
      const kV = voltaL(v, dt)
      onde(u0, leao.o.position)
      onde(u0 + 0.05, pt)
      let r1 = Math.atan2(-(pt.z - leao.o.position.z), pt.x - leao.o.position.x)
      r1 +=
        voltaCurta(Math.atan2(-(alvoD.z - leao.o.position.z), alvoD.x - leao.o.position.x) - r1) *
        faixa(u0, 0.72, 1) *
        0.8 *
        (1 - kV)
      leao.o.rotation.y = r1 + kV * Math.PI
      leao.o.position.y = relevo(leao.o.position.x, leao.o.position.z)
      const ruge = faixa(passeio.metro, 185.5, 188) * (1 - faixa(passeio.metro, 194, 196.5)) * faixa(u0, 0.8, 0.96)
      const perto = (1 - faixa(leao.o.position.distanceTo(passeio.andante.position), 5, 8)) * (1 - ruge)
      leao.move(fase, limita(Math.abs(v) / 0.6), ruge, perto, paraEla(leao.o), t, dt)
    })
  }

  const dr = tinge("#c9963c", "#5a2a26")
  const D = punhado(...dr)
  const escG = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0.34)
    s.quadraticCurveTo(0.3, 0.2, 0.24, -0.08)
    s.quadraticCurveTo(0.16, -0.3, 0, -0.4)
    s.quadraticCurveTo(-0.16, -0.3, -0.24, -0.08)
    s.quadraticCurveTo(-0.3, 0.2, 0, 0.34)
    return guardaGeo(extruda(s, 0.035))
  })()

  const camadas = Array.from({ length: 6 }, () => ({ o: new THREE.Group(), P: punhado(ouro, ouroL) }))

  ;[
    [203, 5.4, 6, 0.82],
    [213, 5, 5.5, 0.74],
    [223, 4.6, 5, 0.6],
  ].forEach(([dd, R1, alto, gr], a) => {
    const pt = Array.from({ length: 25 }, (_, i) => {
      const u = mix(-0.12, Math.PI + 0.12, i / 24)
      return [Math.cos(u) * R1, Math.sin(u) * alto, gr * (1 - 0.12 * Math.cos(u * 2)), gr * 0.9]
    })
    const M = fixa(dd, 0, -0.2, (a - 1) * 0.12)
    D.por(loft(pt, 16), M, { angulo: 60 })
    for (let i = 1; i < 24; i++) {
      for (let f = -2; f <= 2; f++) {
        const u = mix(0, Math.PI, (i + (f % 2 ? 0.5 : 0)) / 24.5)
        const b = f * 0.5
        const r1 = gr * 1.02
        const X = Math.cos(u) * (R1 + Math.sin(b) * r1)
        const Y = Math.sin(u) * (alto + Math.sin(b) * r1)
        camadas[(i + f + 8) % 6].P.por(
          escG,
          M.clone().multiply(matriz(X, Y, Math.cos(b) * r1 * 0.9 + 0.03, 0, 0.62 * gr + 0.2, -b * 0.25, u)),
          { angulo: 40 },
        )
      }
    }
    for (let i = 1; i < 15; i++) {
      const u = (i / 15) * Math.PI
      Ju.por(
        guardaGeo(new THREE.ConeGeometry(0.16, 0.6, 5)),
        M.clone().multiply(
          matriz(Math.cos(u) * (R1 + gr + 0.15), Math.sin(u) * (alto + gr + 0.15), 0, 0, gr + 0.3, 0, u - Math.PI / 2),
        ),
      )
    }
  })

  {
    const M = fixa(200.5, -5.3, 0, -0.5, 1.5)
    const D = punhado(...dr)
    const Ju = punhado(corJu[0], corJu[1])
    const P = punhadoPedra()
    const Es = punhado(escuro, escuroL)
    const cd = new THREE.Group()
    const cab = funde([
      [
        loft(
          [
            [-0.5, 0.95, 0.3, 0.3],
            [-0.2, 1.5, 0.36, 0.34],
            [0.2, 1.9, 0.4, 0.38],
            [0.7, 1.95, 0.42, 0.42],
            [1.1, 1.75, 0.3, 0.32],
            [1.6, 1.55, 0.24, 0.26],
            [2, 1.5, 0.2, 0.22],
            [2.16, 1.48, 0.05],
          ],
          16,
        ),
      ],
      [
        loft(
          [
            [0.6, 1.5, 0.1, 0.2],
            [1, 1.28, 0.13, 0.22],
            [1.5, 1.08, 0.1, 0.18],
            [1.86, 1.04, 0.03],
          ],
          10,
        ),
      ],
    ])
    const em = (...a: Parameters<typeof matriz>) => matriz(...a)
    D.por(cab, em(0, 0, 0), { angulo: 60 })
    const chifre = loft(
      [
        [0, 0, 0.12],
        [-0.35, 0.3, 0.09],
        [-0.8, 0.42, 0.05],
        [-1.15, 0.32, 0.005],
      ],
      8,
    )
    const dente = guardaGeo(new THREE.ConeGeometry(0.045, 0.2, 5))
    for (const s of [-1, 1]) {
      Ju.por(chifre, em(0.4, 2.25, s * 0.25), { angulo: 60 })
      P.por(guardaGeo(new THREE.SphereGeometry(0.115, 18, 14)), em(0.86, 2.06, s * 0.33), { angulo: 90 })
      Es.por(guardaGeo(new THREE.SphereGeometry(0.06, 12, 10)), em(0.9, 2.06, s * 0.42, 0, [0.55, 1.5, 0.5]), { angulo: 90 })
      D.por(
        loft(
          [
            [-0.2, 0, 0.05, 0.09],
            [0, 0.09, 0.075, 0.13],
            [0.2, 0.02, 0.05, 0.08],
            [0.3, -0.04, 0.01],
          ],
          9,
        ),
        em(0.86, 2.13, s * 0.34),
        { angulo: 90 },
      )
      for (let k = 0; k < 5; k++) {
        P.por(dente, em(1.2 + k * 0.17, 1.33 - k * 0.02, s * 0.17, 0, 1, Math.PI))
      }
    }
    for (const k of [D, Ju, P, Es]) {
      k.fecha(cd)
    }
    const base = new THREE.Group()
    base.applyMatrix4(M.clone().multiply(matriz(0, 0, 0, -1.1)))
    base.add(cd)
    g.add(base)

    let rec = 0
    vivos.push((t, dt) => {
      if (!g.visible) {
        return
      }
      const k = faixa(passeio.metro, 186, 189) * (1 - 0.45 * faixa(passeio.metro, 196, 200))
      rec += (k - rec) * (dt ? 1 - Math.exp(-dt * 3) : 1)
      cd.rotation.set(0.05 * Math.sin(t * 0.6), 0.13 * Math.sin(t * 0.45) + 0.12 * rec, 0.04 * Math.sin(t * 0.8 + 1) + 0.24 * rec)
      cd.position.set(-0.45 * rec, 0.08 * Math.sin(t * 0.5) - 0.12 * rec, 0)
    })
  }

  for (const [dd, l, , i] of [
    [201, 2.6, 5.6, 0],
    [212, -2.4, 5.2, 1],
    [222, 1.8, 4.9, 2],
  ]) {
    const f = escrito("tu deves", 0.62, "#3a1218")
    f.applyMatrix4(
      fixa([203, 213, 223][i], 0, -0.2, (i - 1) * 0.12).multiply(
        matriz(l * 0.25, [5.72, 5.24, 4.78][i], [1.02, 0.92, 0.78][i], 0, 1.5),
      ),
    )
    const p = f.position.clone()
    g.add(f)
    vivos.push(() => {
      const k = faixa(passeio.metro, dd - 14, dd - 6)
      f.position.y = p.y - 4.6 * k * k
      ;(f.material as THREE.ShaderMaterial).uniforms.uAlfa.value = 1 - faixa(k, 0.55, 1)
    })
  }

  for (const c of camadas) {
    c.P.fecha(c.o)
    g.add(c.o)
  }

  vivos.push((t) =>
    camadas.forEach((c, i) => {
      const k = faixa(passeio.metro, 188 + i * 3.4, 203 + i * 3.6)
      c.o.position.set((i % 2 ? 1 : -1) * k * 1.6, k * k * 13 + 0.05 * Math.sin(t + i), k * 5)
      c.o.rotation.z = 0
      c.o.visible = k < 0.99 && passeio.metro > 120
    }),
  )

  for (let i = 0; i < 18; i++) {
    const s = i % 2 ? 1 : -1
    const e = 0.5 + acasoPlantas() * 1.6
    P.por(rocha[i % 3], fixa(150 + i * 5.4, s * (10 + acasoPlantas() * 16), -0.3, acasoPlantas() * 6, [e * 1.3, e * 0.7, e]), {
      angulo: 48,
    })
  }
  for (const k of [Ju, Az, P, Es, D]) {
    k.fecha(g)
    yield
  }
}
