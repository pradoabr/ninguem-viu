import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "../kant/totens"
import { faixa, mix, suave } from "../../../util/conta"

export function* montaCorda(
  cenario: Base &
    Terreno &
    Materiais &
    Pecas &
    Totens &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Moldes &
    Letreiros,
) {
  const {
    passeio,
    calmo,
    poe,
    extruda,
    emPe0,
    matriz,
    M4,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    vivos,
    voltaCurta,
    acasoPlantas,
    galho,
    ouro,
    ouroL,
    loft,
    punhadoPedra,
    corda,
  } = cenario
  const g = lugarNovo(228, 352)
  const T = punhado(...tinge("#8a6a58", "#3a2430"))
  const Es = punhado(escuro, escuroL)
  const P = punhadoPedra()
  const Ne = punhado(...tinge("#fbf6ee", "#a9b4cc"))
  const tab = caixaGeo(1.7, 0.09, 0.42)
  const post = caixaGeo(0.2, 2.6, 0.2)
  for (let dd = 279.6, i = 0; dd < 327; dd += 0.62, i++) {
    const p = lugar(dd, 0, 0.08 + 0.02 * Math.sin(i * 2.3))
    T.por(tab, matriz(p.x, p.y, p.z, giro(dd) + (acasoPlantas() - 0.5) * 0.1, 1, 0, (acasoPlantas() - 0.5) * 0.05))
  }

  for (const s of [-1, 1]) {
    let ant: THREE.Vector3 | null = null
    for (let dd = 280; dd <= 327; dd += 4.7) {
      const p = lugar(dd, s * 0.92, 1.12)
      if (ant) {
        corda(Es, ant, p, 0.32, 0.028, 8)
        corda(Es, ant.clone().setY(0.08), p.clone().setY(0.08), 0, 0.03, 2)
        for (let k = 1; k < 4; k++) {
          const q = ant.clone().lerp(p, k / 4)
          q.y -= Math.sin((k / 4) * Math.PI) * 0.32
          galho(Es, q, q.clone().setY(0.08), 0.014, 0.014)
        }
      }
      ant = p
    }
    for (const dd of [279.6, 327.2]) {
      const p = lugar(dd, s * 0.98, 0.9)
      T.por(post, matriz(p.x, p.y, p.z, giro(dd)))
    }
  }

  const pico = [1, 4, 9].map((k) => {
    const pt: number[] = []
    const ix: number[] = []
    const n = 18
    const a = 22
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= a; j++) {
        const u = i / n
        const an = (j / a) * Math.PI * 2
        const q =
          Math.pow(1 - u, 0.8) *
          (1 + 0.26 * Math.sin(an * 3 + k) + 0.15 * Math.sin(an * 7 + k * 2 + u * 6) + 0.07 * Math.sin(an * 13 + u * 14))
        pt.push(Math.cos(an) * q, u * 2 + 0.05 * Math.sin(an * 5 + u * 9), Math.sin(an) * q)
        if (i < n && j < a) {
          const v0 = i * (a + 1) + j
          ix.push(v0, v0 + a + 1, v0 + 1, v0 + 1, v0 + a + 1, v0 + a + 2)
        }
      }
    }
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(pt, 3))
    q.setIndex(ix)
    q.computeVertexNormals()
    return q
  })

  for (const [dd, l, e, y, k] of [
    [288, -22, 11, -14, 0],
    [300, 21, 12, -15, 1],
    [310, -31, 17, -18, 2],
    [322, 34, 20, -20, 0],
    [338, -40, 22, -16, 1],
    [346, 24, 15, -12, 2],
  ]) {
    const p = lugar(dd, l, y)
    P.por(pico[k], matriz(p.x, p.y, p.z, k * 2, e), { angulo: 38 })
    Ne.por(pico[k], matriz(p.x, p.y + e * 1.17, p.z, k * 2, [e * 0.52, e * 0.435, e * 0.52]), { angulo: 60 })
  }
  for (const k of [T, Es, P, Ne]) {
    k.fecha(g)
    yield
  }
  const ag = new THREE.Group()
  const corpoA = punhado(...tinge("#8a5a44", "#2b1820"))
  const bico = punhado(ouro, ouroL)
  const [p1, p2] = tinge("#9a6a4e", "#331d24")
  const [p3, p4] = tinge("#6e4638", "#2b1820")
  corpoA.por(
    loft(
      [
        [-1.5, 0, 0.02, 0.5],
        [-1.1, 0, 0.07, 0.36],
        [-0.7, 0, 0.2, 0.22],
        [-0.2, 0, 0.34, 0.33],
        [0.25, 0.04, 0.33, 0.32],
        [0.62, 0.14, 0.22],
        [0.88, 0.22, 0.2],
        [1.08, 0.24, 0.15],
        [1.2, 0.22, 0.03],
      ],
      14,
    ),
    new M4(),
    { angulo: 60 },
  )
  corpoA.fecha(ag)
  bico.por(
    loft(
      [
        [1.12, 0.24, 0.08],
        [1.28, 0.2, 0.06],
        [1.38, 0.1, 0.008],
      ],
      8,
    ),
    new M4(),
    { angulo: 60 },
  )
  bico.fecha(ag)

  const dentro = (() => {
    const s = new THREE.Shape()
    s.moveTo(0.5, 0.1)
    s.quadraticCurveTo(0.62, 0.8, 0.72, 1.4)
    s.lineTo(-0.32, 1.4)
    s.quadraticCurveTo(-0.5, 0.9, -0.55, 0.1)
    s.closePath()
    return guardaGeo(extruda(s, 0.05).rotateX(Math.PI / 2))
  })()

  const foraA = (() => {
    const s = new THREE.Shape()
    s.moveTo(0.72, 0)
    s.quadraticCurveTo(0.7, 0.5, 0.42, 1.55)
    for (const [x, y, x2, y2] of [
      [0.3, 0.98, 0.14, 1.52],
      [0.08, 0.92, -0.12, 1.34],
      [-0.1, 0.78, -0.32, 1.08],
      [-0.24, 0.6, -0.46, 0.76],
    ]) {
      s.lineTo(x, y)
      s.lineTo(x2, y2)
    }
    s.lineTo(-0.32, 0)
    s.closePath()
    return guardaGeo(extruda(s, 0.045).rotateX(Math.PI / 2))
  })()

  const asa = [-1, 1].map((s) => {
    const lado = new THREE.Group()
    const w = new THREE.Group()
    const o = new THREE.Group()
    lado.scale.z = s
    w.position.set(0, 0.14, 0.12)
    o.position.z = 1.4
    o.add(poe(foraA, p3, p4, 40))
    w.add(poe(dentro, p1, p2, 40), o)
    lado.add(w)
    ag.add(lado)
    return { w, o }
  })

  const fioC2 = new THREE.CatmullRomCurve3(
    Array.from({ length: 24 }, (_, i) => {
      const u = i / 23
      const k = Math.min(1, u / 0.55)
      const a = k * Math.PI * 3.4 + 0.6
      return u < 0.55
        ? new V3(0.5 + k * 0.24, 0.16 + Math.cos(a) * 0.34, Math.sin(a) * 0.34)
        : new V3(0.76 + Math.sin(u * 16) * 0.16, 0.2 - (u - 0.5) * 3.4, 0.1 * Math.cos(u * 12))
    }),
  )

  const cob = punhado(...tinge("#7fae6a", "#2c5140"))
  cob.por(guardaGeo(new THREE.TubeGeometry(fioC2, 70, 0.062, 7)), new M4(), { angulo: 80 })
  cob.por(
    guardaGeo(new THREE.SphereGeometry(0.1, 10, 8)),
    matriz(...(fioC2.getPoint(1).toArray() as [number, number, number]), 0, [1, 1.4, 1]),
    { angulo: 80 },
  )
  cob.fecha(ag)
  g.add(ag)

  const NINHO = lugar(303.5, 22.4, 3.5)
  const ALTO = lugar(292, 16, 17)
  const rota = (q: number, a: number, some: number, w: THREE.Vector3) => {
    const c = lugar(passeio.metro + 30, 0, 0, w)
    const x = c.x + Math.cos(a) * (emPe0 ? 6 : 13)
    const y = 8.4 + Math.sin(a * 2) * 1.1 + passeio.voando * 0.45 + some * some * 30
    const zz = c.z + Math.sin(a) * 9
    const m = 1 - q
    return w.set(
      m * m * NINHO.x + 2 * m * q * ALTO.x + q * q * x,
      m * m * NINHO.y + 2 * m * q * ALTO.y + q * q * y,
      m * m * NINHO.z + 2 * m * q * ALTO.z + q * q * zz,
    )
  }
  const adiante = new V3()

  let chega1 = 0
  let gira = 0
  let bate = 0

  vivos.push((t, dt) => {
    if (passeio.metro < 226 || !g.visible) {
      return void ((chega1 = gira = 0), (ag.visible = false))
    }
    const some = faixa(passeio.metro, 312, 327)
    if (calmo.matches || passeio.metro > 296) {
      chega1 = 1
    } else if (passeio.metro > 236) {
      chega1 = Math.min(1, chega1 + dt / 8.5)
    }
    ag.visible = chega1 > 0 && some < 1
    if (!ag.visible) {
      return
    }
    const k = suave(chega1)
    const k2 = chega1 < 1 ? Math.min(1, chega1 + 0.012) : 1
    if (k > 0.75 || chega1 === 1) {
      gira += dt * 0.2 * faixa(k, 0.75, 1)
    }
    const a = calmo.matches ? 0.6 : gira + 0.35
    rota(k, a, some, ag.position)
    rota(suave(k2), a + 0.02 * faixa(k, 0.75, 1), some, adiante).sub(ag.position)
    if (adiante.lengthSq() > 1e-6) {
      const alvo1 = Math.atan2(-adiante.z, adiante.x)
      ag.rotation.order = "YXZ"
      ag.rotation.y += voltaCurta(alvo1 - ag.rotation.y) * (chega1 < 0.02 || !dt ? 1 : 1 - Math.exp(-dt * 4))
    }
    ag.rotation.x = -0.42 * faixa(k, 0.55, 1)
    ag.rotation.z = 0.3 * (1 - faixa(k, 0.1, 0.55))
    ag.scale.setScalar(1.45)
    bate += dt * mix(4.6, 1.5, faixa(k, 0.35, 0.95))
    const forca1 = mix(0.42, 0.2, faixa(k, 0.35, 0.95))
    for (const w of asa) {
      w.w.rotation.x = -0.34 - forca1 * Math.sin(bate)
      w.o.rotation.x = 0.5 + 0.24 * Math.sin(bate - 0.9)
    }
  })

  yield
}
