import * as THREE from "three"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"

export function montaFios(cenario: Base & Terreno) {
  const { mundo, lixo, cena } = cenario

  const N3 = 30
  const fiosG = new THREE.BufferGeometry()
  const fiosM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uF: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) },
      uO: { value: new Array(8).fill(0) },
      uM: { value: new THREE.Vector3() },
      uT: { value: new THREE.Vector2(1, 1) },
      uC: { value: new THREE.Color().setStyle(mundo === "sartre" ? "#5b4630" : "#f0dcb4", THREE.LinearSRGBColorSpace) },
    },
    vertexShader: `
uniform vec4 uF[8];
  uniform float uO[8];
  uniform vec3 uM;
  uniform vec2 uT;
  varying float vS,vO;
  void main() {
    vec4 q=vec4(0.);
    vO=0.;
    for(int i=0;i<8;i++) if(float(i)==floor(position.z+.5)) {
      q=uF[i];
      vO=uO[i];
    }
    vec2 a=(uM.xy*.5+.5)*uT,b=vec2(q.x,uT.y-q.y),c=vec2(q.z,uT.y-q.w);
    float t=position.x;
    vec2 p=mix(mix(a,b,t),mix(b,c,t),t),r=mix(b-a,c-b,t);
    r/=max(1e-3,length(r));
    vS=position.y;
    p+=vec2(-r.y,r.x)*vS*1.2;
    gl_Position=vec4(p/uT*2.-1.,uM.z,1.);
  }
`,
    fragmentShader: `
uniform vec3 uC;
  varying float vS,vO;
  void main() {
    gl_FragColor=vec4(uC,vO*(1.-smoothstep(.3,1.,abs(vS))));
  }
`,
  })
  const fiosO = new THREE.Mesh(fiosG, fiosM)

  {
    const p: number[] = []
    const ix: number[] = []
    for (let k = 0; k < 8; k++) {
      for (let i = 0; i <= N3; i++) {
        const q = p.length / 3
        p.push(i / N3, -1, k, i / N3, 1, k)
        if (i < N3) {
          ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2)
        }
      }
    }
    fiosG.setAttribute("position", new THREE.Float32BufferAttribute(p, 3))
    fiosG.setIndex(ix)
  }
  lixo.push(fiosM, fiosG)
  fiosO.frustumCulled = false
  fiosO.renderOrder = 6
  fiosO.visible = false
  cena.add(fiosO)
  return { fiosM, fiosO }
}

export type Fios = ReturnType<typeof montaFios>
