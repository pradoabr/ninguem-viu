import * as THREE from "three"
import { VOLTA_D } from "../../../caminho/trilho"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Volta } from "./volta"
import type { Totens } from "../kant/totens"
import { COMUM } from "../../../pintura/shaders"
import { faixa, limita } from "../../../util/conta"

export function montaFaixaQueAvanca(cenario: Base & Terreno & Materiais & Totens & Plantio & Ferramentas & Volta) {
  const { passeio, lixo, calmo, uniformes, emPe0, matriz, V3, guardaGeo, tinge, vivos, fv0, Ma, Es, FAIXAS, g } = cenario

  const lx = emPe0 ? 3 : 4.1
  const postos = [126, 130, 134, 138].map((v0, k) => ({ v0, h: 1.05 + k * 0.42, m: fv0(v0, lx, 0, -0.25) }))
  const aro = guardaGeo(new THREE.CylinderGeometry(0.262, 0.262, 0.19, 48, 1, true))
  const no = guardaGeo(new THREE.SphereGeometry(0.115, 14, 10).scale(1.15, 0.9, 0.75))
  const pontas = [-1, 1].map((q) => {
    const w = guardaGeo(new THREE.PlaneGeometry(0.17, 0.82, 1, 8).translate(0, -0.41, 0))
    const a = w.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      const y = a.getY(i)
      a.setX(i, a.getX(i) - q * y * 0.3)
      a.setZ(i, 0.05 * Math.sin(y * 4))
    }
    w.computeVertexNormals()
    return w
  })

  const vai: ((k: number, t2: number) => void)[] = []

  postos.forEach(({ h, m }, k) => {
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.2, 0.24, h + 0.75, 18)), m.clone().multiply(matriz(0, (h + 0.75) / 2, 0)), {
      angulo: 60,
    })
    Es.por(guardaGeo(new THREE.CylinderGeometry(0.215, 0.215, 0.07, 18)), m.clone().multiply(matriz(0, h + 0.76, 0)), {
      angulo: 60,
    })
    const [f1] = tinge(...FAIXAS[k])
    const o = new THREE.Group()
    const anel = new THREE.Mesh(aro.clone(), f1)
    const n0 = new THREE.Mesh(no, f1)
    const pt = pontas.map((w) => new THREE.Mesh(w, f1))
    lixo.push(anel.geometry)
    f1.side = THREE.DoubleSide
    o.applyMatrix4(m.clone().multiply(matriz(0, h, 0)))
    n0.position.z = 0.29
    pt.forEach((w) => w.position.set(0, -0.02, 0.31))
    o.add(anel, n0, ...pt)
    g.add(o)

    const prox = postos[k + 1]
    const N0 = 44
    let tira: THREE.Mesh | null = null
    if (prox) {
      const A = new V3(0, h, 0.1).applyMatrix4(m)
      const B0 = new V3(0, prox.h, 0.1).applyMatrix4(prox.m)
      const P0: number[] = []
      const U0: number[] = []
      const I0: number[] = []
      for (let i = 0; i <= N0; i++) {
        const u = i / N0
        const p = A.clone().lerp(B0, u)
        p.y -= Math.sin(u * Math.PI) * 0.34
        for (const y of [0.09, -0.09]) {
          P0.push(p.x, p.y + y, p.z)
          U0.push(u, y)
        }
        if (i < N0) {
          const q = i * 2
          I0.push(q, q + 1, q + 2, q + 1, q + 3, q + 2)
        }
      }
      const q = guardaGeo(new THREE.BufferGeometry())
      q.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3))
      q.setAttribute("aU", new THREE.Float32BufferAttribute(U0, 2))
      q.setIndex(I0)
      const cor = (i: number, j: number) => ({ value: new THREE.Color(FAIXAS[i][j]) })
      const fm = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { ...uniformes, uC1: cor(k, 0), uC2: cor(k + 1, 0), uE1: cor(k, 1), uE2: cor(k + 1, 1) },
        vertexShader: `
attribute vec2 aU;
  uniform float uTempo,uVento;
  varying vec2 vU;
  varying float vD,vO;
  void main() {
    vU=aU;
    float s=sin(aU.x*3.1416), o=sin(aU.x*13.-uTempo*1.7);
    vO=cos(aU.x*13.-uTempo*1.7);
    vec3 p=position;
    p.y+=s*o*.05;
    p.x+=s*(o*.09+uVento*.10)+aU.y*s*vO*.5;
    vec4 v=modelViewMatrix*vec4(p,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
        fragmentShader: `
${COMUM} uniform vec3 uC1,uC2,uE1,uE2;
  uniform float uPerto;
  varying vec2 vU;
  varying float vD,vO;
  void main() {
    float k=smoothstep(.22,.78,vU.x+(rd(vec2(vU.x*.5,vU.y*.9)).x-.5)*.5), l=.62+.34*vO+(rd(vU*vec2(.8,1.2)).y-.5)*.4;
    vec3 c=mix(mix(uE1,uE2,k),mix(uC1,uC2,k),smoothstep(.0,.75,l));
    c*=1.-.16*smoothstep(.062,.09,abs(vU.y));
    c=mix(c,ceuBase(gl_FragCoord.xy),pow(smoothstep(10.,uPerto,vD),.8));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.07),1.);
  }
`,
      })
      tira = new THREE.Mesh(q, fm)
      tira.frustumCulled = false
      g.add(tira)
      lixo.push(fm)
    }
    vai.push((x, t2) => {
      const volta0 = faixa(x, k, k + 0.3)
      const laco0 = faixa(x, k + 0.24, k + 0.34)
      const cai = faixa(x, k + 0.3, k + 0.52)
      anel.visible = volta0 > 0.02
      anel.geometry.setDrawRange(0, Math.floor(volta0 * 48) * 6)
      n0.scale.setScalar(Math.max(0.001, laco0))
      n0.visible = laco0 > 0.01
      pt.forEach((w, i) => {
        w.visible = cai > 0.01
        w.scale.y = Math.max(0.001, cai)
        w.rotation.z = (i ? 1 : -1) * 0.03 * Math.sin(t2 * 1.1 + i * 2 + k)
      })
      if (tira) {
        const c = limita((x - k - 0.34) / 0.66)
        tira.visible = c > 0.01
        tira.geometry.setDrawRange(0, Math.floor(c * N0) * 6)
      }
    })
  })

  let tip = 0

  vivos.push((t2, dt) => {
    if (!g.visible) {
      return
    }
    const q = passeio.volteia ? limita((passeio.andadoGuia - VOLTA_D - 121.5) / 4.1, 0, 4) : 0
    tip = calmo.matches || Math.abs(q - tip) > 2.4 ? q : tip + limita(q - tip, -2.2 * dt, 1.5 * dt)
    vai.forEach((f) => f(tip, t2))
  })
}
