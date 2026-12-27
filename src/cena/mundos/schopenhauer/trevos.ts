import * as THREE from "three"
import type { Punhado } from "../../tipos"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Ovelhas } from "../../base/ovelhas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasSchopenhauer } from "./ferramentas"

export function* montaTrevos(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Ovelhas & FerramentasSchopenhauer) {
  const {
    matriz,
    livre,
    punhado,
    lugarNovo,
    guardaGeo,
    tinge,
    fixa,
    noChao,
    vivos,
    escuro,
    escuroL,
    acasoPlantas,
    tingeF,
    arvore,
    rebanho,
    criaOurico,
  } = cenario

  const g = lugarNovo(300, 426)
  const folhaT = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.bezierCurveTo(-0.2, 0.3, -0.62, 0.5, -0.5, 0.88)
    s.bezierCurveTo(-0.42, 1.12, -0.12, 1.1, 0, 0.9)
    s.bezierCurveTo(0.12, 1.1, 0.42, 1.12, 0.5, 0.88)
    s.bezierCurveTo(0.62, 0.5, 0.2, 0.3, 0, 0)
    const q = new THREE.ShapeGeometry(s, 10)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      a.setZ(i, 0.16 * Math.abs(a.getX(i)) - 0.12 * a.getY(i) * a.getY(i))
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })()

  const Tr = [tinge("#93b978", "#3d6440", true), tinge("#79a884", "#2f5648", true), tinge("#b3c47e", "#5b7040", true)].map(
    ([a, b]) => punhado(a, b, true),
  )
  const Ou = punhado(...tinge("#ffd98a", "#b87a22", true), true)
  const Ha = punhado(...tinge("#7f9a5c", "#38502f", true), true)
  const hasteT = guardaGeo(new THREE.CylinderGeometry(0.035, 0.05, 1, 7).translate(0, 0.5, 0))

  const trevo = (Q: Punhado, dd: number, l: number, h: number, e: number, n: number) => {
    const b = fixa(dd, l, -0.05, acasoPlantas() * 6)
    const w = (_x: number, y: number) => 0.1 * y * h * 0.4
    Ha.por(hasteT, b.clone().multiply(matriz(0, 0, 0, 0, [e, h, e])), { peso: w, angulo: 90 })
    for (let k = 0; k < n; k++) {
      Q.por(
        folhaT,
        b
          .clone()
          .multiply(matriz(0, h, 0, (k / n) * Math.PI * 2))
          .multiply(matriz(0, 0, 0.03, 0, e, 1.18 + 0.12 * Math.sin(k * 3 + dd))),
        { peso: () => 0.04 * h, angulo: 70 },
      )
    }
  }

  for (let i = 0, k = 0; k < 150 && i < 260; i++) {
    const dd = 333 + acasoPlantas() * 66
    const s = i % 2 ? 1 : -1
    const l = s * (3 + Math.pow(acasoPlantas(), 1.4) * 14)
    const h = 0.35 + acasoPlantas() * 1.1 + (Math.abs(l) > 6 ? acasoPlantas() * 1.6 : 0)
    const e = 0.28 + h * 0.26
    if (!livre(dd, l, 0.4 + e) || (Math.abs(dd - 366) < 4 && l < 0)) {
      continue
    }
    trevo(Tr[k % 3], dd, l, h, e, 3)
    k++
    if (k % 50 === 49) {
      yield
    }
  }
  trevo(Ou, 366.5, -4.1, 2.5, 1.05, 4)
  for (const k of [Ha, Ou, ...Tr]) {
    k.fecha(g)
    yield
  }
  rebanho(
    g,
    [
      [340, 5.6, 0.6, 1],
      [346, -6.6, 2.2, 0.95],
      [358, 6.2, -0.4, 1],
      [371, -7.4, 1.4, 0.9],
      [377, 5.4, 2.8, 1.05],
      [386, -5.6, 0.2, 0.95],
    ].map(([dd, l, ry, e]) => ({ dd, l, ry, e })),
  )

  const ous = [
    [337.5, -3.7, 0.9],
    [363, -5.6, 2.2],
    [382, 5.4, 2.6],
    [383.2, 6.2, 1.9],
  ].map(([dd, l, ry]) => {
    const q = criaOurico(1.2)
    q.o.position.copy(noChao(dd, l))
    q.o.rotation.y = giro(dd) + ry
    g.add(q.o)
    return q
  })

  vivos.push((t, dt) => {
    if (!g.visible) {
      return
    }
    for (const q of ous) {
      q.anda(0, 0)
    }
  })
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#a9c08c", "#46684f"), null, true)
  for (const [dd, l] of [
    [336, -13],
    [345, 14],
    [356, -15],
    [368, 15],
    [380, -14],
  ]) {
    arvore(T, C1, dd, l, 4 + acasoPlantas() * 1.5, 2)
  }
  T.fecha(g)
  C1.fecha(g)
  yield
}
