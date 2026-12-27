import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Bocas } from "../../base/bocas"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { COMUM } from "../../../pintura/shaders"
import { faixa, mix } from "../../../util/conta"

export function* montaCaverna(
  cenario: Base & Terreno & Materiais & Bocas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Moldes,
) {
  const {
    passeio,
    lixo,
    pinta,
    pedra,
    uniformes,
    bocaG,
    breuG,
    M4,
    matriz,
    V3,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    fixa,
    noChao,
    vivos,
    guardaGeo,
    tinge,
    caixaGeo,
    acasoPlantas,
    loft,
    funde,
    bola,
    punhadoPedra,
    ciprA,
    cipreste,
    rocha,
  } = cenario
  yield
  const g = lugarNovo(20, 116)
  const P = punhadoPedra()
  const fora = punhadoPedra()
  const Tf = punhado(escuro, escuroL)
  const Cf = punhado(ciprA, null, true)
  fora.por(bocaG(3.6, 5.4, 34, 19, 26, 1), fixa(44.5, 0, 0), { angulo: 46 })
  for (const [dd, l, a] of [
    [38, -9.5, 7],
    [40.5, 9.8, 8.4],
    [36, 15, 6.4],
    [41, -15.5, 9],
    [34, -19, 7],
  ]) {
    cipreste(Tf, Cf, dd, l, a)
  }
  for (const [dd, l, e] of [
    [41.5, -5.4, 0.9],
    [42.4, 5.2, 1.2],
    [38.5, 6.6, 0.55],
    [36.5, -6.8, 0.6],
  ]) {
    fora.por(rocha[Math.round(dd) % 3], fixa(dd, l, 0, dd, e), { angulo: 48 })
  }
  fora.fecha(g)
  yield
  Tf.fecha(g)
  yield
  Cf.fecha(g)
  const breuM = pinta({ tinta: ["#3f2a2a", "#160d13"], alfa: true })
  const breu = new THREE.Mesh(breuG(5, 7), breuM)
  {
    const p = noChao(48, 0, -0.1)
    breu.position.copy(p)
    breu.rotation.y = giro(48)
    g.add(breu)
  }
  vivos.push(() => {
    const k = faixa(passeio.metro, 38.5, 43.5)
    breuM.uniforms.uAlfa.value = 1 - k
    breu.visible = k < 1
  })

  const casca = (de: number, ate: number, raio: number, alto: number) => {
    const pts: number[] = []
    const ix: number[] = []
    const nl = 60
    const nd = Math.round((ate - de) / 0.5)
    for (let i = 0; i <= nd; i++) {
      for (let j = 0; j <= nl; j++) {
        const dd = mix(de, ate, i / nd)
        const a = mix(-0.16, Math.PI + 0.16, j / nl)
        const b = 1 + 0.12 * Math.sin(a * 5 + dd * 0.5) + 0.08 * Math.sin(a * 9 - dd * 0.83) + 0.05 * Math.sin(dd * 1.3 + a * 3)
        const p = lugar(dd, Math.cos(a) * raio * b, 0)
        pts.push(p.x, Math.sin(a) * alto * b - 0.3, p.z)
        if (i < nd && j < nl) {
          const u = i * (nl + 1) + j
          ix.push(u, u + 1, u + nl + 1, u + 1, u + nl + 2, u + nl + 1)
        }
      }
    }
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    q.setIndex(ix)
    q.computeVertexNormals()
    return q
  }

  const Cv = punhado(pedra, null)
  Cv.por(casca(47, 105, 8.4, 7.6), new M4())
  Cv.fecha(g)
  const dente = [0, 1, 2].map((s) =>
    loft(
      [0, 0.25, 0.5, 0.75, 1].map((k) => [Math.sin(k * 3 + s) * 0.12, -k * 2.2, 0.34 * Math.pow(1 - k, 1.25) + 0.012]),
      8,
    ),
  )

  for (let i = 0; i < 62; i++) {
    const dd = 60 + acasoPlantas() * 44
    const a = mix(0.35, Math.PI - 0.35, acasoPlantas())
    const l = Math.cos(a) * 7.6
    const e = 0.6 + acasoPlantas() * 1.1
    const p = lugar(dd, l, Math.sin(a) * 7.1 + 0.3)
    P.por(dente[i % 3], matriz(p.x, p.y, p.z, acasoPlantas() * 6, [e, e * (0.7 + acasoPlantas() * 0.9), e]), { angulo: 70 })
    if (i % 2) {
      const s = i % 4 > 1 ? 1 : -1
      const q = noChao(dd, s * (4.9 + acasoPlantas() * 2.6), -0.2)
      P.por(
        dente[(i + 1) % 3],
        matriz(q.x, q.y, q.z, acasoPlantas() * 6, [e * 1.3, -e * (0.4 + acasoPlantas() * 0.7), e * 1.3]),
        { angulo: 70 },
      )
    }
  }

  for (let i = 0; i < 9; i++) {
    const l = -7 + i * 1.75
    const p = lugar(103.4 + Math.sin(i * 2) * 0.6, l, 7.3 - 0.07 * l * l + 0.6)
    P.por(dente[i % 3], matriz(p.x, p.y, p.z, i, [1.5, 0.9 + 0.5 * Math.sin(i * 1.9), 1.5]), { angulo: 70 })
  }
  P.fecha(g)
  const M = punhado(...tinge("#c9b79c", "#5a4650"))
  const Cb = punhado(escuro, escuroL)
  const Fe = punhado(...tinge("#c79a63", "#4c2c2c"))

  const corpo = funde([
    [
      loft(
        [
          [0, -0.04, 0.5, 0.36],
          [0, 0.1, 0.52, 0.38],
          [0, 0.26, 0.36, 0.29],
          [0, 0.5, 0.265, 0.19],
          [0, 0.74, 0.31, 0.2],
          [0, 0.93, 0.35, 0.185],
          [0, 1.03, 0.27, 0.16],
          [0, 1.1, 0.12, 0.11],
          [0, 1.13, 0.02],
        ],
        16,
      ),
    ],
    ...[-1, 1].flatMap(
      (s) =>
        [
          [
            loft(
              [
                [s * 0.1, 0.16, 0.13, 0.17],
                [s * 0.42, 0.17, 0.15, 0.16],
                [s * 0.66, 0.13, 0.12, 0.13],
                [s * 0.74, 0.1, 0.02],
              ],
              10,
            ),
            matriz(0, 0, -0.16),
          ],
          [
            loft(
              [
                [s * 0.31, 0.96, 0.09],
                [s * 0.41, 0.74, 0.083],
                [s * 0.43, 0.52, 0.07],
                [s * 0.33, 0.34, 0.06],
                [s * 0.2, 0.3, 0.05],
              ],
              9,
            ),
            matriz(0, 0, -0.04),
          ],
        ] as [THREE.BufferGeometry, THREE.Matrix4][],
    ),
  ])

  const pesq = loft(
    [
      [0, 1.04, 0.075],
      [0, 1.12, 0.07],
      [0, 1.2, 0.075],
      [0, 1.24, 0.02],
    ],
    10,
  )
  const Pe = punhado(...tinge("#cf9a74", "#6b3a30"))
  const rosto = bola(24, 18, (v) => v.multiply(new V3(0.128, 0.165, 0.145)))
  const orel = guardaGeo(new THREE.SphereGeometry(0.034, 8, 6).scale(0.6, 1, 0.8))

  const cabelos = [0, 1, 2].map((k) =>
    funde([
      [
        bola(28, 20, (v) => {
          const m1 = 1 + 0.05 * Math.sin(v.x * 26 + v.y * 9) * Math.max(0, 0.6 - v.y * 0.4)
          const cai = v.y < 0 ? 1 + (k === 1 ? 0.9 : 0.25) * v.y * v.y : 1
          return v.set(v.x * 0.146 * m1, v.y * 0.18 * cai + 0.012, Math.max(v.z * 0.16 * m1, -0.06))
        }),
      ],
      ...(k === 2
        ? [[bola(16, 12, (v) => v.multiplyScalar(0.075)), matriz(0, 0.15, 0.1)] as [THREE.BufferGeometry, THREE.Matrix4]]
        : []),
    ]),
  )
  const elo = guardaGeo(new THREE.TorusGeometry(0.075, 0.02, 6, 12))
  const pinoG = caixaGeo(0.2, 0.2, 0.2)

  for (const [dd, l, e] of [
    [84, -3.1, 1],
    [85.6, -4.7, 0.95],
    [86.6, 3, 1.02],
    [88.4, 4.6, 0.95],
    [91.4, -3.3, 1],
    [93, -5, 1],
    [94, 3.4, 0.96],
  ]) {
    const b = fixa(dd, l, 0.02, 0, e)
    const em = (
      x: number,
      y: number,
      zz: number,
      r: [number, number, number] = [0, 0, 0],
      q: number | [number, number, number] = 1,
    ) => b.clone().multiply(matriz(x, y, zz, r[1], q, r[0], r[2]))
    const kc = Math.round(dd) % 3
    const pend = ((Math.round(dd * 7) % 5) - 2) * 0.05
    const tV = { b, p: 0.1, k: 1 }
    const cV = { b, y: 1.12, p: 1, k: -0.8 }
    M.por(corpo, em(0, 0, 0), { angulo: 75, v: tV })
    Pe.por(pesq, em(0, 0, 0), { angulo: 90, v: tV })
    Pe.por(rosto, em(0, 1.36, -0.03, [0.08, 0, pend]), { angulo: 90, v: cV })
    for (const q of [-1, 1]) {
      Pe.por(orel, em(q * 0.135, 1.35, -0.02), { angulo: 90, v: cV })
    }
    Cb.por(cabelos[kc], em(0, 1.375, -0.015, [0.08, 0, pend]), { angulo: 90, v: cV })
    const s = Math.sign(l)
    for (let k = 0; k < 8; k++) {
      const u = k / 7
      Fe.por(elo, em(s * (0.42 + u * 0.95), 0.62 - u * 0.56 - 0.16 * Math.sin(u * Math.PI), 0.32, [k % 2 ? 1.5 : 0, 0, 0.6]), {
        angulo: 80,
      })
    }
    Fe.por(pinoG, em(s * 1.45, 0.05, 0.32))
  }

  M.fecha(g)
  yield
  Cb.fecha(g)
  yield
  Pe.fecha(g)
  yield
  Fe.fecha(g)
  const c = document.createElement("canvas")
  c.width = 2048
  c.height = 512
  const x = c.getContext("2d")!
  x.fillStyle = "#fff"
  x.fillRect(0, 0, 2048, 512)
  x.fillStyle = "#000"
  x.strokeStyle = "#000"
  x.lineCap = x.lineJoin = "round"
  x.filter = "blur(4px)"
  const forma = (cxx: number, e: number, f: () => void) => {
    x.save()
    x.translate(cxx, 470)
    x.scale(e, e)
    x.beginPath()
    f()
    x.restore()
  }

  forma(190, 1, () => {
    x.moveTo(-34, 0)
    x.bezierCurveTo(-30, -30, -96, -90, -84, -170)
    x.bezierCurveTo(-76, -220, -34, -222, -30, -262)
    x.lineTo(-52, -286)
    x.lineTo(52, -286)
    x.lineTo(30, -262)
    x.bezierCurveTo(34, -222, 76, -220, 84, -170)
    x.bezierCurveTo(96, -90, 30, -30, 34, 0)
    x.fill()
    x.lineWidth = 14
    for (const s of [-1, 1]) {
      x.beginPath()
      x.moveTo(s * 34, -258)
      x.bezierCurveTo(s * 110, -270, s * 112, -200, s * 80, -178)
      x.stroke()
    }
  })

  forma(640, 1, () => {
    x.moveTo(-150, -190)
    x.bezierCurveTo(-90, -215, -10, -190, 50, -205)
    x.bezierCurveTo(80, -240, 96, -290, 128, -322)
    x.lineTo(136, -344)
    x.lineTo(150, -322)
    x.bezierCurveTo(180, -300, 200, -270, 214, -246)
    x.lineTo(196, -228)
    x.bezierCurveTo(170, -240, 150, -250, 142, -240)
    x.bezierCurveTo(140, -190, 132, -150, 104, -122)
    x.lineTo(108, 0)
    x.lineTo(84, 0)
    x.lineTo(72, -108)
    x.lineTo(-76, -112)
    x.lineTo(-92, -58)
    x.lineTo(-84, 0)
    x.lineTo(-108, 0)
    x.lineTo(-122, -60)
    x.bezierCurveTo(-128, -100, -158, -130, -150, -190)
    x.fill()
    x.beginPath()
    x.lineWidth = 20
    x.moveTo(-146, -182)
    x.bezierCurveTo(-190, -170, -186, -100, -200, -60)
    x.stroke()
  })

  forma(1130, 1, () => {
    x.arc(0, -300, 34, 0, 7)
    x.fill()
    x.beginPath()
    x.moveTo(-20, -262)
    x.lineTo(24, -262)
    x.bezierCurveTo(56, -200, 60, -90, 82, 0)
    x.lineTo(-74, 0)
    x.bezierCurveTo(-54, -90, -52, -200, -20, -262)
    x.fill()
    x.lineWidth = 22
    x.beginPath()
    x.moveTo(24, -240)
    x.lineTo(84, -196)
    x.lineTo(136, -232)
    x.stroke()
    x.fillRect(112, -276, 62, 42)
  })

  forma(1560, 1, () => {
    x.fillRect(-165, -232, 330, 222)
    x.save()
    x.rotate(0.11)
    x.fillRect(-120, -286, 210, 120)
    x.restore()
    x.strokeStyle = "#fff"
    x.lineWidth = 8
    x.lineJoin = "round"
    x.beginPath()
    x.moveTo(-163, -226)
    x.lineTo(0, -108)
    x.lineTo(163, -226)
    x.moveTo(-163, -14)
    x.lineTo(-42, -134)
    x.moveTo(163, -14)
    x.lineTo(42, -134)
    x.stroke()
    x.fillStyle = "#fff"
    x.beginPath()
    x.arc(0, -112, 20, 0, 7)
    x.fill()
  })

  forma(1880, 1, () => {
    x.lineWidth = 16
    x.moveTo(-10, 0)
    x.lineTo(0, -190)
    x.stroke()
    for (const [a, b, r1] of [
      [0, -230, 66],
      [-52, -190, 48],
      [52, -186, 50],
    ]) {
      x.beginPath()
      x.arc(a, b, r1, 0, 7)
      x.fill()
    }
  })

  const tx = new THREE.CanvasTexture(c)
  tx.wrapS = THREE.RepeatWrapping

  const mu = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...uniformes, uTex: { value: tx }, uT: { value: 0 }, uFura: { value: 0 } },
    vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform sampler2D uTex;
  uniform float uT,uFura;
  varying vec2 vUv;
  void main() {
    vec2 p=vec2((vUv.x-.5)*20.,vUv.y*10.);
    vec4 a=rd(p*.045), b=rd(p*.17+.4);
    float fu=length((p-vec2(0.,2.6))*vec2(.62,1.))/9.;
    float f=uFura*2.5-.62-fu-(a.x-.5)*.7-(b.y-.5)*.3;
    if(f>0.) discard;
    float s=1.-texture2D(uTex,vec2(p.x/19.+uT*.006+(b.x-.5)*.006,clamp((p.y-.5)/5.4+(b.z-.5)*.02,0.,1.))).r;
    s*=step(.5,p.y)*step(p.y,5.9);
    float luz=1.-smoothstep(.1,1.,length((p-vec2(0.,2.4))*vec2(.62,1.))/7.4+(a.y-.5)*.5);
    vec3 c=mix(uSombra,uClaro,smoothstep(.0,.55,luz));
    c=mix(c,uL,.75*smoothstep(.35,1.,luz));
    c*=.9+.22*b.x;
    c=mix(c,mix(uTraco,uSombra,.35),s*(.72+.22*a.z)*smoothstep(0.,.3,luz+.12));
    c=mix(c,uL,smoothstep(-.16,0.,f)*step(.001,uFura));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.05),1.);
  }
`,
  })

  const pg = guardaGeo(new THREE.PlaneGeometry(20, 10))
  pg.translate(0, 5, 0)
  const parede = new THREE.Mesh(pg, mu)
  lugar(101.5, 0, -0.4, parede.position)
  parede.rotation.y = giro(101.5)
  g.add(parede)
  lixo.push(mu, tx)
  vivos.push((t) => {
    const k = faixa(passeio.metro, 84, 95.5)
    mu.uniforms.uT.value = t
    mu.uniforms.uFura.value = k
    parede.visible = k < 0.999
  })
  yield
}
