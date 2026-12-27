import * as THREE from "three"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { COMUM } from "../../../pintura/shaders"
import { faixa, limita } from "../../../util/conta"

export function* montaPortas(cenario: Base & Terreno & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Moldes) {
  const {
    passeio,
    lixo,
    uniformes,
    extruda,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    guardaGeo,
    caixaGeo,
    fixa,
    vivos,
    punhadoPedra,
  } = cenario
  const g = lugarNovo(166, 276)
  const P = punhadoPedra()
  const Es = punhado(escuro, escuroL)
  const pts = [
    tinge("#7ea394", "#2f5148"),
    tinge("#c9a76c", "#6b4730"),
    tinge("#a9645a", "#55222e"),
    tinge("#5f8a93", "#22424e"),
  ].map(([a, b]) => punhado(a, b))

  const buraco = (e: number) => {
    const s = new THREE.Shape()
    s.absarc(0, 0.32 * e, 0.42 * e, -0.95, Math.PI + 0.95, false)
    s.lineTo(-0.42 * e, -0.95 * e)
    s.lineTo(0.42 * e, -0.95 * e)
    s.closePath()
    return s
  }

  const porta = (() => {
    const s = new THREE.Shape()
    s.moveTo(-1.5, 0)
    s.lineTo(-1.5, 5.2)
    s.absarc(0, 5.2, 1.5, Math.PI, 0, true)
    s.lineTo(1.5, 0)
    s.closePath()
    const h = new THREE.Path(
      buraco(1.1)
        .getPoints(20)
        .map((p) => new THREE.Vector2(p.x, p.y + 3.1)),
    )
    s.holes.push(h)
    return guardaGeo(extruda(s, 0.3))
  })()

  const batente = (() => {
    const s = new THREE.Shape()
    s.moveTo(-1.85, 0)
    s.lineTo(-1.85, 5.2)
    s.absarc(0, 5.2, 1.85, Math.PI, 0, true)
    s.lineTo(1.85, 0)
    s.lineTo(1.52, 0)
    s.lineTo(1.52, 5.2)
    s.absarc(0, 5.2, 1.52, 0, Math.PI, false)
    s.lineTo(-1.52, 0)
    s.closePath()
    return guardaGeo(extruda(s, 0.55))
  })()
  const pain = caixaGeo(1.05, 0.9, 0.08)
  const maca = guardaGeo(new THREE.SphereGeometry(0.15, 12, 10))
  const aroF = guardaGeo(new THREE.TorusGeometry(0.56, 0.05, 8, 26))

  const bra = () =>
    new THREE.ShaderMaterial({
      uniforms: { ...uniformes, uIris: { value: new THREE.Vector2() }, uAbre: { value: 0 } },
      side: THREE.DoubleSide,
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
${COMUM} uniform vec2 uIris;
  uniform float uAbre,uPerto;
  varying vec2 vUv;
  varying float vD;
  void main() {
    vec2 p=(vUv-.5)*2.;
    p.y=p.y*1.32-.14;
    float n=rd(gl_FragCoord.xy*.004).x-.5;
    vec3 c=mix(uTraco,uSombra,.2);
    float ab=.62*uAbre*(1.-p.x*p.x*.95)+n*.04;
    float al=smoothstep(.03,-.03,abs(p.y)-ab)*step(.02,uAbre);
    vec3 o=vec3(.97,.94,.86)*(.86+n*.2)*(1.-.35*smoothstep(ab*.3,ab,p.y));
    vec2 q=p-uIris;
    float r=length(q);
    o=mix(o,mix(vec3(.24,.45,.36),vec3(.62,.72,.42),smoothstep(.06,.34,r)+.35*(rd(vec2(atan(q.y,q.x)*.8,r*.2)).x-.5)),smoothstep(.40,.37,r));
    o=mix(o,vec3(.06,.08,.09),smoothstep(.185,.16,r));
    o=mix(o,vec3(1.),smoothstep(.06,.04,length(q-vec2(-.09,.11))));
    c=mix(c,o,al);
    c=mix(c,ceuBase(gl_FragCoord.xy),.85*pow(smoothstep(14.,uPerto,vD),.9));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.05),1.);
  }
`,
    })

  const olhos: { m: THREE.ShaderMaterial; d: number; s: number; p: THREE.Vector3 }[] = []

  ;[
    [196, -5, 0.62, 1],
    [201, 5.2, -0.62, 1.1],
    [207, -6.2, 0.7, 1.25],
    [213, 5.4, -0.6, 1],
    [219, -5.2, 0.6, 1.1],
    [225, 6.4, -0.7, 1.3],
    [231, -5.6, 0.62, 1.05],
    [237, 5.6, -0.6, 1.1],
    [206, 12, -0.8, 1.5],
    [216, -13, 0.8, 1.6],
    [229, 13, -0.8, 1.4],
  ].forEach(([dd, l, ry, e], i) => {
    const M = fixa(dd, l, -0.1, ry, e)
    const Q = pts[i % 4]
    Q.por(porta, M)
    P.por(batente, M)
    P.por(caixaGeo(4.2, 0.24, 1.2), M.clone().multiply(matriz(0, 0.1, 0.3)))
    for (const x of [-0.62, 0.62]) {
      Q.por(pain, M.clone().multiply(matriz(x * 1.02, 1, 0.16, 0, [0.95, 1, 1])))
    }
    Es.por(maca, M.clone().multiply(matriz(1.15, 2.2, 0.25)), { angulo: 90 })
    Es.por(aroF, M.clone().multiply(matriz(0, 3.45, 0.17)), { angulo: 80 })
    const m = bra()
    lixo.push(m)
    const q = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(1.5, 2.5)), m)
    q.applyMatrix4(M.clone().multiply(matriz(0, 3.1, -0.2)))
    g.add(q)
    olhos.push({ m, d: dd, s: Math.sign(l), p: q.position.clone() })
  })

  vivos.push(() => {
    for (const q of olhos) {
      const f = q.d - passeio.metroGuia
      q.m.uniforms.uIris.value.set(limita(-q.s * (0.1 + 0.34 * (1 - faixa(f, -2, 16))), -0.42, 0.42), -0.12)
      q.m.uniforms.uAbre.value = faixa(passeio.metro, q.d - 34, q.d - 26) * (1 - faixa(passeio.metro, q.d - 10, q.d - 6))
    }
  })

  const fs = new THREE.Shape()
  fs.moveTo(-6.5, 0)
  fs.lineTo(-6.5, 9.4)
  fs.quadraticCurveTo(0, 12.4, 6.5, 9.4)
  fs.lineTo(6.5, 0)
  fs.lineTo(1.75, 0)
  fs.lineTo(1.2, 3.4)
  fs.absarc(0, 5.2, 2.15, -0.98, Math.PI + 0.98, false)
  fs.lineTo(-1.75, 0)
  fs.closePath()
  const [me1, me2] = tinge("#c9a86a", "#5d4430")
  const Fm = punhado(me1, me2)
  const B = fixa(247, 0, -0.2)
  Fm.por(guardaGeo(extruda(fs, 0.7)), B)
  for (const [x, y] of [
    [-5.7, 1],
    [5.7, 1],
    [-5.7, 8.6],
    [5.7, 8.6],
  ]) {
    Fm.por(guardaGeo(new THREE.SphereGeometry(0.34, 14, 10)), B.clone().multiply(matriz(x, y, 0.4, 0, [1, 1, 0.5])), {
      angulo: 90,
    })
  }
  Fm.fecha(g)
  P.fecha(g)
  yield
  Es.fecha(g)
  pts.forEach((q) => q.fecha(g))
  yield
}
