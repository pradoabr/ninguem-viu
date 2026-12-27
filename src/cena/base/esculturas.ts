import * as THREE from "three"
import type { Crescimento } from "./crescimento"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Base, Entrega } from "../contexto"
import type { Tinta2 } from "../tipos"
import { limita, mix } from "../../util/conta"

export function* montaEsculturas(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas) {
  const { pinta, matriz, V3, M4, punhado, guardaGeo, caixaGeo, escuro } = cenario
  const rubro = pinta({ tinta: ["#e0524a", "#8a1622"] })
  const rubroL = pinta({ tinta: ["#e0524a", "#8a1622"] }, true)
  const ouro = pinta({ tinta: ["#ffd98a", "#b87a22"] })
  const ouroL = pinta({ tinta: ["#ffd98a", "#b87a22"] }, true)
  const papelC = pinta({ tinta: ["#f8f0de", "#b7a893"] })
  const papelCL = pinta({ tinta: ["#a08d7c", "#5f4c4a"] }, true)

  const abaG = (w: number, h: number, e: number) => {
    const s = new THREE.Shape()
    s.moveTo(-w / 2, h / 2)
    s.quadraticCurveTo(-0.02 * w, -h * 0.12, 0, -h * 0.12)
    s.quadraticCurveTo(0.02 * w, -h * 0.12, w / 2, h / 2)
    s.closePath()
    return guardaGeo(new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: false, curveSegments: 6 }))
  }

  const envelopeEm = (
    ad: (x: THREE.BufferGeometry, y?: number, m?: THREE.ShaderMaterial, t?: THREE.ShaderMaterial, ang?: number) => THREE.Mesh,
    m: THREE.ShaderMaterial,
    l: THREE.ShaderMaterial,
    w: number,
    h: number,
  ) => {
    const c = ad(caixaGeo(w, h, 0.03), 0, m, l)
    const a = ad(abaG(w, h, 0.01), 0, m, l)
    const s = ad(
      guardaGeo(new THREE.CylinderGeometry(h * 0.13, h * 0.14, 0.02, 18).rotateX(Math.PI / 2)),
      -h * 0.1,
      rubro,
      rubroL,
      60,
    )
    a.position.z = 0.016
    s.position.z = 0.034
    return [c, a, s]
  }

  const envC = guardaGeo(new THREE.BoxGeometry(1, 0.68, 0.05))
  const envA = abaG(1, 0.68, 0.02)
  const envS = guardaGeo(new THREE.CylinderGeometry(0.085, 0.09, 0.03, 14).rotateX(Math.PI / 2))

  const env = (
    P: { por: (g: THREE.BufferGeometry, m: THREE.Matrix4, o?: object) => void },
    S: typeof P | null,
    m: THREE.Matrix4,
  ) => {
    P.por(envC, m)
    for (const s of [0, 1]) {
      const q = m.clone()
      if (s) {
        q.multiply(matriz(0, 0, 0, Math.PI))
      }
      P.por(envA, q.clone().multiply(matriz(0, 0, 0.026)))
      if (!s) {
        S?.por(envS, q.multiply(matriz(0, -0.07, 0.05)), { angulo: 60 })
      }
    }
  }

  yield

  const suaviza = (R: number[][], v = 3) => {
    const o: number[][] = []
    const at = (i: number) => R[Math.max(0, Math.min(R.length - 1, i))]
    for (let i = 0; i < R.length - 1; i++) {
      for (let k = 0; k < v; k++) {
        const u = k / v
        const l = [0, 1, 2, 3].map((c) => {
          const g = (r1: number[]) => r1[c] ?? r1[2]
          const [a, b, e, f] = [at(i - 1), at(i), at(i + 1), at(i + 2)].map(g)
          return b + 0.5 * u * (e - a + u * (2 * a - 5 * b + 4 * e - f + u * (3 * (b - e) + f - a)))
        })
        l[2] = Math.max(l[2], Math.min(at(i)[2], at(i + 1)[2]))
        l[3] = Math.max(l[3], Math.min(at(i)[3] ?? at(i)[2], at(i + 1)[3] ?? at(i + 1)[2]))
        o.push(l)
      }
    }
    o.push(at(R.length - 1))
    return o
  }

  const bola = (nx: number, ny: number, f: (v: THREE.Vector3) => THREE.Vector3) => {
    const pts: number[] = []
    const ix: number[] = []
    const v = new V3()
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i < nx; i++) {
        const a = (i / nx) * Math.PI * 2
        const b = (j / ny) * Math.PI
        f(v.set(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)))
        pts.push(v.x, v.y, v.z)
        if (j < ny) {
          const u = j * nx + i
          const w = j * nx + ((i + 1) % nx)
          ix.push(u, w, u + nx, w, w + nx, u + nx)
        }
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    return g
  }

  const loft = (R: number[][], n = 10, zz = (_k: number) => 0) => {
    if (R.length > 3 && R.length < 15 && n > 5) {
      R = suaviza(R)
      n = Math.round(n * 1.5)
    }
    const pts: number[] = []
    const ix: number[] = []
    R.forEach(([x, y, a, b = a], i) => {
      const p = R[Math.max(0, i - 1)]
      const q = R[Math.min(R.length - 1, i + 1)]
      const c = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
      const nx = -(q[1] - p[1]) / c
      const ny = (q[0] - p[0]) / c
      for (let j = 0; j < n; j++) {
        const g = (j / n) * Math.PI * 2
        pts.push(x + nx * Math.cos(g) * a, y + ny * Math.cos(g) * a, zz(i / (R.length - 1)) + Math.sin(g) * b)
        if (i < R.length - 1) {
          const u = i * n + j
          const w = i * n + ((j + 1) % n)
          ix.push(u, w, u + n, w, w + n, u + n)
        }
      }
    })
    for (const [i, s] of [
      [0, 1],
      [R.length - 1, 0],
    ]) {
      const c = pts.length / 3
      pts.push(R[i][0], R[i][1], zz(i ? 1 : 0))
      for (let j = 0; j < n; j++) {
        const u = i * n + j
        const w = i * n + ((j + 1) % n)
        if (s) {
          ix.push(c, w, u)
        } else {
          ix.push(c, u, w)
        }
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    return g
  }

  const funde = (l: [THREE.BufferGeometry, THREE.Matrix4?][]) => {
    const P: number[] = []
    const N: number[] = []
    const nm = new THREE.Matrix3()
    const p = new V3()
    for (const [g0, m = new M4()] of l) {
      const g = g0.index ? g0.toNonIndexed() : g0
      const a = g.attributes.position as THREE.BufferAttribute
      const n = g.attributes.normal as THREE.BufferAttribute
      nm.getNormalMatrix(m)
      for (let i = 0; i < a.count; i++) {
        p.fromBufferAttribute(a, i).applyMatrix4(m)
        P.push(p.x, p.y, p.z)
        p.fromBufferAttribute(n, i).applyMatrix3(nm).normalize()
        N.push(p.x, p.y, p.z)
      }
      if (g !== g0) {
        g.dispose()
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3))
    g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3))
    return g
  }

  const DORSO = [
    [-1.0, 1.34, 0.06],
    [-0.95, 1.36, 0.2, 0.18],
    [-0.8, 1.36, 0.31, 0.27],
    [-0.55, 1.34, 0.335, 0.3],
    [-0.2, 1.31, 0.3, 0.285],
    [0.15, 1.28, 0.325, 0.29],
    [0.42, 1.3, 0.36, 0.28],
    [0.64, 1.36, 0.32, 0.24],
    [0.8, 1.42, 0.2, 0.16],
    [0.87, 1.45, 0.05],
  ]

  const cavaloG = () => {
    const pt: [THREE.BufferGeometry, THREE.Matrix4?][] = [[loft(DORSO, 16)]]
    pt.push([
      loft(
        [
          [0.3, 1.38, 0.28, 0.18],
          [0.56, 1.63, 0.29, 0.165],
          [0.77, 1.9, 0.235, 0.135],
          [0.91, 2.13, 0.185, 0.112],
          [1.02, 2.29, 0.14, 0.1],
          [1.09, 2.36, 0.07, 0.07],
        ],
        14,
      ),
    ])
    pt.push([
      loft(
        [
          [1.0, 2.37, 0.05],
          [1.08, 2.32, 0.15, 0.115],
          [1.19, 2.19, 0.17, 0.12],
          [1.32, 2.02, 0.12, 0.088],
          [1.43, 1.87, 0.088, 0.072],
          [1.5, 1.77, 0.09, 0.078],
          [1.55, 1.69, 0.03],
        ],
        12,
      ),
    ])
    const bolinha = guardaGeo(new THREE.SphereGeometry(0.034, 10, 8))
    for (const s of [-1, 1]) {
      pt.push([
        loft(
          [
            [1.0, 2.4, 0.055, 0.035],
            [1.02, 2.5, 0.05, 0.03],
            [1.07, 2.63, 0.006],
          ],
          6,
        ),
        matriz(0, 0, s * 0.07),
      ])
      pt.push([bolinha, matriz(1.2, 2.24, s * 0.105)])
    }

    const nuca = [
      [0.1, 1.63],
      [0.34, 1.82],
      [0.56, 2.04],
      [0.73, 2.24],
      [0.88, 2.39],
      [1.03, 2.46],
    ]
    const naNuca = (u: number) => {
      const k = Math.min(nuca.length - 2, Math.floor(u * (nuca.length - 1)))
      const f = u * (nuca.length - 1) - k
      return [mix(nuca[k][0], nuca[k + 1][0], f), mix(nuca[k][1], nuca[k + 1][1], f)]
    }
    pt.push([
      loft(
        Array.from({ length: 25 }, (_, i) => {
          const u = i / 24
          const [x, y] = naNuca(u)
          return [x + 0.02, y - 0.02, (i % 2 ? 0.135 : 0.1) * Math.min(1, 0.35 + 4 * Math.min(u, 1 - u)), 0.036]
        }),
        8,
      ),
    ])
    pt.push([
      loft(
        [
          [1.02, 2.47, 0.05, 0.04],
          [1.13, 2.45, 0.055, 0.04],
          [1.21, 2.35, 0.045, 0.03],
          [1.25, 2.25, 0.006],
        ],
        7,
      ),
    ])
    for (const [a, b] of [
      [0, 0],
      [0.07, 0.045],
      [-0.05, -0.045],
    ]) {
      pt.push([
        loft(
          [
            [-0.9, 1.52, 0.05],
            [-1.07, 1.53, 0.07],
            [-1.2 - a * 0.4, 1.36, 0.085, 0.06],
            [-1.25 - a, 1.05, 0.09, 0.06],
            [-1.21 - a, 0.76, 0.07, 0.05],
            [-1.13 - a * 1.6, 0.56, 0.006],
          ],
          7,
        ),
        matriz(0, 0, b),
      ])
    }

    const perna = (q: number[][], s: number, tras = 0) => {
      const [a, b, c, e] = q
      const z1 = matriz(0, 0, s * 0.17)
      const L1 = Math.hypot(e[0] - c[0], e[1] - c[1]) || 1
      const ux = (e[0] - c[0]) / L1
      const uy = (e[1] - c[1]) / L1
      pt.push([
        loft(
          [
            [a[0], a[1], tras ? 0.25 : 0.2, 0.13],
            [mix(a[0], b[0], 0.45), mix(a[1], b[1], 0.45), tras ? 0.16 : 0.125, 0.095],
            [mix(a[0], b[0], 0.82), mix(a[1], b[1], 0.82), 0.082, 0.066],
            [b[0], b[1], 0.086, 0.07],
            [mix(b[0], c[0], 0.35), mix(b[1], c[1], 0.35), 0.055, 0.048],
            [mix(b[0], c[0], 0.8), mix(b[1], c[1], 0.8), 0.05, 0.045],
            [c[0], c[1], 0.066, 0.058],
            [e[0] - ux * 0.09, e[1] - uy * 0.09, 0.05, 0.048],
          ],
          9,
        ),
        z1,
      ])
      pt.push([
        loft(
          [
            [e[0] - ux * 0.11, e[1] - uy * 0.11, 0.058, 0.055],
            [e[0] - ux * 0.05, e[1] - uy * 0.05, 0.078, 0.072],
            [e[0] + ux * 0.05, e[1] + uy * 0.05, 0.1, 0.09],
            [e[0] + ux * 0.055, e[1] + uy * 0.055, 0.02],
          ],
          9,
        ),
        z1,
      ])
    }
    {
      perna(
        [
          [0.54, 1.2],
          [0.58, 0.68],
          [0.57, 0.22],
          [0.63, 0.055],
        ],
        1,
      )
      perna(
        [
          [0.56, 1.2],
          [0.95, 0.94],
          [0.86, 0.56],
          [0.76, 0.43],
        ],
        -1,
      )
      perna(
        [
          [-0.68, 1.22],
          [-0.88, 0.7],
          [-0.86, 0.24],
          [-0.79, 0.055],
        ],
        1,
        1,
      )
      perna(
        [
          [-0.68, 1.22],
          [-0.7, 0.7],
          [-0.66, 0.24],
          [-0.58, 0.055],
        ],
        -1,
        1,
      )
    }
    return funde(pt)
  }

  const penaG = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, -0.045)
    s.bezierCurveTo(0.35, -0.125, 0.82, -0.14, 1, -0.02)
    s.bezierCurveTo(0.92, 0.1, 0.5, 0.115, 0, 0.045)
    s.closePath()
    const g = guardaGeo(new THREE.ShapeGeometry(s, 9).rotateX(-Math.PI / 2))
    const a = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      a.setY(i, -0.13 * a.getX(i) ** 2)
    }
    g.computeVertexNormals()
    return g
  })()

  const pegaso = (corpo: Tinta2, penas: Tinta2, miudas: Tinta2, pelo: Tinta2) => {
    const o = new THREE.Group()
    const junta = (m: Tinta2, l: [THREE.BufferGeometry, THREE.Matrix4?][], pai: THREE.Object3D = o, angulo = 50) => {
      const c = punhado(...m)
      for (const [g, em] of l) {
        c.por(g, em ?? new M4(), { angulo })
      }
      c.fecha(pai)
    }
    const eixo = (x: number, y: number, z1: number, pai: THREE.Object3D = o) => {
      const w = new THREE.Group()
      w.position.set(x, y, z1)
      pai.add(w)
      return w
    }
    const pc: [THREE.BufferGeometry, THREE.Matrix4?][] = [
      [
        loft(
          [
            [-1.04, 1.44, 0.05],
            [-0.98, 1.44, 0.2, 0.19],
            [-0.8, 1.42, 0.335, 0.3],
            [-0.52, 1.37, 0.35, 0.315],
            [-0.2, 1.31, 0.3, 0.28],
            [0.12, 1.28, 0.32, 0.285],
            [0.42, 1.31, 0.37, 0.29],
            [0.64, 1.39, 0.33, 0.25],
            [0.8, 1.47, 0.21, 0.17],
            [0.87, 1.5, 0.05],
          ],
          16,
        ),
      ],
      [
        loft(
          [
            [0.28, 1.42, 0.3, 0.2],
            [0.55, 1.66, 0.3, 0.175],
            [0.82, 1.92, 0.235, 0.14],
            [1.05, 2.1, 0.18, 0.115],
            [1.22, 2.17, 0.14, 0.1],
            [1.32, 2.17, 0.06],
          ],
          14,
        ),
      ],
      [
        loft(
          [
            [1.12, 2.19, 0.05],
            [1.22, 2.17, 0.16, 0.12],
            [1.36, 2.07, 0.17, 0.125],
            [1.52, 1.91, 0.12, 0.09],
            [1.64, 1.78, 0.09, 0.074],
            [1.71, 1.7, 0.092, 0.08],
            [1.76, 1.63, 0.03],
          ],
          12,
        ),
      ],
    ]
    for (const s of [-1, 1]) {
      pc.push([
        loft(
          [
            [1.13, 2.26, 0.05, 0.035],
            [1.13, 2.37, 0.048, 0.03],
            [1.17, 2.49, 0.006],
          ],
          6,
        ),
        matriz(0, 0, s * 0.075),
      ])
    }
    junta(corpo, pc)

    const nuca = [
      [0.16, 1.66],
      [0.42, 1.88],
      [0.7, 2.1],
      [0.95, 2.25],
      [1.16, 2.32],
    ]
    const cr: typeof pc = []
    for (let k = 0; k < 13; k++) {
      const u = (1 - k / 12) * 3.999
      const i = Math.floor(u)
      const x = mix(nuca[i][0], nuca[i + 1][0], u - i)
      const y = mix(nuca[i][1], nuca[i + 1][1], u - i)
      const s = k % 2 ? 1 : -1
      const c = 0.85 + 0.3 * Math.abs(Math.sin(k * 2.4))
      cr.push([
        loft(
          [
            [x + 0.07, y - 0.1, 0.09, 0.045],
            [x - 0.08 * c, y + 0.05, 0.1, 0.05],
            [x - 0.34 * c, y + 0.09, 0.085, 0.045],
            [x - 0.62 * c, y - 0.02, 0.055, 0.032],
            [x - 0.9 * c, y + 0.02 - 0.07 * (k % 3), 0.004],
          ],
          7,
          (w) => s * (0.02 + 0.13 * w) + 0.05 * Math.sin(w * 4 + k),
        ),
      ])
    }
    cr.push([
      loft(
        [
          [1.1, 2.33, 0.05, 0.045],
          [1.24, 2.33, 0.06, 0.05],
          [1.36, 2.22, 0.05, 0.035],
          [1.4, 2.08, 0.005],
        ],
        7,
      ),
    ])
    junta(pelo, cr)
    const cauda = eixo(-0.96, 1.5, 0)
    const ca: typeof pc = []
    for (let k = 0; k < 7; k++) {
      const a = (k - 3) / 3
      ca.push([
        loft(
          [
            [0.06, -0.02, 0.05],
            [-0.22, 0.12, 0.09, 0.06],
            [-0.62, 0.1 + a * 0.05, 0.12, 0.065],
            [-1.08, -0.1 + a * 0.13, 0.095, 0.05],
            [-1.5, -0.32 + a * 0.24, 0.05, 0.03],
            [-1.8, -0.36 + a * 0.36, 0.004],
          ],
          7,
          (w) => a * (0.03 + 0.2 * w) * (k % 2 ? 1 : -1) + 0.07 * Math.sin(w * 5 + k * 1.3) * w,
        ),
      ])
    }
    junta(pelo, ca, cauda)

    const perna = (q: number[][], s: number, tras: number): [THREE.BufferGeometry, THREE.Matrix4?][] => {
      const [a, b, c, e1] = q
      const f = (p: number[], r1: number[], k: number) => [mix(p[0], r1[0], k), mix(p[1], r1[1], k)]
      const L1 = Math.hypot(e1[0] - c[0], e1[1] - c[1])
      const ux = (e1[0] - c[0]) / L1
      const uy = (e1[1] - c[1]) / L1
      const z1 = matriz(0, 0, s * 0.165)
      return [
        [
          loft(
            [
              [...a, tras ? 0.27 : 0.21, 0.13],
              [...f(a, b, 0.45), tras ? 0.18 : 0.14, 0.1],
              [...f(a, b, 0.84), 0.09, 0.07],
              [...b, 0.088, 0.07],
              [...f(b, c, 0.4), 0.058, 0.05],
              [...f(b, c, 0.82), 0.052, 0.046],
              [...c, 0.07, 0.06],
              [c[0] + ux * L1 * 0.6, c[1] + uy * L1 * 0.6, 0.054, 0.05],
            ],
            9,
          ),
          z1,
        ],
        [
          loft(
            [
              [c[0] + ux * L1 * 0.5, c[1] + uy * L1 * 0.5, 0.056, 0.053],
              [c[0] + ux * L1 * 0.72, c[1] + uy * L1 * 0.72, 0.078, 0.072],
              [c[0] + ux * L1 * 1.25, c[1] + uy * L1 * 1.25, 0.1, 0.09],
              [c[0] + ux * L1 * 1.28, c[1] + uy * L1 * 1.28, 0.02],
            ],
            9,
          ),
          z1,
        ],
      ]
    }
    const patas = (
      [
        [
          0.56,
          1.2,
          1,
          0,
          [
            [0, 0],
            [0.5, -0.06],
            [0.44, -0.44],
            [0.31, -0.5],
          ],
        ],
        [
          0.54,
          1.2,
          -1,
          0,
          [
            [0, 0],
            [0.36, -0.28],
            [0.12, -0.52],
            [-0.02, -0.5],
          ],
        ],
        [
          -0.74,
          1.26,
          1,
          1,
          [
            [0, 0],
            [-0.4, -0.4],
            [-0.88, -0.44],
            [-1.03, -0.53],
          ],
        ],
        [
          -0.7,
          1.26,
          -1,
          1,
          [
            [0, 0],
            [-0.24, -0.5],
            [-0.68, -0.68],
            [-0.82, -0.8],
          ],
        ],
      ] as [number, number, number, number, number[][]][]
    ).map(([x, y, s, tras, q]) => {
      const w = eixo(x, y, 0)
      junta(corpo, perna(q, s, tras), w)
      return w
    })

    const asas = [-1, 1].map((s) => {
      const b1 = eixo(0.3, 1.6, s * 0.2)
      const b2 = eixo(0, 0, s * 0.82, b1)
      const osso = matriz(0, 0, 0, (-s * Math.PI) / 2)
      const pena = (z1: number, x: number, y: number, abre1: number, c: number, larg: number) =>
        matriz(x, y, z1 * s, Math.PI + s * abre1, [c, 1, larg])
      const l1: typeof pc = []
      const m1: typeof pc = [
        [
          loft(
            [
              [-0.12, -0.05, 0.1, 0.1],
              [0, 0, 0.14, 0.15],
              [0.3, 0.03, 0.11, 0.12],
              [0.62, 0.03, 0.08, 0.085],
              [0.84, 0, 0.08, 0.075],
            ],
            9,
          ),
          osso,
        ],
      ]
      const l2: typeof pc = []
      const m2: typeof pc = [
        [
          loft(
            [
              [-0.04, 0, 0.08, 0.075],
              [0.22, 0.01, 0.065, 0.06],
              [0.45, 0, 0.045, 0.04],
              [0.6, -0.02, 0.015],
            ],
            8,
          ),
          osso,
        ],
      ]
      for (let k = 0; k < 7; k++) {
        const u = k / 6
        l1.push([penaG, pena(0.06 + u * 0.78, -0.02, -0.01 - k * 0.004, -0.06 + u * 0.2, 0.92 + 0.16 * u, 1.25)])
      }
      for (let k = 0; k < 6; k++) {
        const u = k / 5
        m1.push(
          [penaG, pena(0.1 + u * 0.72, 0, 0.035, 0.02 + u * 0.18, 0.56 + 0.06 * u, 1.3)],
          [penaG, pena(0.04 + u * 0.76, 0.04, 0.075, 0.05 + u * 0.16, 0.33, 1.25)],
        )
      }
      for (let k = 0; k < 9; k++) {
        const u = k / 8
        l2.push([
          penaG,
          pena(
            0.02 + u * 0.52,
            -0.02 + 0.02 * u,
            -0.014 - k * 0.004,
            0.2 + u * 1.18,
            1.08 + 0.34 * Math.sin((0.2 + 0.62 * u) * Math.PI),
            1.15,
          ),
        ])
      }
      for (let k = 0; k < 7; k++) {
        const u = k / 6
        m2.push([penaG, pena(0.03 + u * 0.46, 0.01, 0.03, 0.22 + u * 1.08, 0.6 + 0.1 * Math.sin(u * Math.PI), 1.15)])
        if (k < 6) {
          m2.push([penaG, pena(0.02 + u * 0.44, 0.03, 0.06, 0.24 + u * 1, 0.33, 1.1)])
        }
      }
      junta(penas, l1, b1, 20)
      junta(miudas, m1, b1, 20)
      junta(penas, l2, b2, 20)
      junta(miudas, m2, b2, 20)
      return { b1, b2, s }
    })

    const olho = punhado(escuro, null)
    for (const s of [-1, 1]) {
      olho.por(
        guardaGeo(new THREE.TorusGeometry(0.036, 0.009, 5, 10, Math.PI)),
        matriz(1.37, 2.09, s * 0.122, 0, 1, 0, Math.PI - 0.5),
      )
    }
    olho.fecha(o)
    const fita = punhado(pinta({ tinta: ["#d8504c", "#7d1a2c"] }), null)
    const aro = (x: number, y: number, a: number, b: number, inc: number) =>
      fita.por(
        guardaGeo(new THREE.TorusGeometry(1, 0.1, 5, 22).scale(a, b, 0.16)),
        matriz(x, y, 0, Math.PI / 2, 1, 0, 0)
          .premultiply(matriz(-x, -y, 0))
          .premultiply(matriz(x, y, 0, 0, 1, 0, inc)),
      )
    aro(1.585, 1.84, 0.092, 0.115, 0.78)
    aro(1.235, 2.165, 0.128, 0.168, 0.5)
    fita.fecha(o)
    return {
      o,
      voa: (t: number, f = 0) => {
        const a = t * 2.7 + f
        for (const { b1, b2, s } of asas) {
          b1.rotation.set(-s * (0.56 + 0.46 * Math.sin(a)), 0, 0.46)
          b2.rotation.set(-s * (0.1 + 0.44 * Math.sin(a - 1.1)), s * 0.12 * Math.cos(a), 0)
        }
        patas.forEach((w, i) => (w.rotation.z = 0.15 * Math.sin(a * 0.5 + [0, 1.4, 2.6, 4][i])))
        cauda.rotation.set(0, 0.16 * Math.sin(t * 1.3 + f), 0.1 * Math.sin(t * 1.9 + f))
        return Math.sin(a - 1.4)
      },
    }
  }

  const flancoY = (x: number) => {
    let i = 0
    while (i < DORSO.length - 2 && DORSO[i + 1][0] < x) {
      i++
    }
    const a = DORSO[i]
    const b = DORSO[i + 1]
    const f = limita((x - a[0]) / (b[0] - a[0]))
    const m = (k: number) => mix(a[k], b[k], f)
    return [m(1), m(2), m(3)]
  }

  const PX = [-0.5, 0.06]
  const noFlanco = (u: number, w: number, fora: number, e = 1) => {
    const uu = 0.5 + (u - 0.5) * e
    const x = mix(PX[0], PX[1], uu)
    const alto = 1.43 + 0.085 * Math.sqrt(Math.max(0, 1 - (2 * uu - 1) ** 2))
    const y = mix(1.07, alto, 0.5 + (w - 0.5) * e)
    const [yc, a, b] = flancoY(x)
    return new V3(x, y, b * Math.sqrt(Math.max(0.05, 1 - ((y - yc) / a) ** 2)) + fora)
  }

  const flancoG = (fora: number, grosso = 0, e = 1) => {
    const n = 10
    const pts: number[] = []
    const ix: number[] = []
    for (const k of grosso ? [0, 1] : [0]) {
      const b0 = pts.length / 3
      for (let j = 0; j <= n; j++) {
        for (let i = 0; i <= n; i++) {
          pts.push(...noFlanco(i / n, j / n, fora - k * grosso, e).toArray())
          if (i < n && j < n) {
            const u = b0 + j * (n + 1) + i
            const w = u + n + 1
            if (k) {
              ix.push(u, w, u + 1, u + 1, w, w + 1)
            } else {
              ix.push(u, u + 1, w, u + 1, w + 1, w)
            }
          }
        }
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    return g
  }

  const fundoM2 = (x: number, y: number) =>
    0.62 * Math.sqrt(Math.max(0, 1 - (x / 1.02) ** 2 * 0.9 - (y / 1.32) ** 2 * 0.72)) +
    0.26 * Math.exp(-((x / 0.13) ** 2) - ((y + 0.02) / 0.34) ** 2) +
    0.1 * Math.exp(-(((Math.abs(x) - 0.4) / 0.26) ** 2) - ((y - 0.5) / 0.1) ** 2)

  const mascaraG = [0, 1].map((tr) => {
    const pts: number[] = []
    const ix: number[] = []
    const na = 56
    const nr = 16
    for (let i = 0; i <= nr; i++) {
      for (let j = 0; j <= na; j++) {
        const a = (j / na) * Math.PI * 2
        const q = i / nr
        const cab = Math.sin(a) > 0.25 ? 1 + 0.05 * Math.abs(Math.sin(a * 9)) : 1
        const x = Math.cos(a) * q * 0.98 * cab * (Math.sin(a) < 0 ? 1 + 0.16 * Math.sin(a) : 1)
        const y = Math.sin(a) * q * 1.28 * cab
        pts.push(x, y, fundoM2(x, y) + (tr ? 0 : 0.07 * Math.exp(-(((Math.abs(x) - 0.52) / 0.2) ** 2) - ((y + 0.22) / 0.2) ** 2)))
        if (i < nr && j < na) {
          const u = i * (na + 1) + j
          ix.push(u, u + na + 1, u + 1, u + 1, u + na + 1, u + na + 2)
        }
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    return g
  })

  const buracoG = [0, 1].map((tr) => {
    const olhoF = (s: number) => {
      const q = new THREE.Shape()
      const t = tr ? -0.1 : 0.04
      q.moveTo(s * 0.17, 0.22 - t * 0.6)
      q.quadraticCurveTo(s * 0.4, 0.46, s * 0.64, 0.24 + t)
      q.quadraticCurveTo(s * 0.4, tr ? 0.14 : 0.2, s * 0.17, 0.22 - t * 0.6)
      return q
    }
    const b = new THREE.Shape()
    if (tr) {
      b.moveTo(-0.42, -0.78)
      b.quadraticCurveTo(0, -0.3, 0.42, -0.78)
      b.quadraticCurveTo(0, -0.62, -0.42, -0.78)
    } else {
      b.moveTo(-0.5, -0.38)
      b.quadraticCurveTo(0, -0.62, 0.5, -0.38)
      b.quadraticCurveTo(0.3, -0.92, 0, -0.94)
      b.quadraticCurveTo(-0.3, -0.92, -0.5, -0.38)
    }
    return [0.03, -0.03].map((z0) => {
      const g = guardaGeo(new THREE.ShapeGeometry([olhoF(-1), olhoF(1), b], 16))
      const a = g.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < a.count; i++) {
        a.setZ(i, fundoM2(a.getX(i), a.getY(i)) + z0)
      }
      return g
    })
  })

  const liraG = (cordas: boolean) => {
    const br = loft(
      [
        [0.34, 0, 0.075],
        [0.58, 0.16, 0.085],
        [0.76, 0.48, 0.08],
        [0.74, 0.9, 0.07],
        [0.6, 1.3, 0.062],
        [0.52, 1.66, 0.056],
        [0.6, 2.02, 0.05],
        [0.8, 2.26, 0.04],
        [0.98, 2.28, 0.03],
        [1.02, 2.16, 0.01],
      ],
      12,
    )
    const l: [THREE.BufferGeometry, THREE.Matrix4?][] = [
      [br],
      [br, matriz(0, 0, 0, Math.PI)],
      [
        loft(
          [
            [-0.82, 2.02, 0.05],
            [0.82, 2.02, 0.05],
          ],
          10,
        ),
      ],
      [
        loft(
          cordas
            ? [
                [-0.7, 0.44, 0.05],
                [0.7, 0.44, 0.05],
              ]
            : [
                [-0.4, 0.05, 0.05],
                [0.4, 0.05, 0.05],
              ],
          10,
        ),
      ],
    ]
    if (cordas) {
      l.push([
        loft(
          [
            [-0.4, 0.02, 0.1],
            [0, -0.06, 0.13],
            [0.4, 0.02, 0.1],
          ],
          10,
        ),
      ])
    }
    for (let k = 0; cordas && k < 6; k++) {
      l.push([guardaGeo(new THREE.CylinderGeometry(0.013, 0.013, 1.62, 5)), matriz((k - 2.5) * 0.17, 1.21, 0)])
    }
    return [funde(l)]
  }

  yield
  return {
    rubro,
    rubroL,
    ouro,
    ouroL,
    papelC,
    papelCL,
    envelopeEm,
    env,
    suaviza,
    bola,
    loft,
    funde,
    cavaloG,
    pegaso,
    noFlanco,
    flancoG,
    mascaraG,
    buracoG,
    liraG,
  }
}

export type Esculturas = Entrega<typeof montaEsculturas>
