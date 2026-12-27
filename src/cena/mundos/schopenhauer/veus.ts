import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { FerramentasSchopenhauer } from "./ferramentas"
import { COMUM } from "../../../pintura/shaders"
import { faixa, mix, suave } from "../../../util/conta"

export function* montaVeus(
  cenario: Base & Terreno & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Moldes & Gente & FerramentasSchopenhauer,
) {
  const {
    passeio,
    lixo,
    uniformes,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    tinge,
    guardaGeo,
    fixa,
    vivos,
    tingeF,
    arvore,
    acasoPlantas,
    punhadoPedra,
    criaGente,
    tons7,
  } = cenario
  const g = lugarNovo(150, 290)
  const P = punhadoPedra()
  const Es = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  const gt = criaGente()
  const Cs = tons7.map(([a, b]) => punhado(...tinge(a, b)))

  const pano = (() => {
    const q = new THREE.PlaneGeometry(6, 8.6, 44, 10).translate(3, -4.3, 0)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i)
      const y = a.getY(i)
      a.setZ(i, 0.2 * Math.sin(x * 4.4) * (0.35 - y * 0.09))
      a.setY(
        i,
        y - 0.16 * Math.abs(Math.sin(x * 0.52 * Math.PI)) * (y > -0.1 ? 1 : 0) + (y < -8.5 ? 0.12 * Math.sin(x * 4.4 + 1) : 0),
      )
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })()

  const panoM = (a: string, b: string) => {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        ...uniformes,
        uC1: { value: new THREE.Color(a) },
        uC2: { value: new THREE.Color(b) },
        uT: { value: 0 },
        uK: { value: 0 },
      },
      vertexShader: `
uniform float uT,uVento,uK;
  varying vec3 vP;
  varying vec2 vUv;
  varying float vD;
  varying float vF;
  void main() {
    vUv=uv;
    vec3 p=position;
    float s=1.-uv.y;
    vF=sin(p.x*4.4);
    p.z+=s*s*(.32*sin(uT*.7+p.x*1.1)+uVento*.5);
    p.z*=1.+1.6*uK;
    vP=p;
    vec4 v=modelViewMatrix*vec4(p,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} uniform vec3 uC1,uC2;
  uniform float uPerto;
  varying vec3 vP;
  varying vec2 vUv;
  varying float vD,vF;
  void main() {
    float n=rd(vP.xy*.055).x, m=rd(vP.xy*vec2(.3,.07)+.4).y;
    vec3 c=mix(uC2,uC1,smoothstep(.2,.8,.5+.34*vF+(n-.5)*.9));
    c=mix(c,mix(uL,vec3(1.),.25),.35*smoothstep(.55,.75,m));
    float a=mix(.9,.62,smoothstep(.3,.75,m))*smoothstep(.0,.035,vUv.y+(n-.5)*.03);
    a*=smoothstep(.7,2.6,vD);
    c=mix(c,ceuBase(gl_FragCoord.xy),.9*pow(smoothstep(14.,uPerto,vD),.9));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.06),a);
  }
`,
    })
    lixo.push(m)
    return m
  }

  const cs = [
    ["#cdb9e2", "#6d5599"],
    ["#e3b8cd", "#8f5077"],
    ["#b9c5e6", "#55649c"],
  ].map(([a, b]) => panoM(a, b))
  const veus: { o: THREE.Object3D; s: number; d: number; m: THREE.ShaderMaterial }[] = []

  ;[198, 206, 214, 222, 230, 238, 246, 254].forEach((dd, i) => {
    const B = fixa(dd, 0, 0)
    const y = 8.4
    B.elements[13] = 0
    for (const s of [-1, 1]) {
      P.por(
        guardaGeo(new THREE.CylinderGeometry(0.16, 0.22, y + 1.2, 12)),
        B.clone().multiply(matriz(s * 5.95, y / 2 - 0.2, 0)),
        { angulo: 60 },
      )
      P.por(guardaGeo(new THREE.SphereGeometry(0.3, 14, 10)), B.clone().multiply(matriz(s * 5.95, y + 0.6, 0)), { angulo: 90 })
    }
    P.por(
      guardaGeo(new THREE.CylinderGeometry(0.11, 0.11, 12.4, 10).rotateZ(Math.PI / 2)),
      B.clone().multiply(matriz(0, y + 0.05, 0)),
      { angulo: 60 },
    )
    for (const s of [-1, 1]) {
      const q = new THREE.Mesh(pano, cs[i % 3])
      const o = new THREE.Group()
      q.scale.x = 0.98
      o.add(q)
      o.applyMatrix4(B.clone().multiply(matriz(s * 5.85, y, 0, s > 0 ? Math.PI : 0)))
      q.renderOrder = 3
      g.add(o)
      veus.push({ o: q, s, d: dd, m: cs[i % 3] })
    }
    const s = i % 2 ? 1 : -1
    const b = fixa(dd + 2.2, s * 3.7, 0, -s * 0.45)
    gt.por(Cs[i % 6], b, i, 1)
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.13, 12, 10)), b.clone().multiply(matriz(0, 1.2, 0.5)), {
      d: -(dd - 6),
      v: { b, y: 1.27, p: 2 },
    })
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const m of cs) {
      m.uniforms.uT.value = t
    }
    for (const q of veus) {
      q.o.scale.x = mix(0.98, 0.17, suave(faixa(passeio.metroGuia, q.d - 11, q.d - 3.4)))
    }
  })

  for (const k of [P, Es, Lz, gt.pele, gt.fio, ...Cs]) {
    k.fecha(g)
    yield
  }
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#b7a0c4", "#5a4577"), null, true)
  for (const [dd, l] of [
    [196, -12],
    [205, 13],
    [217, -13],
    [228, 14],
    [240, -12],
    [252, 13],
    [260, -10],
  ]) {
    arvore(T, C1, dd, l, 4 + acasoPlantas() * 1.6, 2)
  }
  T.fecha(g)
  C1.fecha(g)
  yield
}
