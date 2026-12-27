import * as THREE from "three"
import type { Punhado } from "../../tipos"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { FerramentasConfucio } from "./ferramentas"
import { COMUM } from "../../../pintura/shaders"
import { faixa, limita, suave } from "../../../util/conta"

export function* montaBalsa(
  cenario: Base &
    Terreno &
    Materiais &
    Plantio &
    Crescimento &
    Ferramentas &
    Esculturas &
    Bichos &
    Agua &
    Gente &
    FerramentasConfucio,
) {
  const {
    passeio,
    lixo,
    calmo,
    uniformes,
    matriz,
    AGUA,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    vivos,
    fixa,
    loft,
    alado,
    asaG,
    asaFina,
    voador,
    espelho,
    criaGente,
    tons8,
  } = cenario
  const g = lugarNovo(236, 372)
  const Ma = punhado(...tinge("#b98a5c", "#573328"))
  const Cr = punhado(...tinge("#e6d2a8", "#8d6d4d"))
  const Es = punhado(escuro, escuroL)
  espelho(g, 303, 0, 260, 47)
  const DE = 283.6
  const ATE = 322.4
  const tora = guardaGeo(new THREE.CylinderGeometry(0.2, 0.22, 4.4, 12).rotateX(Math.PI / 2))
  const trav = guardaGeo(new THREE.CylinderGeometry(0.07, 0.07, 2.9, 8).rotateZ(Math.PI / 2))
  const laco2 = guardaGeo(new THREE.TorusGeometry(0.235, 0.035, 6, 14))

  const fazBalsa = (P: Punhado, C: Punhado) => {
    for (let k = 0; k < 7; k++) {
      const x = (k - 3) * 0.41
      P.por(tora, matriz(x, 0, 0.12 * Math.sin(k * 2.7), 0, [1, 1, 1 + 0.05 * Math.sin(k * 4)]), { angulo: 60 })
      for (const q of [-1.45, 0, 1.45]) {
        C.por(laco2, matriz(x, 0, q), { angulo: 90 })
      }
    }
    for (const q of [-1.45, 1.45]) {
      P.por(trav, matriz(0, 0.2, q), { angulo: 60 })
    }
  }

  const o = new THREE.Group()
  const T1 = punhado(...tinge("#c99a63", "#5f382a"))
  const C1 = punhado(...tinge("#efe0bd", "#9a7a55"))
  fazBalsa(T1, C1)
  for (const k of [T1, C1]) {
    k.fecha(o)
  }
  g.add(o)
  const onde = (dg: number) => limita(dg, DE, ATE)
  const convés = AGUA + 0.27
  let rolo = 0
  passeio.balsa = {
    y: (dg) => (Math.abs(dg - onde(dg)) < 2.15 ? convés - 0.04 * faixa(Math.abs(dg - onde(dg)), 1, 2) : null),
    leva: (dg) => faixa(dg, DE - 0.2, DE + 0.7) * (1 - faixa(dg, ATE - 0.7, ATE + 0.2)),
  }

  const esM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...uniformes, uF: { value: 0 }, uT: { value: 0 } },
    vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform float uF,uT;
  varying vec2 vUv;
  void main() {
    float v=vUv.y, x=abs(vUv.x-.5)*2.;
    float a=smoothstep(.07,.0,abs(x-mix(.28,.92,v)+(rd(vec2(v*1.4-uT*.05,vUv.x*.3)).x-.5)*.12))*(1.-v)*smoothstep(0.,.1,v);
    a+=.35*smoothstep(.05,.0,abs(x-mix(.12,.5,v)+(rd(vec2(v*2.-uT*.06,.4)).y-.5)*.1))*(1.-v);
    gl_FragColor=vec4(mix(uL,vec3(1.),.4),a*uF*.75);
  }
