import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Bocas } from "../../base/bocas"
import type { Materiais } from "../../base/materiais"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "./totens"
import { MUNDOS } from "../../../pensadores/mundos"
import { COMUM } from "../../../pintura/shaders"

export function montaFitas(cenario: Base & Terreno & Materiais & Bocas & Totens) {
  const { passeio, lixo, uniformes, acasoPedras, emPe0 } = cenario
  const fitaG = new THREE.PlaneGeometry(1, 1, 150, 1)
  lixo.push(fitaG)
  const fitas: THREE.ShaderMaterial[] = []
  const nasce = MUNDOS.kant.ACHADOS[1]
  const no = lugar(nasce.d, nasce.lado * (emPe0 ? 0.42 : 1.2), nasce.y)

  for (let k = 0; k < 11; k++) {
    const m = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        ...uniformes,
        uT: { value: 0 },
        uSolta: { value: 0 },
        uK: { value: k },
        uLarg: { value: 0.35 + (k % 4) * 0.22 },
        uP0: {
          value: lugar(nasce.d + 6 + acasoPedras() * 34 - (k % 3) * 14, (acasoPedras() - 0.5) * 34, 24 + acasoPedras() * 12),
        },
        uP1: { value: lugar(nasce.d + 5 + acasoPedras() * 14, (acasoPedras() - 0.5) * 18, 9 + acasoPedras() * 6) },
        uP2: { value: no },
      },
      vertexShader: `
uniform float uT,uSolta,uK,uLarg;
  uniform vec3 uP0,uP1,uP2;
  varying float vS;
  varying float vD;
  varying float vF;
  varying float vL;
  vec3 eixo(float s) {
    vec3 a=mix(uP0,uP1,s), b=mix(uP1,uP2,s);
    vec3 p=mix(a,b,s);
    float e=sin(s*3.1416);
    p+=vec3(sin(s*8.-uT*.8+uK*2.1),.5*cos(s*6.-uT*.65+uK),cos(s*7.-uT*.7+uK*1.3))*(.9+uSolta*2.)*e;
    p.y+=uSolta*uSolta*(30.+uK*2.)*(.4+.6*s);
    p.x+=uSolta*s*7.*sin(uK*1.9);
    return p;
  }
  void main() {
    float s=position.x+.5;
    vS=s;
    vec3 p=eixo(s), q=eixo(s+.03);
    vec3 d=normalize(q-p+vec3(1e-4));
    vec3 n=normalize(cross(d,normalize(vec3(sin(s*4.+uK-uT*.3),.4,cos(s*4.+uK)))));
    float w=uLarg*(.04+.96*pow(1.-s,.6))*smoothstep(0.,.05,s);
    vF=n.y;
    vL=position.y;
    vec4 v=viewMatrix*vec4(p+n*position.y*2.*w,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} uniform float uPerto,uSolta;
  varying float vS;
  varying float vD;
  varying float vF;
  varying float vL;
  void main() {
    vec2 qf=vec2(vS*2.6,vL*.16);
    float pg=rd(qf).x*.6+rd(qf*3.1).y*.4, be=abs(vL)*2.;
    vec3 c=mix(vec3(.56,.15,.24),vec3(.86,.40,.38),clamp(smoothstep(-.7,.8,vF)*.75+(pg-.5)*1.5+.12,0.,1.));
    c=mix(c,vec3(.95,.66,.60),.45*smoothstep(.56,.72,pg));
    c*=1.-.20*smoothstep(.80,.97,be+(pg-.5)*.1);
    float fio=rd(vec2(vS*.8,vL*.9)).y;
    c*=1.-.10*smoothstep(.55,.7,fio);
    float f=pow(smoothstep(14.,uPerto*1.1,vD),.9);
    gl_FragColor=vec4(vira(mix(c,ceuBase(gl_FragCoord.xy),f)),(1.-uSolta*uSolta)*smoothstep(.3,2.,vD));
  }
`,
    })
    const q = new THREE.Mesh(fitaG, m)
    q.frustumCulled = false
    passeio.palco.add(q)
    fitas.push(m)
    lixo.push(m)
  }

  return { fitas }
}

export type Fitas = ReturnType<typeof montaFitas>
