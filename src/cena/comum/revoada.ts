import * as THREE from "three"
import { lugar } from "../../caminho/trilho"
import type { Arvores } from "../base/arvores"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"
import { limita } from "../../util/conta"

export function montaRevoada(cenario: Base & Terreno & Materiais & Ferramentas & Arvores) {
  const { passeio, ambiente, cena, lixo, calmo, uniformes, guardaGeo, vivos, acasoPlantas } = cenario
  const bandos: { o: THREE.Mesh; u: THREE.ShaderMaterial; de: number; ate: number }[] = []

  for (const [dd, l, y, n, de, ate, sx] of [
    ambiente.bando,
    [122, 5, 7, 46, 108, 146, -1],
    [212, 20, 20, 24, 168, 206, -1],
    [306, -26, 9, 30, 282, 326, 1],
    [366, 18, 9, 26, 340, 376, -1],
  ]) {
    const P: number[] = []
    const C: number[] = []
    const S1: number[] = []
    const c0 = lugar(dd, l, y)
    for (let i = 0; i < n; i++) {
      const c = [c0.x + (acasoPlantas() - 0.5) * 9, c0.y + (acasoPlantas() - 0.5) * 5, c0.z + (acasoPlantas() - 0.5) * 9]
      const e = 0.24 + acasoPlantas() * 0.2
      const f = acasoPlantas()
      for (const s1 of [-1, 1]) {
        for (const [x, zz] of [
          [0, 0.2],
          [0, -0.16],
          [s1 * 0.8, 0.14],
          [s1 * 0.8, 0.14],
          [0, -0.16],
          [s1 * 0.72, -0.14],
          [s1 * 0.8, 0.14],
          [s1 * 0.72, -0.14],
          [s1 * 1.7, -0.36],
          [0, 0.55],
          [s1 * 0.1, 0],
          [0, -0.62],
        ]) {
          P.push(x * e, 0, zz * e)
          C.push(...c)
          S1.push(f)
        }
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3))
    g.setAttribute("aC", new THREE.Float32BufferAttribute(C, 3))
    g.setAttribute("aF", new THREE.Float32BufferAttribute(S1, 1))
    const u = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: { ...uniformes, uVai: { value: 0 }, uSx: { value: sx } },
      vertexShader: `
attribute vec3 aC;
  attribute float aF;
  uniform float uTempo,uVai,uSx;
  varying float vD;
  void main() {
    float v=max(0.,uVai*1.35-aF*.35);
    vec3 c=aC+vec3(uSx*(v*30.+sin(v*7.+aF*6.)*3.),v*v*24.+sin(v*9.+aF*9.)*1.6,-v*26.+cos(v*6.+aF*5.)*3.);
    vec3 p=position;
    float b=sin(uTempo*(8.+aF*4.)+aF*40.);
    p.y+=abs(p.x)*b*.62-.35*p.x*p.x*(b*.5+.6);
    p.x*=.8+.2*abs(b);
    float r=-uSx*1.0+sin(v*7.+aF*6.)*.5;
    p.xz=mat2(cos(r),-sin(r),sin(r),cos(r))*p.xz;
    vec4 q=viewMatrix*vec4(c+p,1.);
    vD=-q.z;
    gl_Position=projectionMatrix*q;
  }
`,
      fragmentShader: `
${COMUM} uniform float uVai,uPerto;
  varying float vD;
  void main() {
    vec3 c=mix(mix(uTraco,uSombra,.3),ceuBase(gl_FragCoord.xy),pow(smoothstep(14.,uPerto*1.2,vD),1.2));
    gl_FragColor=vec4(vira(c),smoothstep(0.,.06,uVai)*(1.-smoothstep(.86,1.,uVai))*smoothstep(1.,4.,vD));
  }
`,
    })
    const o = new THREE.Mesh(g, u)
    o.frustumCulled = false
    cena.add(o)
    lixo.push(u)
    bandos.push({ o, u, de, ate })
  }

  vivos.push(() => {
    for (const b of bandos) {
      const k = limita((passeio.metro - b.de) / (b.ate - b.de))
      b.u.uniforms.uVai.value = k
      b.o.visible = k > 0 && k < 1 && !calmo.matches
    }
  })
}
