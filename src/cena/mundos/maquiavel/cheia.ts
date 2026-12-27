import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import { COMUM } from "../../../pintura/shaders"
import { faixa, mix, suave } from "../../../util/conta"

export function* montaCheia(
  cenario: Base &
    Terreno &
    Materiais &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Agua &
    Moldes &
    Letreiros &
    FerramentasMaquiavel,
) {
  const {
    passeio,
    lixo,
    uniformes,
    poe,
    matriz,
    AGUA,
    punhado,
    lugarNovo,
    tinge,
    luzM,
    caixaGeo,
    guardaGeo,
    escuro,
    escuroL,
    vivos,
    fixa,
    acasoPlantas,
    funde,
    aguaM,
    punhadoPedra,
    rocha,
    lateS,
    parede,
    barro,
    madeiraM,
    vaoG,
    naVia,
    telhadoQ,
  } = cenario
  const g = lugarNovo(234, 372)
  const Pe = punhado(...tinge("#dcc3a0", "#7d5f48"))
  const Pc = punhado(...tinge("#c9ab87", "#6b4c3a"))
  const Pa = parede.map(([a, b]) => punhado(...tinge(a, b)))
  const Te = punhado(...barro)
  const Ma = punhado(...madeiraM)
  const Lz = punhado(luzM, null)
  const P = punhadoPedra()
  const To = punhado(...tinge("#c94f43", "#5e1a24"))
  const arcoG = vaoG(8.06, 2.02, 3.15, 1.62, 5)
  const pilar = caixaGeo(1.76, 2.3, 5)
  const corta = guardaGeo(new THREE.CylinderGeometry(0.88, 1.1, 3.1, 3))

  for (let i = 0; i < 6; i++) {
    const dd = 279.2 + 4 + i * 7.96
    Pe.por(arcoG, naVia(dd, 0, -2.05, Math.PI / 2))
    for (const s of [-1, 1]) {
      Pc.por(
        guardaGeo(new THREE.TorusGeometry(1, 0.05, 5, 26, Math.PI).scale(3.2, 1.67, 1)),
        naVia(dd, s * 2.52, -2.05, Math.PI / 2),
        { angulo: 80 },
      )
    }
    if (i < 5) {
      Pe.por(pilar, naVia(dd + 3.98, 0, -3.2, Math.PI / 2))
      for (const s of [-1, 1]) {
        Pc.por(corta, naVia(dd + 3.98, s * 2.9, -2.6, s > 0 ? 0 : Math.PI))
      }
    }
  }

  const loja = (dd: number) => (dd > 285.4 && dd < 296.2) || (dd > 309.6 && dd < 320.6)
  for (let dd = 279.3; dd < 327.2; dd += 1.6) {
    Pc.por(caixaGeo(5.5, 0.2, 1.72), naVia(dd, 0, 0.03))
    for (const s of [-1, 1]) {
      if (!loja(dd)) {
        Pe.por(caixaGeo(0.32, 0.82, 1.7), naVia(dd, s * 2.6, 0.5))
        Pc.por(caixaGeo(0.46, 0.12, 1.72), naVia(dd, s * 2.6, 0.95))
      }
    }
  }
  const tLoja = telhadoQ(3.4, 2.5, 0.8)
  const toldo = funde(
    Array.from(
      { length: 6 },
      (_, k) => [caixaGeo(0.48, 0.05, 1.1), matriz((k - 2.5) * 0.5, 0, 0)] as [THREE.BufferGeometry, THREE.Matrix4],
    ),
  )
  const risca1 = funde(
    [0, 2, 4].map((k) => [caixaGeo(0.5, 0.06, 1.12), matriz((k - 2.5) * 0.5, 0, 0)] as [THREE.BufferGeometry, THREE.Matrix4]),
  )
  let nL = 0

  for (const s of [-1, 1]) {
    for (const dd of [287.1, 290.7, 294.3, 311.4, 315, 318.6]) {
      const B = naVia(dd, s * 3.95, 0.05, (-s * Math.PI) / 2)
      const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
      const Q = Pa[(nL * 3 + 1) % 4]
      const h = 3 + (nL % 3) * 0.35
      Q.por(caixaGeo(3.42, 0.24, 2.5), c(0, -0.02, 0))
      Q.por(caixaGeo(3.42, h, 0.2), c(0, h / 2, -1.15))
      for (const x of [-1.62, 1.62]) {
        Q.por(caixaGeo(0.2, h, 2.4), c(x, h / 2, 0))
      }
      Q.por(caixaGeo(3.42, h - 2.2, 0.2), c(0, 2.2 + (h - 2.2) / 2, 1.1))
      Te.por(tLoja, c(0, h, 0))
      Lz.por(guardaGeo(new THREE.PlaneGeometry(3, 2.1)), c(0, 1.15, -1.03), { d: -(dd - 12) })
      Ma.por(caixaGeo(2.9, 0.16, 0.7), c(0, 0.92, 0.85))
      Ma.por(caixaGeo(2.7, 0.8, 0.1), c(0, 0.45, 0.7))
      ;(nL % 2 ? To : Pe).por(toldo, c(0, 2.3, 1.5, 0, 1, 0.36))
      ;(nL % 2 ? Pe : Ma).por(risca1, c(0, 2.31, 1.5, 0, 1, 0.36))
      for (let k = 0; k < 5; k++) {
        ;[To, Ma, Te, Pe][(k + nL) % 4].por(
          k % 2
            ? guardaGeo(new THREE.SphereGeometry(0.13, 12, 9))
            : lateS(
                [
                  [0, 0],
                  [0.09, 0],
                  [0.13, 0.12],
                  [0.07, 0.22],
                  [0.09, 0.27],
                  [0, 0.26],
                ],
                14,
              ),
          c((k - 2) * 0.52, k % 2 ? 1.12 : 1.0, 0.85),
          { angulo: 90 },
        )
      }
      for (const x of [-1.2, 1.2]) {
        Ma.por(caixaGeo(0.16, 1.5, 0.16), c(x, -0.62, -0.55, 0, 1, -0.75))
      }
      Lz.por(caixaGeo(0.5, 0.6, 0.06), c(0, 1.7, -1.27), { d: 9999 })
      nL++
    }
  }

  yield

  const dAcima = -0.5
  const cxR = lugar(303, 0, 0).x
  const X0 = cxR + 11.5
  const aguaDe = (x0: number, x1: number) => {
    const q = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(x1 - x0, 47).rotateX(-Math.PI / 2)), aguaM)
    q.position.set((x0 + x1) / 2, AGUA, -303)
    q.renderOrder = -0.5
    g.add(q)
    return q
  }
  const cima = aguaDe(cxR - 118, X0)
  const baixo = aguaDe(X0, cxR + 118)

  const quedaM = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: { ...uniformes, uF: { value: 0 }, uT: { value: 0 } },
    vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform float uF,uT;
  varying vec2 vUv;
  void main() {
    float n=rd(vec2(vUv.x*.9,vUv.y*.16+uT*.22)).x, m=rd(vec2(vUv.x*2.6,vUv.y*.3+uT*.3)).y;
    float a=smoothstep(.30,.62,n*.6+m*.5)*.55+.35;
    a*=smoothstep(0.,.05,vUv.x)*smoothstep(1.,.95,vUv.x);
    vec3 c=mix(mix(uL,uSombra,.25),vec3(1.),smoothstep(.42,.75,m)*.75+.3*smoothstep(.25,0.,vUv.y));
    gl_FragColor=vec4(vira(c),a*uF*.92);
  }
