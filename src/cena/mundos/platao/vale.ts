import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Ovelhas } from "../../base/ovelhas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { mix } from "../../../util/conta"

export function* montaVale(
  cenario: Base & Terreno & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Moldes & Ovelhas,
) {
  const {
    passeio,
    calmo,
    poe,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    noChao,
    caixaGeo,
    guardaGeo,
    fixa,
    curiosos,
    vivos,
    acasoPlantas,
    ouro,
    ouroL,
    cavaloG,
    flancoG,
    noFlanco,
    loft,
    rubro,
    rubroL,
    punhadoPedra,
    rocha,
    rebanho,
  } = cenario
  const g = lugarNovo(108, 206)
  const Bz = punhado(...tinge("#bb7f45", "#2f4640"))
  const Bz2 = punhado(...tinge("#8f5f3a", "#22342f"))
  const Es = punhado(escuro, escuroL)
  const Ou = punhado(ouro, ouroL)
  const P = punhadoPedra()
  const pB = noChao(163, -6.9)
  const B = matriz(pB.x, Math.max(-0.5, pB.y) + 0.72, pB.z, giro(163) + 0.42, 1.9)
  const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
  Bz.por(cavaloG(), B, { angulo: 50 })
  Bz2.por(caixaGeo(2.35, 0.07, 0.72), c(-0.08, -0.02, 0))
  P.por(caixaGeo(1.62, 0.5, 1.02), c(-0.6, -0.3, 0, 0.02))
  P.por(caixaGeo(1.12, 0.46, 0.98), c(0.82, -0.31, 0.02, -0.05, 1, 0, -0.035))
  P.por(caixaGeo(3.3, 0.3, 1.45), c(0, -0.66, 0))
  Es.por(flancoG(0.014), B, { angulo: 80 })
  Ou.por(guardaGeo(new THREE.TorusGeometry(0.075, 0.017, 9, 26)), c(-0.21, 1.2, 0.325, 0, 1, 0.15), { angulo: 80 })

  {
    const borda: THREE.Vector3[] = []
    for (const [u0, w0, u1, w1] of [
      [0, 0, 1, 0],
      [1, 0, 1, 1],
      [1, 1, 0, 1],
      [0, 1, 0, 0],
    ]) {
      for (let k = 0; k < 7; k++) {
        borda.push(noFlanco(mix(u0, u1, k / 7), mix(w0, w1, k / 7), 0.012))
      }
    }
    Bz2.por(guardaGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(borda, true, "catmullrom", 0.2), 72, 0.021, 6)), B, {
      angulo: 70,
    })
    const eixo = noFlanco(0, 0.5, 0.02)
    const folha1 = matriz(eixo.x, 0, eixo.z, -1.95).multiply(matriz(-eixo.x, 0, -eixo.z))
    Bz.por(flancoG(0.03, 0.035, 0.97), B.clone().multiply(folha1), { angulo: 50 })
    Bz2.por(
      guardaGeo(new THREE.SphereGeometry(0.028, 10, 8)),
      B.clone()
        .multiply(folha1)
        .multiply(matriz(0.0, 1.24, noFlanco(0.9, 0.4, 0.05).z)),
      { angulo: 90 },
    )
    for (const w of [0.2, 0.8]) {
      const q = noFlanco(0, w, 0.025)
      Bz2.por(guardaGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.1, 8)), c(q.x, q.y, q.z), { angulo: 60 })
    }
  }

  for (let i = 0; i < 16; i++) {
    const s = i % 2 ? 1 : -1
    const e = 0.35 + acasoPlantas() * 0.6
    if (s < 0 || Math.abs(150 + i * 2.1 - 162.5) > 5.5) {
      P.por(rocha[i % 3], fixa(150 + i * 2.1, -9.6 + s * (3 + acasoPlantas()), -0.1, acasoPlantas() * 6, e), { angulo: 48 })
    }
  }
  const pasto: { dd: number; l: number; ry: number; e: number; come: number }[] = []
  for (const [dd, l, ry, e, come] of [
    [150, 7.4, 0.4, 1, 1],
    [153, 9.6, 2.4, 0.9, 0],
    [157, 6.2, -0.4, 0.95, 1],
    [161, 9, 1.2, 1.05, 0],
    [166, 7.2, 2.9, 0.8, 1],
    [171, 9.4, 0.2, 1, 1],
    [176, 7, 1.9, 0.95, 0],
    [179, -7.5, 0.9, 1, 1],
    [183, -9, 2.6, 0.9, 0],
    [155, 5, 0.6, 0.5, 0],
    [158.6, 4.6, 2.2, 0.46, 0],
  ]) {
    pasto.push({ dd, l, ry, e, come })
  }
  const caj = loft(
    [
      [0, 0, 0.035],
      [0.02, 1.2, 0.035],
      [0, 2.1, 0.03],
      [0.1, 2.42, 0.03],
      [0.32, 2.52, 0.03],
      [0.5, 2.38, 0.028],
      [0.5, 2.18, 0.02],
    ],
    7,
  )
  Es.por(caj, fixa(155, 4.3, -0.1, 0.4).multiply(matriz(0, 0, 0, 0, 1, 0, -0.1)), { angulo: 90 })
  Bz.fecha(g)
  yield
  Es.fecha(g)
  Bz2.fecha(g)
  Ou.fecha(g)
  yield
  P.fecha(g)
  const todas = rebanho(g, pasto, { ve: () => 1 - passeio.sumindo })

  todas.slice(-2).forEach((b, i) => {
    curiosos.push({ p: b.o.position, vale: () => passeio.metro > 134 && passeio.metro < 156 })
    vivos.push((t) => {
      if (!g.visible || calmo.matches) {
        return
      }
      const u = (t * 0.42 + i * 0.5) % 3
      const k = b.v > 0.2 ? Math.abs(Math.sin(t * 7.5 + i)) : u < 0.5 ? Math.abs(Math.sin(u * Math.PI * 4)) : 0
      b.o.position.y += 0.26 * k
      b.o.rotation.z += 0.16 * k * Math.cos(t * 7.5 + i) * 0.3
    })
  })

  const an = new THREE.Group()
  const aro = poe(guardaGeo(new THREE.TorusGeometry(3.7, 0.24, 14, 90)), ouro, ouroL, 60)
  const fio2 = poe(guardaGeo(new THREE.TorusGeometry(3.7, 0.07, 8, 90)), ouro, ouroL, 60)
  const pedraA = poe(guardaGeo(new THREE.OctahedronGeometry(0.62, 0)), rubro, rubroL)
  fio2.scale.setScalar(1.075)
  pedraA.position.y = 4.35
  pedraA.scale.set(1, 0.8, 1)
  an.add(aro, fio2, pedraA)
  noChao(172.4, 0, 2.9)
    .toArray()
    .forEach((q, i) => an.position.setComponent(i, q))
  an.rotation.y = giro(172.4)
  g.add(an)
  yield
}
