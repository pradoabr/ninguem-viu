import * as THREE from "three"
import type { Materiais } from "./materiais"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import { COMUM } from "../../pintura/shaders"
import { mix, sorteio } from "../../util/conta"

export function* montaBocas(cenario: Base & Terreno & Materiais) {
  const { lixo, relevo, uniformes } = cenario
  const acasoPedras = sorteio(4242)

  const bocaG = (rx: number, ry: number, R: number, H: number, fundo: number, s0: number) => {
    const pts: number[] = []
    const ix: number[] = []
    const na = 56
    const nu = 22
    for (let i = 0; i <= nu; i++) {
      for (let j = 0; j <= na; j++) {
        const u = Math.max(0, (i - 2) / (nu - 2))
        const a = mix(-0.05, Math.PI + 0.05, j / na)
        const c = Math.cos(a)
        const q = Math.max(0, Math.sin(a))
        const torto =
          1 +
          0.1 * Math.sin(a * 5 + s0) +
          0.06 * Math.sin(a * 11 + s0 * 2) +
          u * (0.1 * Math.sin(a * 7 + u * 9 + s0) + 0.05 * Math.sin(a * 17 - u * 21))
        const x = c * mix(rx, R, Math.pow(u, 1.25)) * torto
        const y = q * mix(ry, H, Math.pow(u, 1.1)) * torto - 0.4
        const pra =
          i < 2
            ? -(2 - i) * fundo * 0.13
            : fundo * (0.03 * Math.sin(Math.min(1, u * 5) * Math.PI) + 0.025 * Math.sin(a * 9 + u * 14)) -
              fundo * Math.pow(Math.max(0, (u - 0.28) / 0.72), 1.5)
        pts.push(x, y, pra)
        if (i < nu && j < na) {
          const v = i * (na + 1) + j
          ix.push(v, v + na + 1, v + 1, v + 1, v + na + 1, v + na + 2)
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    lixo.push(g)
    return g
  }

  const breuG = (rx: number, ry: number, pe = -0.4) => {
    const s = new THREE.Shape()
    s.moveTo(-rx, pe)
    for (let k = 0; k <= 20; k++) {
      const a = Math.PI - (k / 20) * Math.PI
      s.lineTo(Math.cos(a) * rx, Math.sin(a) * ry)
    }
    s.lineTo(rx, pe)
    s.closePath()
    const g = new THREE.ShapeGeometry(s)
    lixo.push(g)
    return g
  }

  const tunel = (g: THREE.Group) => {
    const pts: number[] = []
    const ix: number[] = []
    const nz = 26
    const na = 40
    const F = 11
    const e = g.scale.x
    g.updateMatrixWorld(true)
    const w = new THREE.Vector3()
    for (let i = 0; i <= nz; i++) {
      for (let j = 0; j <= na; j++) {
        const u = i / nz
        const z = -0.7 - u * F
        const a = (j / na) * Math.PI * 2
        const c = Math.cos(a)
        const q = Math.sin(a)
        const b = 1 + Math.min(1, u * 4) * (0.1 * Math.sin(a * 5 + z * 0.9) + 0.07 * Math.sin(a * 9 - z * 1.7))
        const x = c * (q > 0 ? mix(3.05, 2.1, Math.min(1, u * 1.6)) * b : mix(3.3, 2.3, Math.min(1, u * 1.6)))
        w.set(x, 0, z).applyMatrix4(g.matrixWorld)
        pts.push(
          x,
          q > 0
            ? q * mix(5.7, 3.5, Math.min(1, u * 1.6)) * b
            : (relevo(w.x, w.z) + 0.13 * Math.min(1, u * 8) + 0.01 - g.position.y) / e,
          q > 0 ? Math.min(z, -1.9) : z,
        )
        if (i < nz && j < na) {
          const v = i * (na + 1) + j
          ix.push(v, v + na + 1, v + 1, v + 1, v + na + 1, v + na + 2)
        }
      }
    }
    const tg = new THREE.BufferGeometry()
    tg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    tg.setIndex(ix)
    const fim = breuG(2.6, 4.4)
    fim.translate(0, 0, -0.7 - F + 0.05)
    const tm = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { ...uniformes, uF: { value: F } },
      vertexShader: `
varying vec3 vP;
  varying float vD;
  void main() {
    vP=position;
    vec4 v=modelViewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
    float puxa=1.7*length(modelMatrix[0].xyz)*smoothstep(-8.5,-11.,position.z)*step(.4,position.y);
    if(vD>puxa+1.) {
      vec4 y=projectionMatrix*(v+vec4(0.,0.,puxa,0.));
      gl_Position.z=y.z/y.w*gl_Position.w;
    }
  }
`,
      fragmentShader: `
${COMUM} uniform float uF,uPerto;
  varying vec3 vP;
  varying float vD;
  void main() {
    float z=clamp(-(vP.z+.7)/uF,0.,1.);
    vec2 q=vec2(atan(vP.y-1.2,vP.x)*1.6,vP.z*.5);
    if(vP.z<-uF-.6) q=vP.xy*.9;
    float m=rd(q*.13).x-.5, k=rd(q*.4+.3).y-.5;
    vec3 c=mix(vec3(.50,.33,.25),vec3(.12,.07,.085),smoothstep(-.05,.42,z+m*.35));
    c=mix(c,vec3(.56,.31,.17),.85*smoothstep(.5,1.,z+m*.25+k*.12));
    float r=length((vP.xy-vec2(.1,1.5))*vec2(1.,.8));
    c=mix(c,mix(vec3(.93,.64,.33),vec3(.50,.27,.16),smoothstep(.2,2.3,r+m*.9)),smoothstep(.985,1.,z)*step(.0,vP.y+1.));
    c*=1.+.35*k;
    c=mix(c,ceuBase(gl_FragCoord.xy),.72*pow(smoothstep(12.,uPerto,vD),.8));
    gl_FragColor=vec4(vira(c*(1.+grao()*.08)),.6);
  }
`,
    })
    lixo.push(tg, tm)
    g.add(new THREE.Mesh(tg, tm), new THREE.Mesh(fim, tm))
  }

  yield
  return { acasoPedras, bocaG, breuG, tunel }
}

export type Bocas = Entrega<typeof montaBocas>
