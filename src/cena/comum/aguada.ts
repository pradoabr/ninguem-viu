import * as THREE from "three"
import type { Chao } from "../base/chao"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"

export function montaAguada(cenario: Base & Terreno & Materiais & Chao) {
  const { cena, lixo, uniformes, fundoG } = cenario

  const lavaM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      ...uniformes,
      uK: { value: 0 },
      uPara: { value: new THREE.Color("#dfe3df") },
      uPonto: { value: new THREE.Vector2(0.2, 0.2) },
      uBuraco: { value: 0 },
    },
    vertexShader: `
void main() {
    gl_Position=vec4(position.xy,0.,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform float uK,uBuraco;
  uniform vec3 uPara;
  uniform vec2 uPonto;
  void main() {
    vec2 q=gl_FragCoord.xy/uH;
    float e=length((gl_FragCoord.xy-uPonto*uTela)/max(uTela.x,uTela.y))*.8+(rd(q*.35).x-.5)*.75+(rd(q*1.2).y-.5)*.28;
    float t=uK*1.75-.35-e;
    float a=smoothstep(0.,.10,t);
    if(uBuraco>0.) {
      float b=length((gl_FragCoord.xy-uPonto*uTela)/max(uTela.x,uTela.y))+(rd(q*.35).x-.5)*.16;
      gl_FragColor=vec4(uPara,smoothstep(uBuraco*.45,uBuraco,b));
      return;
    }
    vec3 c=mix(uPara,vec3(.55,.66,.73),.42*step(.3,uPara.r)*smoothstep(0.,.02,t)*(1.-smoothstep(.02,.16,t))+.10*(rd(q*.6).z-.3));
    gl_FragColor=vec4(c*(1.+grao()*.06),a);
  }
`,
  })

  const lava = new THREE.Mesh(fundoG, lavaM)
  lava.frustumCulled = false
  lava.renderOrder = 80
  lava.visible = false
  cena.add(lava)
  lixo.push(lavaM)
  return { lavaM, lava }
}

export type Aguada = ReturnType<typeof montaAguada>