`,
  })

  lixo.push(quedaM)

  const portasR: { o: THREE.Group; r: THREE.Group; q: THREE.Mesh; i: number }[] = []
  const tabua = funde([
    ...Array.from(
      { length: 9 },
      (_, k) => [caixaGeo(0.16, 0.36, 5.9), matriz(0, k * 0.37 + 0.18, 0)] as [THREE.BufferGeometry, THREE.Matrix4],
    ),
    ...[-2, 2].map((q) => [caixaGeo(0.12, 3.3, 0.24), matriz(0.13, 1.66, q)] as [THREE.BufferGeometry, THREE.Matrix4]),
  ])
  const rodaG = funde([
    [guardaGeo(new THREE.TorusGeometry(0.55, 0.06, 7, 28))],
    ...[0, 1, 2, 3].map(
      (k) => [caixaGeo(1.36, 0.07, 0.07), matriz(0, 0, 0, 0, 1, 0, (k * Math.PI) / 4)] as [THREE.BufferGeometry, THREE.Matrix4],
    ),
  ])

  for (let i = 0; i < 7; i++) {
    const zz = -(282.4 + i * 6.9)
    P.por(caixaGeo(1.3, 5.2, 1), matriz(X0, -1.4, zz))
    P.por(caixaGeo(1.6, 0.26, 1.3), matriz(X0, 1.3, zz))
    for (const s of [-1, 1]) {
      Ma.por(caixaGeo(0.2, 2.6, 0.2), matriz(X0, 2.6, zz + s * 0.34))
    }
  }
  Ma.por(caixaGeo(0.7, 0.24, 42.4), matriz(X0, 3.95, -303.1))
  P.por(caixaGeo(1.1, 0.2, 42.4), matriz(X0 + 0.95, 1.3, -303.1))

  for (let i = 0; i < 6; i++) {
    const zz = -(285.85 + i * 6.9)
    const o = new THREE.Group()
    const r1 = new THREE.Group()
    const q = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(5.8, 1, 1, 1).rotateY(Math.PI / 2).translate(0, 0.5, 0)), quedaM)
    o.add(poe(tabua, ...madeiraM))
    for (const x of [-1.5, 1.5]) {
      const f = poe(guardaGeo(new THREE.CylinderGeometry(0.03, 0.03, 4.4, 6)), escuro, escuroL, 60)
      f.position.set(0, 4.8, x)
      o.add(f)
    }
    o.position.set(X0, -3.3, zz)
    r1.add(poe(rodaG, escuro, escuroL, 60))
    r1.position.set(X0 - 0.55, 3.95, zz)
    r1.rotation.y = Math.PI / 2
    q.position.set(X0 + 0.32, -2.6, zz)
    q.rotation.z = -0.24
    g.add(o, r1, q)
    portasR.push({ o, r: r1, q, i })
  }

  const leva1 = Array.from({ length: 9 }, (_, i) => {
    const q =
      i % 3 === 1
        ? poe(
            lateS(
              [
                [0, -0.45],
                [0.26, -0.44],
                [0.34, 0],
                [0.26, 0.44],
                [0, 0.45],
              ],
              18,
            ),
            ...madeiraM,
            60,
          )
        : poe(guardaGeo(new THREE.CylinderGeometry(0.16, 0.21, 2 + (i % 4) * 0.4, 10)), ...tinge("#8d6b52", "#3c2822"), 60)
    const o = new THREE.Group()
    q.rotation.z = Math.PI / 2
    o.add(q)
    if (i % 3 === 2) {
      for (const s of [-1, 1]) {
        const r1 = poe(guardaGeo(new THREE.CylinderGeometry(0.04, 0.07, 0.9, 7)), ...tinge("#8d6b52", "#3c2822"), 60)
        r1.position.set(s * 0.5, 0.3, 0.1 * s)
        r1.rotation.z = s * 0.6
        o.add(r1)
      }
    }
    g.add(o)
    return { o, f: i * 0.618, z: -(283.2 + (i % 6) * 7.96), i }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    const enche1 = suave(faixa(passeio.metroGuia, 266, 287))
    const abre1 = suave(faixa(passeio.metroGuia, 296, 309))
    const alta = mix(-2.7, dAcima - 0.22, enche1) - 1.5 * abre1
    const bx = mix(-2.95, -2.45, abre1)
    cima.position.y = alta
    baixo.position.y = bx
    quedaM.uniforms.uT.value = t
    quedaM.uniforms.uF.value = suave(faixa(abre1, 0.12, 0.4)) * faixa(alta - bx, 0.05, 0.3)
    for (const p of portasR) {
      const u = suave(faixa(abre1, p.i * 0.05, 0.7 + p.i * 0.05))
      p.o.position.y = -3.3 + 2.5 * u
      p.r.rotation.z = 5.5 * u
      p.q.scale.y = Math.max(0.05, alta - bx)
      p.q.position.y = bx
      p.q.visible = u > 0.05
    }
    for (const q of leva1) {
      const u = (t * 0.032 + q.f) % 1
      const x = mix(-46, 8.4, u)
      q.o.position.set(cxR + x, alta + 0.04 + 0.05 * Math.sin(t * 1.1 + q.i), q.z)
      q.o.rotation.set(0.1 * Math.sin(t * 0.8 + q.i), 0.14 * Math.sin(t * 0.3 + q.i), 0.05 * Math.sin(t * 0.9 + q.i * 2))
      q.o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 12) * faixa(enche1, 0.2, 0.6) + 0.001)
    }
  })

  for (let i = 0; i < 40; i++) {
    const s = i % 2 ? 1 : -1
    const dd = i % 4 < 2 ? 281.6 + acasoPlantas() * 1.6 : 323.4 + acasoPlantas() * 1.8
    const l = s * (4.4 + Math.floor(i / 4) * 2.7 + acasoPlantas())
    if (Math.abs(l - 11.5) < 1.6) {
      continue
    }
    P.por(rocha[i % 3], fixa(dd, l, -0.35, acasoPlantas() * 6, 0.6 + acasoPlantas() * 0.6), { angulo: 50 })
  }
  for (const k of [Pe, Pc, ...Pa, Te, Ma, Lz, P, To]) {
    k.fecha(g)
    yield
  }
  yield
}
