import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Galeria } from "./galeria"
import type { Pedestais } from "./pedestais"
import type { Totens } from "./totens"
import { COMUM } from "../../../pintura/shaders"
import { faixa } from "../../../util/conta"

export function* montaIlhas(
  cenario: Base & Terreno & Materiais & Totens & Pedestais & Galeria & Plantio & Crescimento & Ferramentas & Arvores,
) {
  const {
    passeio,
    lixo,
    uniformes,
    pedra,
    traco,
    poe,
    emPe0,
    nichoG,
    ladoG,
    galG,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    guardaGeo,
    escuro,
    escuroL,
    vivos,
    tingeF,
    tronco2,
    copaG,
    acasoPlantas,
  } = cenario

  const g = lugarNovo(236, 350)
  const cai = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: uniformes,
    vertexShader: `
varying vec2 vUv;
  varying float vD;
  void main() {
    vUv=uv;
    vec4 v=modelViewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
${COMUM} uniform float uTempo,uPerto;
  varying vec2 vUv;
  varying float vD;
  void main() {
    float f=rd(vec2(vUv.x*.5,vUv.y*.35+uTempo*.055)).x, b=rd(vec2(vUv.x*1.3+.4,vUv.y*.5+uTempo*.09)).y;
    float a=smoothstep(.0,.16,vUv.x+.12*(b-.5))*smoothstep(1.,.84,vUv.x-.12*(b-.5))*smoothstep(0.,.55,vUv.y)*(.55+.6*f);
    vec3 c=mix(mix(uM,uClaro,.4),mix(uL,vec3(1.),.5),smoothstep(.40,.60,f*.6+b*.4));
    gl_FragColor=vec4(vira(mix(c,ceuBase(gl_FragCoord.xy),pow(smoothstep(14.,uPerto,vD),.9))),a*.9);
  }
`,
  })

  lixo.push(cai)
  const [vd, vdL] = tinge("#b9c088", "#6d6a3a", true)
  const cp = tingeF("#e8a56c", "#94442f")

  const rocha = [2, 6].map((k) => {
    const q = new THREE.IcosahedronGeometry(1, 2)
    const p = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      const y = p.getY(i)
      const zz = p.getZ(i)
      const j = 1 + 0.2 * Math.sin(x * 5 + k) * Math.cos(zz * 4 + y * 3 + k)
      p.setXYZ(i, x * j * (y < 0 ? 1 + y * 0.45 : 1), y > 0 ? y * 0.12 : y * 1.7 * j, zz * j * (y < 0 ? 1 + y * 0.45 : 1))
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })

  ;[
    [272, -17, 3, 4.4, 0],
    [281, 16, 7, 3.4, 1],
    [289, -27, 10, 6, 2],
    [297, 23, 1, 5.4, 0],
    [303, -14, 6, 3, 1],
    [312, 30, 9, 6.6, 2],
    [317, -23, 2, 4.8, 0],
    [330, 26, 11, 4.4, 1],
  ].forEach(([dd, l, y, e, tipo], i) => {
    const il = new THREE.Group()
    const P = punhado(pedra, traco)
    const T = punhado(escuro, escuroL)
    const C = punhado(cp, null, true)
    const V = punhado(vd, vdL, true)
    P.por(rocha[i % 2], matriz(0, 0, 0, i, e), { angulo: 30 })
    V.por(guardaGeo(new THREE.CylinderGeometry(e * 0.97, e * 0.8, 0.35, 22)), matriz(0, e * 0.06, 0), {})
    if (tipo === 0) {
      const topo = tronco2(T, new V3(-e * 0.2, 0.4, 0), e * 0.9, 0.24, 0.8)
      for (let k = 0; k < 5; k++) {
        C.por(
          copaG[k % 4],
          matriz(
            topo.x + Math.cos(k * 1.3) * e * 0.3,
            topo.y + Math.sin(k * 1.3) * e * 0.16 + 0.4,
            topo.z + k * 0.25 - 0.5,
            0,
            e * 0.3,
          ),
          { peso: () => 0.14 },
        )
      }
    }
    if (tipo === 1) {
      for (let k = 0; k < 3; k++) {
        P.por(k === 1 ? nichoG : ladoG, matriz((k - 1) * e * 0.55, 0.3, -k * 0.7, 0.2 * k, 0.8))
      }
    }
    if (tipo === 2) {
      P.por(galG, matriz(0, 0.3, 0, 0.3, 0.55))
      const topo = tronco2(T, new V3(e * 0.62, 0.4, 0.6), e * 0.6, 0.2, -0.8)
      for (let k = 0; k < 4; k++) {
        C.por(copaG[k % 4], matriz(topo.x + (k - 1.5) * 0.8, topo.y + (k % 2) * 0.6, topo.z + k * 0.2, 0, 1.25), {
          peso: () => 0.14,
        })
      }
    }
    for (const k of [P, T, C, V]) {
      k.fecha(il)
    }
    if (tipo !== 1) {
      const q = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(e * 0.42, e * 3.4).translate(0, -e * 1.7, 0)), cai)
      q.position.set(e * 0.25, 0.3, e * 0.93)
      il.add(q)
    }
    const base = lugar(dd, l * (emPe0 ? 0.8 : 1), y)
    il.position.copy(base)
    il.rotation.y = giro(dd)
    g.add(il)
    vivos.push((t) => {
      if (g.visible) {
        il.position.y = base.y + Math.sin(t * 0.32 + i * 1.7) * 0.5 - (1 - faixa(passeio.metro, 244 + i, 268 + i)) * 26
      }
    })
  })

  const gomos = guardaGeo(new THREE.ConeGeometry(0.95, 0.5, 8, 1, true))
  const cabo = guardaGeo(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6))
  const tons = [tinge("#e0524a", "#8a1622"), tinge("#d98b4a", "#8d4526"), tinge("#f0d9a4", "#a37a45")]

  for (let i = 0; i < 20; i++) {
    const o = new THREE.Group()
    const gr = 1.5 + acasoPlantas() * 0.9
    const q = poe(gomos, ...tons[i % 3])
    const k = poe(cabo, tons[2][0], tons[2][1], 80)
    q.position.y = 0.6
    o.add(q, k)
    g.add(o)
    const dd = 292 + acasoPlantas() * 48
    const l = (i % 2 ? 1 : -1) * (5 + acasoPlantas() * 20)
    const y0 = acasoPlantas() * 26
    const r1 = acasoPlantas() * 6
    vivos.push((t) => {
      if (!g.visible) {
        return
      }
      const y = ((y0 + t * 0.42 + faixa(passeio.metro, 288, 326) * 7) % 26) - 7
      lugar(dd, l + Math.sin(t * 0.3 + r1) * 0.8, y, o.position)
      o.rotation.set(-0.32 + Math.sin(t * 0.5 + r1) * 0.2, r1 * 0.1 + t * 0.05, Math.cos(t * 0.4 + r1) * 0.3)
      o.scale.setScalar(Math.max(0.001, gr * faixa(y, -7, -4) * (1 - faixa(y, 14, 19)) * faixa(passeio.metro, 284, 296)))
    })
  }

  yield
}
