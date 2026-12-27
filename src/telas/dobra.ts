import * as THREE from "three"
import { COMUM } from "../pintura/shaders"
import { suave } from "../util/conta"

type Dobra = { p: number[][]; c: number; e: number[] }

const DOBRAS: Dobra[][] = (() => {
  const tri = (a: number[], b: number[], q: number[], c = 0): Dobra => ({ p: [a, b, q], c, e: [1, 1, 1] })
  const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

  const area = (x: Dobra) => {
    const [a, b, c] = x.p.map((_, i) => dist(x.p[(i + 1) % 3], x.p[(i + 2) % 3]))
    const s = (a + b + c) / 2
    return Math.sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c)))
  }

  const enche = (l: Dobra[]) => {
    while (l.length < 24) {
      const j = l.reduce((m, x, i) => (area(x) > area(l[m]) ? i : m), 0)
      const x = l[j]
      const o = [0, 1, 2].reduce(
        (m, i) => (dist(x.p[(i + 1) % 3], x.p[(i + 2) % 3]) > dist(x.p[(m + 1) % 3], x.p[(m + 2) % 3]) ? i : m),
        0,
      )
      const a = (o + 1) % 3
      const b = (o + 2) % 3
      const meio = x.p[a].map((v, i) => (v + x.p[b][i]) / 2)
      l.splice(
        j,
        1,
        { p: [x.p[a], meio, x.p[o]], c: x.c, e: [0, x.e[b], x.e[o]] },
        { p: [meio, x.p[b], x.p[o]], c: x.c, e: [x.e[a], 0, x.e[o]] },
      )
    }
    const peso = (x: Dobra) => x.p.reduce((s, q) => s + q[0] + q[1] * 0.35 + q[2] * 0.2, 0)
    return l.sort((a, b) => peso(a) - peso(b))
  }

  const folha: Dobra[] = []
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      const x = (i / 3) * 2 - 1
      const X = ((i + 1) / 3) * 2 - 1
      const y = (j / 4) * 2 - 1
      const Y = ((j + 1) / 4) * 2 - 1
      folha.push(
        { ...tri([x, y, 0], [X, y, 0], [X, Y, 0]), e: [0, 0, 0] },
        { ...tri([x, y, 0], [X, Y, 0], [x, Y, 0]), e: [0, 0, 0] },
      )
    }
  }

  const W = 1
  const H = 0.68
  const C = [0, -0.06, 0.05]
  const env = [
    tri([-W, -H, -0.02], [W, -H, -0.02], [W, H, -0.02]),
    tri([-W, -H, -0.02], [W, H, -0.02], [-W, H, -0.02]),
    tri([-W, -H, 0], [-W, H, 0], C),
    tri([W, -H, 0], [W, H, 0], C),
    tri([-W, -H, 0.01], [W, -H, 0.01], [0, 0.04, 0.08]),
    tri([-W, H, 0.02], [W, H, 0.02], [0, -0.16, 0.14], 1),
    tri([-0.12, -0.14, 0.19], [0.12, -0.14, 0.19], [0, 0.0, 0.17], 2),
    tri([-0.12, -0.14, 0.19], [0.12, -0.14, 0.19], [0, -0.28, 0.17], 2),
  ]

  const barco = [1, -1].flatMap((s) => {
    const L = [-1.05, 0.02, 0]
    const R = [1.05, 0.02, 0]
    const F = [0, -0.14, 0.3 * s]
    const a = [-0.56, -0.56, 0.05 * s]
    const b = [0.56, -0.56, 0.05 * s]
    const T = [0, 0.76, 0]
    const q = [0, -0.05, 0.13 * s]
    return [tri(L, a, F), tri(a, b, F), tri(b, R, F), tri([-0.5, -0.05, 0], q, T, 1), tri(q, [0.5, -0.05, 0], T, 1)]
  })

  const ave = [1, -1].flatMap((s) => {
    const A = [0.34, 0.06, 0]
    const K = [-0.34, 0.06, 0]
    const M = [0, 0.1, 0]
    const w = [-0.16, 0.78, 0.85 * s]
    const w2 = [-0.52, 0.66, 0.66 * s]
    return [
      tri(A, [0, -0.36, 0.12 * s], K),
      tri(A, [0.12, -0.24, 0.09 * s], [0.76, 0.56, 0]),
      tri([0.76, 0.56, 0], [0.68, 0.42, 0.02 * s], [1.05, 0.36, 0], 1),
      tri(K, [-0.12, -0.24, 0.09 * s], [-1.05, 0.42, 0]),
      tri(A, M, w),
      tri(M, K, w2, 1),
      tri(M, w, w2, 1),
    ]
  })

  const estrela = [1, -1].flatMap((s) =>
    Array.from({ length: 12 }, (_, k) => {
      const p = (i: number) => {
        const a = (i / 12) * Math.PI * 2 + Math.PI / 2
        const r = i % 2 ? 0.42 : 1
        return [Math.cos(a) * r, Math.sin(a) * r, 0]
      }
      return tri([0, 0, 0.22 * s], p(k), p(k + 1), k % 2)
    }),
  )

  return [folha, env, barco, ave, estrela].map(enche)
})()

