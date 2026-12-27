import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaOlivalPlatao(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Moldes) {
  const {
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    caixaGeo,
    fixa,
    guardaGeo,
    tingeF,
    acasoPlantas,
    arvore,
    punhadoPedra,
  } = cenario
  const g = lugarNovo(296, 412)
  const P = punhadoPedra()
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#b9bd8a", "#4f6a4e"), null, true)
  const C2 = punhado(tingeF("#93a67e", "#38533f"), null, true)
  const Ru = punhado(...tinge("#d08055", "#7a3230"))
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1
    const h = 2 + acasoPlantas() * 1.3
    const xt = 337 + i * 1.95
    if (xt < 350.5) {
      if (i % 4 > 1) {
        arvore(T, C1, xt, s * (11 + (i % 3) * 2), h, 1.5)
      }
      continue
    }
    arvore(T, i % 3 ? C1 : C2, 337 + i * 1.95, s * (5 + (i % 4) * 2.7 + acasoPlantas()), h, 1.05 + acasoPlantas() * 0.65)
  }
  const mu = [caixaGeo(1.1, 0.44, 0.5), caixaGeo(0.85, 0.36, 0.5), caixaGeo(1.3, 0.5, 0.5)]
  for (const [de, ate, l] of [
    [351, 358, -4.1],
    [358, 374, 4.3],
    [366, 384, -4.6],
  ]) {
    for (let dd = de, i = 0; dd < ate; dd += 1, i++) {
      for (let a = 0; a < 2; a++) {
        P.por(
          mu[(i + a) % 3],
          fixa(dd + a * 0.4, l + (acasoPlantas() - 0.5) * 0.1, 0.1 + a * 0.4, Math.PI / 2 + (acasoPlantas() - 0.5) * 0.12),
        )
      }
    }
  }
  const anf = guardaGeo(
    new THREE.LatheGeometry(
      [
        [0.05, 0],
        [0.14, 0.05],
        [0.4, 0.55],
        [0.42, 0.85],
        [0.2, 1.15],
        [0.13, 1.4],
        [0.2, 1.5],
        [0.16, 1.52],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      18,
    ),
  )
  const alca = guardaGeo(new THREE.TorusGeometry(0.2, 0.03, 6, 14, Math.PI))
  for (const [dd, l, e, rz] of [
    [351.4, 3.9, 0.9, 0],
    [364, -3.7, 1.05, 0],
    [365.2, -4.4, 0.8, 0],
    [377, 5.3, 1, 0],
  ]) {
    const b = fixa(dd, l, rz ? 0.32 : 0, 0.3, e).multiply(matriz(0, 0, 0, 0, 1, 0, rz))
    Ru.por(anf, b, { angulo: 60 })
    for (const s of [-1, 1]) {
      Ru.por(alca, b.clone().multiply(matriz(s * 0.24, 1.14, 0, 0, 1, 0, (-s * Math.PI) / 2)), { angulo: 80 })
    }
  }
  P.fecha(g)
  yield
  T.fecha(g)
  yield
  C1.fecha(g)
  yield
  C2.fecha(g)
  yield
  Ru.fecha(g)
  yield
}
