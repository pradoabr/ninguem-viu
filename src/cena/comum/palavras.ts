import * as THREE from "three"
import { giro, lugar } from "../../caminho/trilho"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base, Entrega } from "../contexto"
import type { Totens } from "../mundos/kant/totens"
import { COMUM } from "../../pintura/shaders"

export function* montaPalavras(cenario: Base & Terreno & Materiais & Totens) {
  const { OCULTOS, renderizador, cena, lixo, uniformes, emPe0 } = cenario
  const toque = matchMedia("(pointer: coarse)").matches
  const palavras: {
    o: THREE.Object3D
    m: THREE.ShaderMaterial
    d: number
    w: number
    h: number
    sempre?: boolean | number
    achou: boolean
    base: THREE.Vector3
  }[] = []

  for (const [d, l, y, h, texto, sempre] of OCULTOS) {
    const el = document.createElement("canvas")
    el.width = 1024
    el.height = 128
    const c = el.getContext("2d")!
    const larg = { value: 0.6 }
    const escreve = () => {
      c.clearRect(0, 0, 1024, 128)
      c.font = "400 92px 'Josefin Sans', sans-serif"
      c.textAlign = "center"
      c.textBaseline = "middle"
      c.fillStyle = "#fff"
      c.fillText(texto, 512, 70, 1000)
      larg.value = Math.min(1000, c.measureText(texto).width) / 1024
    }
    escreve()
    document.fonts
      .load("400 92px 'Josefin Sans'")
      .then(() => {
        escreve()
        tx.needsUpdate = true
        renderizador.initTexture(tx)
      })
      .catch(() => {})
    const tx = new THREE.CanvasTexture(el)
    const g = new THREE.PlaneGeometry(h * 10.8, h * 3)
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: { ...uniformes, uTex: { value: tx }, uAchou: { value: 0 }, uLarg: larg },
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
  uniform float uAchou,uLarg;
  varying vec2 vUv;
  varying float vD;
  void main() {
    vec2 p=vUv-.5, q=gl_FragCoord.xy/uH;
    float perto=smoothstep(7.,10.5,vD)*(1.-smoothstep(24.,34.,vD));
    float a=texture2D(uTex,p*vec2(1.35,3.)+.5).a*max(tinta(),smoothstep(.35,1.,uAchou));
    float e=length(p*vec2(1.35/(uLarg*.76+.05),3./.98))+(rd(vUv*vec2(.6,.16)+uLarg).x-.5)*.7+(rd(vUv*vec2(2.2,.6)+uLarg).y-.5)*.5;
    e+=smoothstep(.34,.5,abs(p.x))*1.5+smoothstep(.36,.5,abs(p.y))*1.5;
    float k=smoothstep(0.,.3,uAchou*1.3-e)*smoothstep(0.,.1,uAchou);
    vec3 funda=mix(uSombra,uM,.18)*(.72+.3*rd(vUv*vec2(.8,.2)).y);
    vec3 c=mix(funda*(1.-.2*k*(1.-k)*4.),mix(uL,vec3(1.),.6),a);
    float f=max(k*.9,a)*perto;
    if(f<.01) discard;
    gl_FragColor=vec4(c,f);
  }
`,
    })
    const q = new THREE.Mesh(g, m)
    q.renderOrder = 40
    lugar(d, l * (emPe0 ? 0.55 : 1), y, q.position)
    q.rotation.y = giro(d)
    if (emPe0) {
      q.scale.setScalar(0.62)
    }
    cena.add(q)
    palavras.push({ o: q, m, d, w: h * 8, h, sempre, achou: false, base: q.position.clone() })
    lixo.push(tx, g, m)
  }

  yield
  return { toque, palavras }
}

export type Palavras = Entrega<typeof montaPalavras>
