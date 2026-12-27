import * as THREE from "three"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import { COMUM } from "../../pintura/shaders"
import { faixa, limita, mix, suave } from "../../util/conta"

export function* montaBichos(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Esculturas) {
  const { passeio, calmo, lixo, poe, uniformes, V3, guardaGeo, tinge, escuro, voltaCurta, vivos, loft, ouro } = cenario

  const asaG = (p: number[][]) => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.splineThru([...p.map(([x, y]) => new THREE.Vector2(x, y)), new THREE.Vector2(0, 0)])
    return guardaGeo(new THREE.ShapeGeometry(s, 8).rotateX(Math.PI / 2))
  }

  const alado = (
    corpo: THREE.BufferGeometry,
    mC: THREE.ShaderMaterial,
    asas: [THREE.BufferGeometry, number][],
    mA: THREE.ShaderMaterial,
    mL: THREE.ShaderMaterial | null,
  ) => {
    const o = new THREE.Group()
    const eixos = [-1, 1].map((s) => {
      const x = new THREE.Group()
      for (const [q, em] of asas) {
        const n = mL ? poe(q, mA, mL, 20) : new THREE.Mesh(q, mA)
        n.position.x = em
        x.add(n)
      }
      x.scale.z = s
      o.add(x)
      return x
    })
    o.add(new THREE.Mesh(corpo, mC))
    passeio.palco.add(o)
    o.visible = false
    return { o, eixos, bate: (a: number) => eixos.forEach((x, i) => (x.rotation.x = (i ? -1 : 1) * a)) }
  }

  const asaCima = [
    [0.05, 0.1],
    [0.16, 0.36],
    [0.08, 0.5],
    [-0.06, 0.4],
    [-0.06, 0.12],
  ]
  const asaBaixo = [
    [-0.02, 0.1],
    [-0.05, 0.3],
    [-0.2, 0.33],
    [-0.26, 0.18],
    [-0.1, 0.04],
  ]
  const asaFina = [
    [0.03, 0.12],
    [0.05, 0.4],
    [0.02, 0.56],
    [-0.03, 0.4],
    [-0.02, 0.12],
  ]

  const borboleta = (a: string, b: string, linha = true) => {
    const [m, l] = tinge(a, b)
    return alado(
      loft(
        [
          [-0.2, 0, 0.008],
          [-0.1, 0, 0.022],
          [0.02, 0, 0.03],
          [0.1, 0.004, 0.024],
          [0.13, 0.004, 0.006],
        ],
        7,
      ),
      escuro,
      [
        [asaG(asaCima), 0.03],
        [asaG(asaBaixo), -0.01],
      ],
      m,
      linha ? l : null,
    )
  }

  const voador = (q: ReturnType<typeof alado>, ritmo: number, segue = 4) => {
    const antesP2 = new V3()
    const anda2 = new V3()
    let posta = false
    let f = 0
    let calma2 = 0
    return (alvoP: THREE.Vector3, pousa: boolean, t: number, dt: number) => {
      const p = q.o.position
      if (!posta || p.distanceTo(alvoP) > 14) {
        p.copy(alvoP)
        posta = true
      }
      antesP2.copy(p)
      p.lerp(alvoP, dt ? 1 - Math.exp(-dt * segue * (pousa ? 1.5 : 1)) : 1)
      anda2.copy(p).sub(antesP2)
      calma2 = calmo.matches ? 1 : limita(calma2 + (pousa && p.distanceTo(alvoP) < 0.12 ? dt : -dt) / 0.35)
      if (calma2 < 0.5 && anda2.lengthSq() > 1e-7) {
        q.o.rotation.y += voltaCurta(Math.atan2(-anda2.z, anda2.x) - q.o.rotation.y) * (1 - Math.exp(-dt * 5))
      }
      f += dt * ritmo
      q.bate(mix(0.2 + 0.85 * Math.sin(f), 0.95 + 0.4 * Math.sin(t * 1.6), calma2))
    }
  }

  const passarinho = (
    pouso: THREE.Vector3,
    rumo: number,
    de: THREE.Vector3,
    vem: () => boolean,
    cores: [string, string, string?],
    belisca: boolean,
    tam = 1,
  ) => {
    const [m, l] = tinge(cores[0], cores[1])
    const [peito] = tinge(cores[2] ?? "#f6dfb8", "#b98a5c")
    const corpo = loft(
      [
        [-0.34, 0.12, 0.012, 0.03],
        [-0.2, 0.105, 0.022, 0.04],
        [-0.12, 0.1, 0.06],
        [0, 0.1, 0.09],
        [0.09, 0.14, 0.085],
        [0.15, 0.19, 0.05],
        [0.17, 0.21, 0.01],
      ],
      12,
    )
    const q = alado(
      corpo,
      m,
      [
        [
          asaG([
            [0.05, 0.12],
            [-0.02, 0.34],
            [-0.12, 0.42],
            [-0.16, 0.26],
            [-0.14, 0.06],
          ]),
          0.04,
        ],
      ],
      m,
      l,
    )
    const cab = new THREE.Group()
    const ad = (
      g: THREE.BufferGeometry,
      mm: THREE.ShaderMaterial,
      x: number,
      y: number,
      zz: number,
      pai: THREE.Object3D = cab,
    ) => {
      const n = new THREE.Mesh(g, mm)
      n.position.set(x, y, zz)
      pai.add(n)
      return n
    }
    ad(guardaGeo(new THREE.SphereGeometry(0.072, 16, 12)), m, 0, 0, 0)
    ad(guardaGeo(new THREE.ConeGeometry(0.02, 0.07, 8).rotateZ(-Math.PI / 2)), ouro, 0.095, -0.008, 0)
    for (const s of [-1, 1]) {
      ad(guardaGeo(new THREE.SphereGeometry(0.012, 8, 6)), escuro, 0.042, 0.018, s * 0.056)
      ad(guardaGeo(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 5)), escuro, 0, 0.015, s * 0.03, q.o)
    }
    ad(guardaGeo(new THREE.SphereGeometry(0.075, 14, 10).scale(1.1, 0.95, 0.85)), peito, 0.055, 0.105, 0, q.o)
    cab.position.set(0.14, 0.225, 0)
    q.o.add(cab)
    q.o.scale.setScalar(tam)
    const ida = pouso.clone().sub(de)
    const rumoV = Math.atan2(-ida.z, ida.x)
    let p = 0
    let olha2 = 0
    let indo = false
    vivos.push((t, dt) => {
      const quer = vem()
      p = calmo.matches || !dt ? +quer : limita(p + (quer ? dt : -dt) / 2.1)
      q.o.visible = p > 0.002
      if (!q.o.visible) {
        return
      }
      if (p < 1) {
        indo = quer
      }
      const u = suave(p)
      const voa2 = 1 - faixa(p, 0.9, 1)
      const k = Math.floor(t * 0.9)
      const sorte = Math.abs(Math.sin(k * 12.9898) * 43758.5) % 1
      const pulo = p === 1 && t % 6.3 < 0.28 ? Math.sin(((t % 6.3) / 0.28) * Math.PI) * 0.06 : 0
      const bica = belisca && p === 1 && t % 4.7 < 1.5 ? Math.abs(Math.sin((t % 4.7) * 6.3)) : 0
      q.o.position.lerpVectors(de, pouso, u)
      q.o.position.y += Math.sin(Math.PI * u) * 0.5 + pulo * tam
      q.o.rotation.y =
        voa2 > 0.5
          ? indo
            ? rumoV
            : rumoV + Math.PI
          : q.o.rotation.y + voltaCurta(rumo - q.o.rotation.y) * (1 - Math.exp(-dt * 7))
      q.o.rotation.z = -0.75 * bica + 0.25 * voa2
      for (const x of q.eixos) {
        x.scale.z = Math.sign(x.scale.z) * mix(0.3, 1, voa2)
      }
      q.bate(voa2 > 0.02 ? 0.15 + 0.95 * Math.sin(t * 30) * voa2 : -0.5)
      olha2 += ((sorte - 0.5) * 2.2 * (1 - voa2) * (1 - bica) - olha2) * (1 - Math.exp(-dt * 16))
      cab.rotation.y = olha2
    })
  }

  const soproG = guardaGeo(new THREE.PlaneGeometry(1.6, 1.6))
  const sopro2 = (i: number) => {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { ...uniformes, uS: { value: i * 0.37 }, uO: { value: 0 }, uC1: { value: new THREE.Color(1, 0.98, 0.95) } },
      vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
      fragmentShader: `
${COMUM} uniform float uS,uO;
  uniform vec3 uC1;
  varying vec2 vUv;
  void main() {
    vec2 p=(vUv-.5)*2.;
    float e=length(p)*1.15+(rd(vUv*.3+uS).x-.5)*.9;
    gl_FragColor=vec4(uC1,smoothstep(.95,.1,e)*uO);
  }
`,
    })
    lixo.push(m)
    const o = new THREE.Mesh(soproG, m)
    o.renderOrder = 3
    o.visible = false
    passeio.palco.add(o)
    return o
  }

  const rodaG = guardaGeo(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2))
  const roda2 = (cor: string) => {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...uniformes, uK: { value: 0 }, uCor: { value: new THREE.Color(cor) } },
      vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
      fragmentShader: `
${COMUM} uniform float uK;
  uniform vec3 uCor;
  varying vec2 vUv;
  void main() {
    float r=length((vUv-.5)*2.)+(rd(vUv*.6).x-.5)*.07;
    float a=smoothstep(.07,.0,abs(r-uK*.88))+.55*smoothstep(.05,.0,abs(r-uK*.55));
    gl_FragColor=vec4(uCor,a*(1.-uK)*.85);
  }
`,
    })
    lixo.push(m)
    const o = new THREE.Mesh(rodaG, m)
    o.renderOrder = 2
    o.visible = false
    passeio.palco.add(o)
    return {
      o,
      k: (u: number) => {
        o.visible = u > 0 && u < 1
        m.uniforms.uK.value = 1 - (1 - u) * (1 - u)
      },
    }
  }

  yield
  return { asaG, alado, asaFina, borboleta, voador, passarinho, sopro2, roda2 }
}

export type Bichos = Entrega<typeof montaBichos>
