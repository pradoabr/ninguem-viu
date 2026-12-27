import * as THREE from "three"
import { VOLTA_D } from "../../../caminho/trilho"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"
import type { Volta } from "./volta"
import type { Totens } from "../kant/totens"
import { COMUM } from "../../../pintura/shaders"
import { faixa, limita, mix, suave } from "../../../util/conta"

export function* montaMesaDeCafe(
  cenario: Base &
    Terreno &
    Materiais &
    Pecas &
    Totens &
    Plantio &
    Crescimento &
    Ferramentas &
    Esculturas &
    Letreiros &
    LuzDosCreditos &
    Volta,
) {
  const {
    passeio,
    site,
    calmo,
    lixo,
    uniformes,
    extruda,
    emPe0,
    matriz,
    M4,
    V3,
    punhado,
    tinge,
    caixaGeo,
    guardaGeo,
    escuro,
    escuroL,
    vivos,
    loft,
    lateS,
    lateG,
    luzB2,
    fv,
    Ma,
    ocre,
    cla,
    Es,
    azul,
    Ru,
    Li,
    g,
  } = cenario
  const { som } = site
  const crosta = punhado(...tinge("#dd9a55", "#8a4a25"))
  const massa = punhado(...tinge("#f6dfb0", "#c2905a"))
  const creme = punhado(...tinge("#fdf3e3", "#cdb4a4"))
  const choco = punhado(...tinge("#8a5642", "#40231d"))
  const brasa = punhado(luzB2, null)
  const FORNO = emPe0 ? fv(72, -6.3, 0, 1, 1.15) : fv(66, -5, 0, 1.15, 1.15)

  {
    const f = FORNO
    const em = (...a: Parameters<typeof matriz>) => f.clone().multiply(matriz(...a))
    Ma.por(caixaGeo(2.7, 0.95, 2.1), em(0, 0.47, 0))
    ocre.por(
      guardaGeo(new THREE.SphereGeometry(1.22, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.02, 0.86)),
      em(0, 0.95, 0),
      { angulo: 60 },
    )
    {
      const boca = (r0: number, z0: number) => {
        const q = new THREE.Shape()
        q.moveTo(-r0, 0)
        q.absarc(0, r0 * 0.35, r0, Math.PI, 0, true)
        q.lineTo(r0, 0)
        q.closePath()
        return guardaGeo(extruda(q, z0))
      }
      cla.por(boca(0.66, 0.5), em(0, 0.95, 0.72))
      Es.por(boca(0.5, 0.06), em(0, 0.95, 1.2))
      brasa.por(boca(0.3, 0.04), em(0, 0.96, 1.26))
    }
    Es.por(guardaGeo(new THREE.CylinderGeometry(0.16, 0.2, 1.3, 14)), em(0.35, 2.4, -0.3), { angulo: 60 })
  }

  const b = emPe0 ? fv(66.5, -3.55, 0, 0.5, 1) : fv(63.5, 4.5, 0, -0.35, 1.18)
  const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
  const Y = 0.97
  Ma.por(caixaGeo(3.7, 0.1, 1.5), em(0, 0.86, 0))
  for (const x of [-1.6, 1.6]) {
    for (const q of [-0.55, 0.55]) {
      Ma.por(caixaGeo(0.11, 0.84, 0.11), em(x, 0.42, q))
    }
  }
  cla.por(caixaGeo(3.76, 0.05, 1.05), em(0, 0.93, 0))
  for (const s of [-1, 1]) {
    azul.por(caixaGeo(3.78, 0.055, 0.09), em(0, 0.935, s * 0.4))
  }
  for (const s of [-1, 1]) {
    cla.por(caixaGeo(0.03, 0.34, 1.05), em(s * 1.88, 0.78, 0))
  }
  crosta.por(guardaGeo(new THREE.SphereGeometry(0.33, 24, 16).scale(1, 0.62, 0.95)), em(-1.3, Y + 0.17, -0.12), { angulo: 80 })
  for (const s of [-1, 0, 1]) {
    massa.por(
      guardaGeo(new THREE.CapsuleGeometry(0.022, 0.3, 4, 8).rotateX(Math.PI / 2).rotateZ(0)),
      em(-1.3 + s * 0.12, Y + 0.36 - Math.abs(s) * 0.02, -0.12),
      { angulo: 90 },
    )
  }
  for (let k = 0; k < 3; k++) {
    crosta.por(
      guardaGeo(new THREE.CapsuleGeometry(0.085, 0.62, 8, 14).rotateZ(Math.PI / 2)),
      em(-1.15 + k * 0.05, Y + 0.08 + (k === 2 ? 0.13 : 0), 0.34 + (k === 2 ? -0.08 : -k * 0.17), 0.12 * k),
      { angulo: 90 },
    )
  }
  for (let k = 0; k < 7; k++) {
    crosta.por(
      guardaGeo(new THREE.SphereGeometry(0.13, 14, 10).scale(1.15, 0.85, 1)),
      em(-0.55 + k * 0.105, Y + 0.1, 0.34 + (k % 2 ? 0.05 : -0.05), k % 2 ? 0.6 : -0.6),
      { angulo: 90 },
    )
  }
  cla.por(
    lateS(
      [
        [0, 0],
        [0.2, 0],
        [0.05, 0.06],
        [0.05, 0.2],
        [0.42, 0.24],
        [0.44, 0.28],
        [0, 0.27],
      ],
      30,
    ),
    em(0.02, Y, -0.16),
    { angulo: 60 },
  )
  for (const [y, Punhado] of [
    [0.3, choco],
    [0.42, creme],
    [0.47, choco],
    [0.59, creme],
  ] as const) {
    Punhado.por(
      guardaGeo(new THREE.CylinderGeometry(0.33, 0.33, y === 0.3 || y === 0.47 ? 0.14 : 0.06, 34)),
      em(0.02, Y + y + 0.03, -0.16),
      { angulo: 60 },
    )
  }
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2
    Ru.por(
      guardaGeo(new THREE.SphereGeometry(0.052, 12, 9)),
      em(0.02 + Math.cos(a) * 0.23, Y + 0.7, -0.16 + Math.sin(a) * 0.23),
      { angulo: 90 },
    )
  }
  crosta.por(
    lateS(
      [
        [0, 0],
        [0.3, 0],
        [0.38, 0.12],
        [0.34, 0.13],
        [0, 0.09],
      ],
      30,
    ),
    em(0.66, Y, 0.02),
    { angulo: 60 },
  )
  for (let k = 0; k < 13; k++) {
    const a = k * 2.4
    const r0 = 0.27 * Math.sqrt(k / 13)
    ;[Ru, Li][k % 2].por(
      guardaGeo(new THREE.SphereGeometry(0.06, 10, 8)),
      em(0.66 + Math.cos(a) * r0, Y + 0.13, 0.02 + Math.sin(a) * r0),
      { angulo: 90 },
    )
  }
  const bule = new THREE.Group()
  const pote = new THREE.Group()
  const PIVO = 0.42
  const XIC = 0.475
  const [cafe] = tinge("#7a4a32", "#2f1712")
  bule.applyMatrix4(em(1.53, Y, -0.04, 0.5))
  pote.position.y = PIVO
  bule.add(pote)
  g.add(bule)
  const xicara = lateG(
    [
      [0, 0],
      [0.05, 0],
      [0.06, 0.012],
      [0.088, 0.06],
      [0.1, 0.15],
      [0.09, 0.152],
      [0.078, 0.07],
      [0.05, 0.032],
      [0, 0.03],
    ],
    28,
  )
  const pires = lateS(
    [
      [0, 0],
      [0.09, 0],
      [0.16, 0.022],
      [0.155, 0.03],
      [0.08, 0.014],
      [0, 0.014],
    ],
    28,
  )
  const asa = guardaGeo(new THREE.TorusGeometry(0.038, 0.011, 8, 18))

  {
    const Az = punhado(...tinge("#7fa8c4", "#2b5474"))
    const Es2 = punhado(escuro, escuroL)
    const Oc = punhado(...tinge("#e0b26e", "#91592f"))
    const Cl = punhado(...tinge("#f1ead8", "#a59c8e"))
    const Az2 = punhado(...tinge("#7fa8c4", "#2b5474"))
    const Es3 = punhado(escuro, escuroL)
    Es2.por(
      lateS(
        [
          [0, 0],
          [0.2, 0],
          [0.19, 0.022],
          [0.06, 0.034],
          [0, 0.034],
        ],
        28,
      ),
      matriz(0, 0, 0),
      { angulo: 60 },
    )
    Es2.por(caixaGeo(0.07, 0.026, 0.6), matriz(0, 0.013, 0))
    for (const s of [-1, 1]) {
      Es2.por(guardaGeo(new THREE.CylinderGeometry(0.014, 0.018, PIVO + 0.03, 10)), matriz(0, (PIVO + 0.03) / 2, s * 0.272), {
        angulo: 60,
      })
      Es2.por(guardaGeo(new THREE.SphereGeometry(0.026, 12, 9)), matriz(0, PIVO + 0.035, s * 0.272), { angulo: 90 })
    }
    Oc.por(
      lateS(
        [
          [0, 0.03],
          [0.07, 0.03],
          [0.075, 0.08],
          [0.03, 0.095],
          [0, 0.09],
        ],
        18,
      ),
      matriz(0, 0, 0),
      { angulo: 60 },
    )
    brasa.por(guardaGeo(new THREE.SphereGeometry(0.022, 10, 8).scale(1, 2, 1)), em(1.53, Y + 0.125, -0.04), { angulo: 90 })
    Az.por(
      lateS(
        [
          [0, -0.2],
          [0.15, -0.2],
          [0.21, -0.12],
          [0.232, -0.02],
          [0.19, 0.11],
          [0.12, 0.18],
          [0.115, 0.2],
          [0, 0.205],
        ],
        32,
      ),
      new M4(),
      { angulo: 70 },
    )
    Az.por(
      lateS(
        [
          [0.122, 0.198],
          [0.118, 0.216],
          [0.06, 0.245],
          [0, 0.25],
        ],
        26,
      ),
      new M4(),
      { angulo: 70 },
    )
    Az.por(guardaGeo(new THREE.SphereGeometry(0.03, 12, 9)), matriz(0, 0.272, 0), { angulo: 90 })
    const tubo = (l: number[][], r0: number) =>
      guardaGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l.map(([x, y]) => new V3(x, y, 0))), 22, r0, 10))
    Az.por(
      loft(
        [
          [-0.17, -0.09, 0.052, 0.05],
          [-0.25, -0.05, 0.043, 0.042],
          [-0.295, 0.03, 0.034, 0.034],
          [-0.325, 0.12, 0.027, 0.027],
          [-0.37, 0.185, 0.024, 0.024],
          [-0.4, 0.205, 0.022, 0.022],
        ],
        12,
      ),
      new M4(),
      { angulo: 90 },
    )
    Az.por(
      tubo(
        [
          [0.16, 0.13],
          [0.27, 0.17],
          [0.35, 0.09],
          [0.33, -0.04],
          [0.21, -0.1],
        ],
        0.02,
      ),
      new M4(),
      { angulo: 90 },
    )
    for (const s of [-1, 1]) {
      Es3.por(guardaGeo(new THREE.CylinderGeometry(0.013, 0.013, 0.07, 8).rotateX(Math.PI / 2)), matriz(0, 0, s * 0.245), {
        angulo: 90,
      })
    }
    Cl.por(pires, matriz(-XIC, 0, 0), { angulo: 60 })
    Az2.por(xicara, matriz(-XIC, 0.016, 0), { angulo: 70 })
    Az2.por(asa, matriz(-XIC - 0.03, 0.1, 0.104, Math.PI / 2 + 0.3), { angulo: 90 })
    for (const k of [Es2, Oc, Cl, Az2]) {
      k.fecha(bule)
    }
    for (const k of [Az, Es3]) {
      k.fecha(pote)
    }
    cla.por(pires, em(0.4, Y, 0.43), { angulo: 60 })
    ocre.por(xicara, em(0.4, Y + 0.016, 0.43), { angulo: 70 })
    ocre.por(asa, em(0.505, Y + 0.116, 0.43), { angulo: 90 })
    choco.por(guardaGeo(new THREE.CircleGeometry(0.086, 24).rotateX(-Math.PI / 2)), em(0.4, Y + 0.142, 0.43), { angulo: 90 })
  }

  const tampaC = new THREE.Mesh(guardaGeo(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2)), cafe)
  tampaC.position.x = -XIC
  bule.add(tampaC)
  const FN = 18
  const FL = 9
  const fioG = guardaGeo(new THREE.CylinderGeometry(1, 1, 1, FL, FN, true))
  const fioP = fioG.attributes.position as THREE.BufferAttribute
  const fioN = fioG.attributes.normal as THREE.BufferAttribute
  const fioC = new THREE.Mesh(fioG, cafe)
  fioC.frustumCulled = false
  bule.add(fioC)
  let quente = 0
  let relB = -1
  let nivel = 0
  let vezesB = 0

  vivos.push((_t, dt) => {
    if (!g.visible) {
      relB = -1
      nivel = quente = vezesB = 0
      return
    }
    const q = passeio.volteia ? passeio.andadoGuia - VOLTA_D : 0
    const perto = q > 88.5 && q < 113
    if (perto && relB < 0) {
      relB = 0
    }

    if (relB >= 0) {
      const antes = relB
      relB += dt
      if (antes < 2.05 && relB >= 2.05 && !calmo.matches && vezesB++ < 3) {
        som.current?.cafe(
          3.9,
          limita((passeio.naTela(passeio.vetor.setFromMatrixPosition(bule.matrixWorld)).x / passeio.largura) * 2 - 1, -1, 1) *
            0.6,
        )
      }
      if (relB > 15) {
        relB = perto ? 0 : -1
      }
    }
    const c = calmo.matches ? 3.2 : relB
    const a = 0.62 * (suave(faixa(c, 0.5, 2.1)) - suave(faixa(c, 6, 7.7)))
    const ca = Math.cos(a)
    const sa = Math.sin(a)
    const de = faixa(c, 5.75, 6.1)
    const ate = faixa(c, 1.95, 2.25)
    pote.rotation.z = a
    if (calmo.matches) {
      nivel = 0.6
    } else if (c > 2.2 && c < 6.05) {
      nivel = Math.max(nivel, faixa(c, 2.2, 6.05))
    } else if (c > 9) {
      nivel -= (nivel - 0.4) * (1 - Math.exp(-dt * 0.25))
    }
    const fundo = 0.05 + 0.096 * nivel
    tampaC.visible = nivel > 0.01
    tampaC.position.y = fundo
    tampaC.scale.setScalar(0.05 + 0.036 * Math.sqrt(nivel))
    quente += ((nivel > 0.15 ? 1 : 0) - quente) * (1 - Math.exp(-dt * 0.9))
    fioC.visible = ate > 0 && de < 1
    if (!fioC.visible) {
      return
    }
    const x0 = -0.4 * ca - 0.2 * sa
    const y0 = PIVO - 0.4 * sa + 0.2 * ca
    const x1 = -XIC
    const y1 = fundo - 0.004
    for (let j = 0; j <= FN; j++) {
      const s = mix(de, ate, j / FN)
      const x = mix(x0, x1, s)
      const y = mix(y0, y1, s * s)
      const tx = x1 - x0
      const ty = 2 * s * (y1 - y0)
      const n = Math.hypot(tx, ty) || 1
      const r0 = (0.018 - 0.007 * s) * (1 + 0.1 * Math.sin(s * 14 - c * 21))
      for (let i = 0; i <= FL; i++) {
        const w = (i / FL) * Math.PI * 2
        const k = Math.cos(w)
        const z0 = Math.sin(w)
        const nx = (-ty / n) * k
        const ny = (tx / n) * k
        const id = j * (FL + 1) + i
        fioP.setXYZ(id, x + nx * r0, y + ny * r0, z0 * r0)
        fioN.setXYZ(id, nx, ny, z0)
      }
    }
    fioP.needsUpdate = fioN.needsUpdate = true
  })

  for (const k of [crosta, massa, creme, choco, brasa]) {
    k.fecha(g)
  }

  const nuvG = guardaGeo(new THREE.PlaneGeometry(1.6, 1.6))
  const fumacaC = (i: number) => {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { ...uniformes, uS: { value: i * 0.37 }, uO: { value: 0 } },
      vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
      fragmentShader: `
${COMUM} uniform float uS,uO;
  varying vec2 vUv;
  void main() {
    vec2 p=(vUv-.5)*2.;
    float e=length(p)*1.15+(rd(vUv*.3+uS).x-.5)*.9;
    gl_FragColor=vec4(vec3(1.,.98,.95),smoothstep(.95,.1,e)*uO);
  }
`,
    })
    lixo.push(m)
    return new THREE.Mesh(nuvG, m)
  }

  const vapor = [
    ...[0, 1, 2, 3].map((k) => [FORNO.clone().multiply(matriz(0.35, 3.1, -0.3)), k / 4, 1.5] as const),
    ...[0, 1, 2].map((k) => [em(-1.3, Y + 0.45, -0.12), k / 3, 0.55] as const),
    ...[0, 1].map((k) => [em(1.53, Y, -0.04, 0.5).multiply(matriz(-XIC, 0.2, 0)), k / 2, 0.34] as const),
    ...[0, 1, 2].map((k) => [fv(83, -4, 0, 1.35, 1.15).multiply(matriz(-0.93, 0.92, 0.12)), k / 3, 0.36] as const),
  ].map(([M, f, e], i) => {
    const o = fumacaC(i)
    o.renderOrder = 3
    const p = new V3().setFromMatrixPosition(M)
    g.add(o)
    return { o, p, f, e, i }
  })

  vivos.push((t2) => {
    if (g.visible) {
      for (const v of vapor) {
        const u = (t2 * 0.16 + v.f) % 1
        v.o.position.set(
          v.p.x + Math.sin(u * 5 + v.f * 9) * 0.14 * v.e + passeio.rajada * u * 0.4 * v.e,
          v.p.y + u * 1.7 * v.e,
          v.p.z,
        )
        v.o.scale.setScalar(v.e * (0.25 + u * 0.6))
        v.o.rotation.y = passeio.euler.y
        v.o.material.uniforms.uO.value = 0.5 * Math.sin(u * Math.PI) * (v.i === 7 || v.i === 8 ? quente : 1)
      }
    }
  })

  yield
}