`,
  })
  const est = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(5.4, 11).rotateX(-Math.PI / 2)), esM)

  lixo.push(esM)
  est.renderOrder = 1
  g.add(est)
  let dAnt = NaN

  vivos.push((t, dt) => {
    if (!g.visible) {
      return
    }
    const q = onde(passeio.metroGuia)
    const v1 = Number.isNaN(dAnt) || !dt ? 0 : (q - dAnt) / Math.max(dt, 0.004)
    dAnt = q
    rolo += (limita(v1 / 5, -1, 1) - rolo) * (1 - Math.exp(-dt * 2.4))
    lugar(
      q,
      passeio.desvioGuia * faixa(q, DE, DE + 3) * (1 - faixa(q, ATE - 3, ATE)),
      AGUA + 0.03 + 0.02 * Math.sin(t * 0.9),
      o.position,
    )
    o.rotation.set(0.02 * Math.sin(t * 0.7) - 0.03 * rolo, giro(q) + 0.05 * Math.sin(q * 0.35), 0.018 * Math.sin(t * 0.83 + 1))
    lugar(q - 7 * Math.sign(rolo || 1), 0, AGUA + 0.02, est.position)
    est.rotation.y = giro(q) + (rolo < 0 ? 0 : Math.PI)
    esM.uniforms.uF.value = Math.min(1, Math.abs(rolo) * 1.6) * faixa(q, DE + 2, DE + 8)
    esM.uniforms.uT.value = t
  })

  {
    const [m, l] = tinge("#fbfffb", "#8fd0c4")
    const [mc] = tinge("#d9553f", "#7a1f2c")
    const q = alado(
      loft(
        [
          [-0.62, 0, 0.012],
          [-0.5, 0, 0.02],
          [-0.1, 0, 0.022],
          [0, 0.01, 0.045],
          [0.12, 0.012, 0.042],
          [0.17, 0.012, 0.05],
          [0.22, 0.01, 0.012],
        ],
        8,
      ),
      mc,
      [
        [asaG(asaFina), 0.09],
        [asaG(asaFina), -0.02],
      ],
      m,
      l,
    )
    const voa1 = voador(q, 40, 5)
    const al = new V3()
    let surge = 0
    vivos.push((t, dt) => {
      surge = limita(surge + (g.visible && passeio.metroGuia > DE + 3 && passeio.metroGuia < ATE - 1.5 ? dt : -dt) / 1.2)
      q.o.visible = surge > 0.01
      if (!q.o.visible) {
        return
      }
      q.o.scale.setScalar(0.85 * suave(surge))
      const c = (t % 13) / 13
      const voa2 = c > 0.66 && !calmo.matches
      o.updateMatrixWorld(true)
      o.localToWorld(al.set(1.3, 0.25, 0.35))
      if (voa2) {
        const a = ((c - 0.66) / 0.34) * Math.PI * 2
        al.x += 1.1 * (1 - Math.cos(a))
        al.z += 1.3 * Math.sin(a)
        al.y += 0.9 * Math.sin(a / 2) + 0.08 * Math.sin(t * 8)
      }
      voa1(al, !voa2, t, dt)
    })
  }

  const outras = (
    [
      [292, -8.5, 1, 0.5],
      [300, 9.5, -1, 0.4],
      [309, -11, -1, 0.45],
      [314, 13, 1, 0.36],
      [296, 18, 1, 0.3],
    ] as const
  ).map(([dd, l, s, v], i) => {
    const q = new THREE.Group()
    const gt = criaGente()
    const A1 = punhado(...tinge("#b98a5c", "#573328"))
    const B1 = punhado(...tinge("#e6d2a8", "#8d6d4d"))
    const R1 = punhado(...tinge(...tons8[(i * 2 + 1) % 6]))
    fazBalsa(A1, B1)
    gt.por(R1, matriz(-0.3, 0.2, 0.2, 0, 1.06), i, 0)
    if (i % 2) {
      gt.por(R1, matriz(0.62, 0.2, -0.5, 0.3, 0.8), i + 1, 0)
    }
    for (const k of [A1, B1, R1, gt.pele, gt.fio]) {
      k.fecha(q)
    }
    g.add(q)
    return { q, d: dd, l, s, v, i }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const x of outras) {
      const w = Math.sin(t * 0.045 * x.v * 2 + x.i * 1.7)
      const q = x.d + 5.5 * w
      lugar(q, x.l + 0.6 * Math.sin(t * 0.11 + x.i), AGUA + 0.03 + 0.02 * Math.sin(t * 0.8 + x.i), x.q.position)
      x.q.rotation.set(
        0.015 * Math.sin(t * 0.6 + x.i),
        giro(x.d) + (x.s > 0 ? Math.PI : 0) + 0.12 * Math.sin(t * 0.09 + x.i),
        0.015 * Math.sin(t * 0.7 + x.i * 2),
      )
    }
  })

  for (const dd of [281.2, 325.2]) {
    for (const s of [-1, 1]) {
      const b = fixa(dd, s * 2.3, -0.3)
      Ma.por(guardaGeo(new THREE.CylinderGeometry(0.13, 0.15, 1.5, 12)), b.clone().multiply(matriz(0, 0.75, 0)), { angulo: 60 })
      Cr.por(
        guardaGeo(new THREE.TorusGeometry(0.17, 0.045, 7, 18).rotateX(Math.PI / 2)),
        b.clone().multiply(matriz(0, 1.15, 0)),
        { angulo: 90 },
      )
    }
  }
  for (const k of [Ma, Cr, Es]) {
    k.fecha(g)
    yield
  }
  yield
}