export function criaDobra(G: Record<string, { value: any }>, cor: string, lixo: { dispose(): void }[]) {
  const N = 24 * 3
  const geo = new THREE.BufferGeometry()
  const P = new Float32Array(N * 3)
  const E = new Float32Array(N * 3)
  const C = new Float32Array(N)
  const B = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    B[i * 3 + (i % 3)] = 1
  }
  geo.setAttribute("position", new THREE.BufferAttribute(P, 3))
  geo.setAttribute("aE", new THREE.BufferAttribute(E, 3))
  geo.setAttribute("aC", new THREE.BufferAttribute(C, 1))
  geo.setAttribute("aB", new THREE.BufferAttribute(B, 3))

  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    uniforms: { ...G, uCor: { value: new THREE.Color(cor) }, uAlfa: { value: 0 } },
    vertexShader: `
attribute vec3 aE,aB;
  attribute float aC;
  varying vec3 vP,vE,vB,vO;
  varying float vC;
  void main() {
    vE=aE;
    vB=aB;
    vC=aC;
    vO=position;
    vec4 v=modelViewMatrix*vec4(position,1.);
    vP=v.xyz;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
${COMUM} uniform vec3 uCor;
  uniform float uAlfa;
  varying vec3 vP,vE,vB,vO;
  varying float vC;
  void main() {
    vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
    if(n.z<0.) n=-n;
    float l=clamp(dot(n,normalize(vec3(-.45,.75,.62))),0.,1.);
    vec3 cl=mix(mix(vec3(.985,.95,.875),mix(uCor,vec3(1.),.18),clamp(vC,0.,1.)),vec3(.79,.24,.2),clamp(vC-1.,0.,1.)), es=mix(cl*cl*.8,cl*vec3(.78,.76,.85),.7);
    float g=rd(vO.xy*.22+.1).x*.6+rd(vO.xy*.7).y*.4;
    vec3 c=mix(es,cl,smoothstep(.12,.78,l+(g-.5)*.34));
    c*=.94+.1*g;
    vec3 e=mix(vec3(9.),vB/max(fwidth(vB),1e-5),step(.35,vE));
    float f=min(e.x,min(e.y,e.z));
    c=mix(c*.62,c,smoothstep(.4,2.2,f));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.06),uAlfa);
  }
`,
  })

  const o = new THREE.Mesh(geo, mat)
  o.frustumCulled = false
  o.renderOrder = 60
  o.visible = false
  o.onBeforeRender = (R) => R.clearDepth()
  lixo.push(geo, mat)

  const muda = (a: number, b: number, k: number, t: number) => {
    const f = k < 0.5 ? a : b
    const fecha = suave(1 - Math.abs(2 * k - 1)) * Math.PI * 0.485
    const co = Math.cos(fecha)
    const se = Math.sin(fecha)
    for (let j = 0; j < 24; j++) {
      const A = DOBRAS[f][j]
      for (let i = 0; i < 3; i++) {
        const n = j * 3 + i
        const [x, y, z] = A.p[i]
        const ax = Math.abs(x)
        const asa = f === 3 ? Math.abs(z) * 0.3 * Math.sin(t * 2.1) : 0
        P[n * 3] = x * co + Math.sign(x) * z * se * 0.4
        P[n * 3 + 1] = y + asa
        P[n * 3 + 2] = z * co - ax * se
        E[n * 3] = A.e[0]
        E[n * 3 + 1] = A.e[1]
        E[n * 3 + 2] = A.e[2]
        C[n] = A.c
      }
    }
    for (const x of ["position", "aE", "aC"]) {
      geo.attributes[x].needsUpdate = true
    }
  }

  return { o, muda, alfa: mat.uniforms.uAlfa }
}
