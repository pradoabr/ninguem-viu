import * as THREE from "three"
import { lugar } from "../../caminho/trilho"
import type { Bocas } from "../base/bocas"
import type { Esculturas } from "../base/esculturas"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base, Entrega } from "../contexto"
import { mix, sorteio } from "../../util/conta"

export function* montaAr(cenario: Base & Terreno & Materiais & Bocas & Esculturas) {
  const { lixo, cena, poe, uniformes, acasoPedras, papelC, papelCL } = cenario
  const notas: { o: THREE.Object3D; d: number; l: number; y: number; r: number }[] = []

  {
    const g = new THREE.PlaneGeometry(0.56, 0.38, 10, 1)
    const p = g.attributes.position as THREE.BufferAttribute
    const onda = (x: number) => Math.sin(x * 5.2) * 0.05
    for (let i = 0; i < p.count; i++) {
      p.setZ(i, onda(p.getX(i)))
    }
    g.computeVertexNormals()
    const papel = papelC
    const papelL = papelCL
    const risco: number[] = []
    const risca: number[] = []
    const linha = (l: number[], pts: number[][]) => {
      for (let i = 1; i < pts.length; i++) {
        for (const [x, y] of [pts[i - 1], pts[i]]) {
          l.push(x, y, onda(x) + 0.004)
        }
      }
    }
    const reta = (l: number[], a: number, b: number, c: number, e: number) =>
      linha(
        l,
        Array.from({ length: 9 }, (_, i) => [mix(a, c, i / 8), mix(b, e, i / 8)]),
      )
    reta(risco, -0.28, 0.19, 0, -0.03)
    reta(risco, 0, -0.03, 0.28, 0.19)
    reta(risco, -0.28, -0.19, -0.07, 0.03)
    reta(risco, 0.28, -0.19, 0.07, 0.03)
    for (let k = 0; k < 5; k++) {
      reta(risca, -0.21, 0.12 - k * 0.06, [0.2, 0.16, 0.21, 0.05, 0.18][k], 0.12 - k * 0.06)
    }
    const gravuras = [risco, risca].map((l) => {
      const b = new THREE.BufferGeometry()
      b.setAttribute("position", new THREE.Float32BufferAttribute(l, 3))
      lixo.push(b)
      return b
    })
    const q = sorteio(91)
    for (const [de, ate, n] of [
      [56, 150, 26],
      [238, 292, 16],
      [384, 408, 5],
    ]) {
      for (let i = 0; i < n; i++) {
        const o = poe(g, papel, papelL, 60)
        const gravura = gravuras[i % 2]
        const verso = new THREE.LineSegments(gravura, papelL)
        verso.position.z = -0.009
        o.add(new THREE.LineSegments(gravura, papelL), verso)
        cena.add(o)
        const lado = (i % 2 ? 1 : -1) * (0.75 + q() * q() * 6)
        notas.push({ o, d: mix(de, ate, (i + q()) / n), l: lado, y: 1.2 + q() * 3.4, r: q() * 6 })
      }
    }
  }

  yield
  const poG = new THREE.BufferGeometry()
  {
    const p: number[] = []
    const s: number[] = []
    for (let i = 0; i < 1100; i++) {
      const v = lugar(acasoPedras() * 440, (acasoPedras() - 0.5) * 34, acasoPedras() * 13)
      p.push(v.x, v.y, v.z)
      s.push(acasoPedras())
    }
    poG.setAttribute("position", new THREE.Float32BufferAttribute(p, 3))
    poG.setAttribute("aT", new THREE.Float32BufferAttribute(s, 1))
  }

  const poM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...uniformes, uT: { value: 0 }, uP: { value: 1 } },
    vertexShader: `
attribute float aT;
  uniform float uT,uP;
  varying float vA;
  void main() {
    vec3 p=position;
    float a=aT*40.;
    p+=vec3(sin(uT*.13+a),sin(uT*.17+a*2.)*.7,cos(uT*.11+a))*1.3;
    vec4 v=modelViewMatrix*vec4(p,1.);
    float d=-v.z;
    vA=smoothstep(1.,4.,d)*(1.-smoothstep(16.,34.,d));
    gl_PointSize=clamp((22.+30.*aT)/d,1.,7.)*uP;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
uniform vec3 uL;
  varying float vA;
  void main() {
    float d=length(gl_PointCoord-.5);
    gl_FragColor=vec4(mix(uL,vec3(1.),.4),smoothstep(.5,.15,d)*vA*.8);
  }
`,
  })

  const poeira = new THREE.Points(poG, poM)
  poeira.frustumCulled = false
  cena.add(poeira)
  lixo.push(poG, poM)
  return { notas, poM }
}

export type Ar = Entrega<typeof montaAr>
