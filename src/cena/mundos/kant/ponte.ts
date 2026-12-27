import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Bocas } from "../../base/bocas"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Placas } from "../../base/placas"
import type { Terreno } from "../../base/terreno"
import type { Base, Entrega } from "../../contexto"
import { perfil } from "../../../figuras/perfil"
import { COMUM } from "../../../pintura/shaders"

export function* montaPonte(cenario: Base & Terreno & Materiais & Pecas & Bocas & Placas) {
  const { passeio, relevo, lixo, poe, uniformes, extruda, arcoForma, poeColuna, acasoPedras, placa, viradas } = cenario
  const vaoG = extruda(arcoForma(5.6, 7, 4.2, 5.8, 0.05), 5)
  const mureta = new THREE.BoxGeometry(0.35, 0.8, 5.6)

  for (let i = 0; i < 8; i++) {
    const d = 283 + i * 5.6
    for (let n = 0; n < 3; n++) {
      const a = poe(vaoG)
      lugar(d, 0, -7 - n * 7, a.position)
      a.rotation.y = giro(d) + Math.PI / 2
      passeio.palco.add(a)
    }
    for (const s of [-1, 1]) {
      const b = poe(mureta)
      lugar(d, s * 2.5, 0.4, b.position)
      b.rotation.y = giro(d)
      passeio.palco.add(b)
    }
  }

  for (const [d, l, t, e] of [
    [290, -30, 1, 1.3],
    [300, 34, 1, 1.5],
    [312, -44, 0, 1.6],
    [318, 22, 0, 1.2],
    [326, -18, 2, 1.1],
    [334, 40, 1, 1.2],
  ]) {
    poeColuna(d, l, t, e)
  }
  const dono = placa(perfil("#3a2a2a", null, false), 1.75)
  lugar(326, 2.6, 0, dono.position)
  dono.position.y = relevo(dono.position.x, dono.position.z)
  passeio.palco.add(dono)
  viradas.push(dono)
  const nuvG = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
  lixo.push(nuvG)
  const nuvens: THREE.Mesh[] = []

  for (let i = 0; i < 13; i++) {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { ...uniformes, uS: { value: i * 0.37 } },
      vertexShader: `
varying vec2 vUv;
  varying vec3 vW;
  void main() {
    vUv=uv;
    vec4 w=modelMatrix*vec4(position,1.);
    vW=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`,
      fragmentShader: `
${COMUM} uniform float uS;
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    vec2 p=(vUv-.5)*2.;
    float e=length(p)+(rd(vUv*.32+uS).x-.5)*1.1+(rd(vUv*.9+uS).y-.5)*.4;
    float t=.72-e;
    float a=smoothstep(0.,.06+.4*rd(vUv*.5+uS).z,t)*.8*(1.-smoothstep(.62,.96,max(abs(p.x),abs(p.y))));
    if(a<.01) discard;
    gl_FragColor=vec4(vira(mix(mix(uL,vec3(1.),.35),uM,.62*smoothstep(.55,0.,t)+.16*rd(vUv*1.3).z)),a);
  }
`,
    })
    const q = new THREE.Mesh(nuvG, m)
    lugar(278 + acasoPedras() * 50, (i % 2 ? 1 : -1) * (7 + acasoPedras() * 38), -7 - acasoPedras() * 9, q.position)
    q.scale.set(18 + acasoPedras() * 20, 1, 9 + acasoPedras() * 9)
    passeio.palco.add(q)
    nuvens.push(q)
    lixo.push(m)
  }

  yield
  return { dono, nuvens }
}

export type Ponte = Entrega<typeof montaPonte>
