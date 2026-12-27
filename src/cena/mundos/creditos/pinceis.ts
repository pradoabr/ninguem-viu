import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Lugar } from "../../tipos"
import { COMUM, NASCE_V } from "../../../pintura/shaders"

export function* montaPinceis(
  cenario: Base & Terreno & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros,
) {
  const {
    relevo,
    lixo,
    uniformes,
    matriz,
    broto,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    fixa,
    noChao,
    guardaGeo,
    tingeF,
    arvore,
    acasoPlantas,
    rubro,
    rubroL,
    lateS,
  } = cenario
  const g = lugarNovo(250, 346)
  const Es = punhado(escuro, escuroL)
  const Ma = punhado(...tinge("#e0b27c", "#7b4632"))
  const Fe = punhado(...tinge("#dcd6cb", "#6d6468"))
  const Ru = punhado(rubro, rubroL)
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#df7a68", "#7d2438"), null, true)
  const C2 = punhado(tingeF("#eda284", "#a03c48"), null, true)
  const lu = g.userData.lugar as Lugar
  const cabo = lateS(
    [
      [0.05, 0],
      [0.16, 0.5],
      [0.24, 1.8],
      [0.2, 3],
      [0.26, 3.4],
    ],
    30,
  )
  const virola = lateS(
    [
      [0.27, 3.4],
      [0.31, 3.5],
      [0.33, 4.1],
      [0.3, 4.2],
    ],
    34,
  )
  const cerda = lateS(
    [
      [0.3, 4.2],
      [0.46, 4.7],
      [0.42, 5.2],
      [0.2, 5.8],
      [0.02, 6.2],
    ],
    40,
  )
  const PINCEIS = [
    [285, 4.4, 1, 0.12, 257],
    [288.5, -5.4, 1.25, -0.1, 259.6],
    [292, 5.8, 1.4, -0.06, 262.4],
    [296, -4.7, 0.95, 0.14, 265],
    [299.5, 4.6, 1.15, 0.1, 267.6],
    [303, -6.4, 1.5, -0.12, 270.2],
    [306.5, 6.6, 1.2, -0.14, 272.8],
    [289, 12, 2, 0.05, 261],
    [297, -13, 2.2, -0.04, 266.2],
  ]
  const poG: number[] = []
  const poU: number[] = []
  const poN: number[] = []
  const poI: number[] = []
  const pgP: number[] = []
  const pgV: number[] = []
  const pgN: number[] = []

  for (const [dd, l, e, inc, quando] of PINCEIS) {
    const M = fixa(dd, l, -0.3, 0, e).multiply(matriz(0, 0, 0, 0, 1, 0, inc))
    const h = 6.2 * e + 0.6
    const sobe = broto(quando + 0.9, h, 2.3 + 0.35 * e, 0.03)
    const abre = broto(quando, 0, 2.6)
    const o = { n: [sobe, h] as [number, number] }
    lu.meus.add(sobe)
    lu.meus.add(abre)
    Ma.por(cabo, M, { angulo: 70, ...o })
    Fe.por(virola, M, { angulo: 60, ...o })
    Ru.por(cerda, M, { angulo: 70, ...o })
    const c = noChao(dd, l)
    const R0 = 1.5 * e
    const n0 = poG.length / 3
    for (let i = 0; i <= 5; i++) {
      for (let j = 0; j < 28; j++) {
        const a = (j / 28) * Math.PI * 2
        const q = (i / 5) * R0
        const x = c.x + Math.cos(a) * q
        const zz = c.z + Math.sin(a) * q
        poG.push(x, relevo(x, zz) + 0.05, zz)
        poU.push(Math.cos(a) * (i / 5), Math.sin(a) * (i / 5))
        poN.push(abre)
        if (i < 5) {
          const u = n0 + i * 28 + j
          const w = n0 + i * 28 + ((j + 1) % 28)
          poI.push(u, w, u + 28, w, w + 28, u + 28)
        }
      }
    }
    for (let k = 0; k < 11; k++) {
      const a = k * 2.4 + dd
      const q = 0.7 + ((k * 7) % 5) * 0.22
      pgP.push(c.x + Math.cos(a) * 0.3 * e, relevo(c.x, c.z) + 0.1, c.z + Math.sin(a) * 0.3 * e)
      pgV.push(Math.cos(a) * q * e, (3.1 + ((k * 3) % 4) * 0.55) * Math.sqrt(e), Math.sin(a) * q * e)
      pgN.push(sobe)
    }
  }

  {
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(poG, 3))
    q.setAttribute("aU", new THREE.Float32BufferAttribute(poU, 2))
    q.setAttribute(
      "aN",
      new THREE.Float32BufferAttribute(
        poN.flatMap((x) => [x, 0]),
        2,
      ),
    )
    q.setIndex(poI)
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -8,
      uniforms: uniformes,
      vertexShader: `
${NASCE_V} attribute vec2 aU;
  varying vec2 vU,vP;
  varying float vD;
  void main() {
    vU=aU;
    vP=position.xz;
    vK=nasce();
    vec4 v=viewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} uniform float uPerto;
  varying vec2 vU,vP;
  varying float vD,vK;
  void main() {
    float r=length(vU)+(rd(vP*.11).x-.5)*.62+(rd(vP*.4).y-.5)*.16, b=vK*.86;
    float a=smoothstep(b,b-.10,r)*step(.004,vK);
    if(a<.004) discard;
    float beira=smoothstep(b-.26,b-.03,r);
    vec3 c=mix(vec3(.86,.33,.30),vec3(.62,.13,.18),beira*.75+.3*(rd(vP*.2+.4).z-.5));
    float f=pow(smoothstep(14.,uPerto,vD),.9);
    gl_FragColor=vec4(vira(mix(c,ceuBase(gl_FragCoord.xy),f)),a*(.62+.30*beira));
  }
`,
    })
    const o = new THREE.Mesh(q, m)
    o.userData.nasce = true
    o.renderOrder = 1
    o.frustumCulled = false
    g.add(o)
    lixo.push(m)
  }

  {
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(pgP, 3))
    q.setAttribute("aVel", new THREE.Float32BufferAttribute(pgV, 3))
    q.setAttribute(
      "aN",
      new THREE.Float32BufferAttribute(
        pgN.flatMap((x) => [x, 0]),
        2,
      ),
    )
    const m = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: uniformes,
      vertexShader: `
${NASCE_V.replace("0).r", "0).g")} attribute vec3 aVel;
  uniform float uH;
  varying float vA;
  void main() {
    float t=(nasce()-.10)*2.1;
    vec3 p=position+aVel*t;
    p.y-=4.9*t*t;
    vA=step(0.,t)*step(position.y-.1,p.y);
    vec4 v=viewMatrix*vec4(p,1.);
    gl_PointSize=vA*uH*.17*(.5+.5*fract(aVel.x*9.7))/max(-v.z,1.);
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} varying float vA;
  void main() {
    if(vA<.5||length(gl_PointCoord-.5)>.46) discard;
    gl_FragColor=vec4(vira(vec3(.80,.22,.24)),1.);
  }
`,
    })
    const o = new THREE.Points(q, m)
    o.userData.nasce = true
    o.frustumCulled = false
    g.add(o)
    lixo.push(m)
  }

  for (const [dd, l, e] of [
    [287, 2.9, 0.9],
    [294, -3, 1.1],
    [301, 3, 0.8],
  ]) {
    const b = fixa(dd, l, 0, 0, e)
    Fe.por(guardaGeo(new THREE.CylinderGeometry(0.42, 0.36, 0.62, 20, 1, true)), b.clone().multiply(matriz(0, 0.3, 0)), {
      angulo: 50,
    })
    Ru.por(guardaGeo(new THREE.CylinderGeometry(0.4, 0.36, 0.5, 20)), b.clone().multiply(matriz(0, 0.26, 0)), { angulo: 50 })
  }
  for (let i = 0; i < 12; i++) {
    const s = i % 2 ? 1 : -1
    arvore(T, i % 3 ? C1 : C2, 283 + i * 2.5, s * (9 + (i % 4) * 3), 3 + acasoPlantas() * 1.8, 1.6 + acasoPlantas())
  }
  for (const k of [Es, Ma, Fe, Ru, T, C1, C2]) {
    k.fecha(g)
    yield
  }
  yield
}
