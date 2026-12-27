import * as THREE from "three"
import type { Arvores } from "./arvores"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Pecas } from "./pecas"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"

export function montaTempo(cenario: Base & Terreno & Materiais & Pecas & Ferramentas & Arvores) {
  const { lixo, renderizador, uniformes, extruda, guardaGeo, acasoPlantas } = cenario

  const cai = (g: THREE.Object3D, neve: boolean, n: number) => {
    const p: number[] = []
    const f: number[] = []
    for (let i = 0; i < n; i++) {
      const a = acasoPlantas() * 40
      const b = acasoPlantas() * 18
      const c = acasoPlantas() * 40
      const s = acasoPlantas()
      for (let k = 0; k < (neve ? 1 : 2); k++) {
        p.push(a, b, c)
        f.push(s, k)
      }
    }
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3))
    q.setAttribute("aF", new THREE.Float32BufferAttribute(f, 2))
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...uniformes, uT: { value: 0 }, uA1: { value: 0 }, uPx: { value: 1 } },
      vertexShader: `
attribute vec2 aF;
  uniform float uT,uPx;
  varying float vK;
  void main() {
    vec3 cx=vec3(40.,18.,40.), q=position;
    float v=${neve ? "1.1+aF.x*.8" : "15.+aF.x*5."};
    q.y-=uT*v;
    ${neve ? "q.x+=sin(uT*.6+aF.x*40.)*.7; q.z+=cos(uT*.5+aF.x*31.)*.5;" : "q.x+=uT*1.6;"} vec3 w=mod(q-cameraPosition,cx)-cx*vec3(.5,.42,.5)+cameraPosition;
    ${neve ? "" : "w.y+=aF.y*.55; w.x-=aF.y*.055;"} vec4 u=viewMatrix*vec4(w,1.);
    vK=smoothstep(1.5,4.,-u.z)*(1.-smoothstep(13.,20.,-u.z));
    gl_Position=projectionMatrix*u;
    gl_PointSize=uPx*(26.+aF.x*30.)/max(1.,-u.z);
  }
`,
      fragmentShader: `
${COMUM} uniform float uA1;
  varying float vK;
  void main() {
    float a=uA1*vK;
    ${neve ? "a*=smoothstep(.5,.2,length(gl_PointCoord-.5));" : "a*=.42;"} if(a<.01) discard;
    gl_FragColor=vec4(mix(uL,vec3(1.),.6),a);
  }
`,
    })
    lixo.push(m)
    const o = neve ? new THREE.Points(q, m) : new THREE.LineSegments(q, m)
    o.frustumCulled = false
    o.renderOrder = 6
    g.add(o)
    return (t: number, a: number) => {
      m.uniforms.uT.value = t
      m.uniforms.uA1.value = a
      m.uniforms.uPx.value = renderizador.getPixelRatio()
      o.visible = a > 0.01
    }
  }

  const formaVento = (k: number) => {
    const s = new THREE.Shape()
    if (k === 0) {
      s.moveTo(-0.12, 0)
      s.quadraticCurveTo(-0.5, 0.12, -0.62, 0.6)
      s.quadraticCurveTo(-0.72, 0.95, -0.98, 0.9)
      s.quadraticCurveTo(-0.74, 1.12, -0.5, 0.92)
      s.quadraticCurveTo(-0.34, 0.6, 0, 0.62)
      s.quadraticCurveTo(0.16, 0.7, 0.2, 1)
      s.lineTo(0.18, 1.14)
      s.lineTo(0.27, 1.08)
      s.lineTo(0.33, 1.2)
      s.lineTo(0.4, 1.08)
      s.lineTo(0.5, 1.1)
      s.lineTo(0.47, 0.98)
      s.lineTo(0.62, 0.9)
      s.lineTo(0.47, 0.85)
      s.quadraticCurveTo(0.52, 0.7, 0.44, 0.44)
      s.quadraticCurveTo(0.34, 0.12, 0.1, 0)
    }
    if (k === 1) {
      s.moveTo(-0.95, 0.75)
      s.lineTo(-0.72, 0.42)
      s.lineTo(-0.95, 0.1)
      s.quadraticCurveTo(-0.6, 0.18, -0.45, 0.32)
      s.quadraticCurveTo(0.1, -0.12, 0.8, 0.42)
      s.quadraticCurveTo(0.1, 0.96, -0.45, 0.52)
      s.quadraticCurveTo(-0.6, 0.66, -0.95, 0.75)
    }
    if (k === 2) {
      s.absarc(0, 0.6, 0.6, -1.15, 1.35, true)
      s.absarc(0.24, 0.62, 0.46, 1.45, -1.25, false)
    }
    return guardaGeo(extruda(s, 0.07))
  }

  return { cai, formaVento }
}

export type Tempo = ReturnType<typeof montaTempo>
