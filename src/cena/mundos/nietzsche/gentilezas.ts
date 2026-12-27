import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { COMUM } from "../../../pintura/shaders"
import { faixa, limita, mix, suave } from "../../../util/conta"

export function* montaGentilezasNietzsche(
  cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Esculturas & Bichos & Gentilezas,
) {
  const {
    passeio,
    calmo,
    lixo,
    uniformes,
    V3,
    noChao,
    vivos,
    guardaGeo,
    fixa,
    rubro,
    loft,
    bola,
    ouro,
    passarinho,
    guarda1,
    grupoSolto,
    cor1,
    junto,
    esf,
    perto2,
    pegadas,
  } = cenario

  {
    for (const [dd, l, e] of [
      [74.5, -2.7, 1],
      [89.5, 2.6, 0.85],
      [75.2, -3.1, 0.7],
    ]) {
      const p = guarda1(noChao(dd, l), 0.5)
      const o = grupoSolto()
      const cor2 = e > 0.9 ? rubro : cor1("#f2c14e", "#a86a24")
      const folha1 = cor1("#8fae74", "#3f5d3c")
      o.position.copy(p)
      o.rotation.y = giro(dd) + 0.3
      junto(
        o,
        loft(
          [
            [0, -0.05, 0.02],
            [0.02, 0.3, 0.018],
            [-0.02, 0.62, 0.015],
            [0.03, 0.86, 0.012],
          ],
          7,
        ),
        folha1,
      )
      const flor1 = new THREE.Group()
      for (const s of [-1, 1]) {
        const f = junto(
          o,
          bola(12, 8, (w) => w.multiply(new V3(0.17, 0.02, 0.055))),
          folha1,
          s * 0.14,
          0.26 + (s > 0 ? 0.12 : 0),
          0,
        )
        f.rotation.z = s * 0.6
      }
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2
        const f = junto(
          flor1,
          bola(12, 8, (w) => w.multiply(new V3(0.1, 0.13, 0.03))),
          cor2,
          Math.sin(a) * 0.12,
          Math.cos(a) * 0.12,
          0,
        )
        f.rotation.z = -a
      }
      junto(flor1, esf(0.065, 1, 1, 0.6), ouro, 0, 0, 0.03)
      flor1.position.set(0.03, 0.9, 0.02)
      o.add(flor1)
      let k1 = 0
      vivos.push((t, dt) => {
        const quer = passeio.metroGuia > dd - 7
        if (!quer && dd - passeio.metro > 30) {
          k1 = 0
        }
        k1 = calmo.matches ? +quer : limita(k1 + (quer ? dt / 2.6 : 0))
        o.visible = k1 > 0.004 && perto2(dd, 34)
        if (!o.visible) {
          return
        }
        const c = suave(faixa(k1, 0, 0.7))
        o.scale.set(e * mix(0.4, 1, c), e * 1.15 * c, e * mix(0.4, 1, c))
        o.rotation.z = 0.05 * Math.sin(t * 1.1 + dd)
        flor1.scale.setScalar(Math.max(0.01, suave(faixa(k1, 0.5, 1))))
        flor1.rotation.x = -0.1
      })
    }
  }

  pegadas(140, 206, 0.5)
  yield

  {
    const P: number[] = []
    const S: number[] = []
    const N1 = 26
    for (let i = 0; i < N1; i++) {
      const p = noChao(mix(229, 256, (i + 0.5) / N1), (i % 2 ? 1 : -1) * (1.4 + ((i * 0.618) % 1) * 4.6), 0)
      P.push(p.x, p.y, p.z)
      S.push((i * 0.387) % 1)
    }
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(P, 3))
    q.setAttribute("aF", new THREE.Float32BufferAttribute(S, 1))
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: uniformes,
      vertexShader: `
attribute float aF;
  uniform float uTempo,uH,uVento;
  varying float vK,vF;
  void main() {
    vF=aF;
    float u=fract(uTempo*(.055+aF*.03)+aF*7.);
    vec3 p=position;
    p.y+=.5+u*4.6;
    p.x+=sin(u*9.+aF*20.)*.45+uVento*u*.9;
    p.z+=cos(u*7.+aF*13.)*.4;
    vec4 v=viewMatrix*vec4(p,1.);
    vK=smoothstep(0.,.12,u)*(1.-smoothstep(.965,1.,u))*smoothstep(1.2,3.,-v.z)*(1.-smoothstep(22.,34.,-v.z));
    gl_PointSize=uH*(.24+aF*.26)*smoothstep(0.,.16,u)*(1.+.35*smoothstep(.965,1.,u))/max(1.,-v.z);
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} varying float vK,vF;
  void main() {
    vec2 p=(gl_PointCoord-.5)*2.;
    float r=length(p), a=atan(p.y,p.x);
    if(r>1.) discard;
    float aro=smoothstep(.62,.96,r)*smoothstep(1.,.95,r);
    vec3 c=.5+.5*cos(6.283*(vec3(.0,.33,.67)+a*.16+r*.7+vF));
    c=mix(c,vec3(1.),.45);
    float br=smoothstep(.24,.05,length(p-vec2(-.38,-.42)))+.5*smoothstep(.14,.03,length(p-vec2(.42,.44)));
    float k=aro*.8+.10+br*.9;
    gl_FragColor=vec4(mix(c,vec3(1.),min(1.,br)),min(1.,k)*vK);
  }
`,
    })
    lixo.push(m)
    const o = new THREE.Points(q, m)
    o.frustumCulled = false
    o.renderOrder = 4
    passeio.palco.add(o)
    vivos.push(() => {
      o.visible = passeio.metro > 200 && passeio.metro < 258 && !calmo.matches
    })
  }

  for (const dd of [329.5, 338, 346.5, 355]) {
    const B = fixa(dd, 0, -0.1)
    const p = new V3(4.25, 0.72, 2.55).applyMatrix4(B)
    passarinho(
      p,
      giro(dd) - 2.2,
      new V3(9, 6.4, -6).applyMatrix4(B),
      () => passeio.metroGuia > dd - 15 && passeio.metroGuia < dd - 0.4,
      ["#c9745f", "#6b2f45", "#f0d3b4"],
      true,
      1.45,
    )
  }
}
