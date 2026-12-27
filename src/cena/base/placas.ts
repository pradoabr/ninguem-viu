import * as THREE from "three"
import type { Materiais } from "./materiais"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"

export function montaPlacas(cenario: Base & Terreno & Materiais) {
  const { lixo, uniformes } = cenario

  const placa = (t: THREE.Texture, h: number) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { ...uniformes, uTex: { value: t }, uAlfa: { value: 1 } },
      transparent: true,
      side: THREE.DoubleSide,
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
${COMUM} uniform sampler2D uTex;
  uniform float uAlfa,uPerto;
  varying vec2 vUv;
  varying float vD;
  void main() {
    vec4 k=texture2D(uTex,vUv);
    if(k.a*uAlfa<.12) discard;
    float f=pow(smoothstep(14.,uPerto*1.15,vD),.9);
    float pg=rd(vUv*vec2(.5,.9)).x*.6+rd(vUv*vec2(1.6,2.6)).y*.4;
    vec3 cr=k.rgb/max(k.a,.01);
    cr=mix(cr*.82,mix(cr,mix(uClaro,cr,.4),.55),smoothstep(.34,.66,pg)*(.35+.65*vUv.y));
    gl_FragColor=vec4(vira(mix(cr,ceuBase(gl_FragCoord.xy),f*.9)),k.a*uAlfa*smoothstep(.8,3.,vD));
  }
`,
    })
    const img = t.image as HTMLCanvasElement
    const g = new THREE.PlaneGeometry((h * img.width) / img.height, h)
    g.translate(0, h / 2, 0)
    const q = new THREE.Mesh(g, m)
    lixo.push(m, g, t)
    return q
  }

  const viradas: THREE.Object3D[] = []
  return { placa, viradas }
}

export type Placas = ReturnType<typeof montaPlacas>
