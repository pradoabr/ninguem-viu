import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function* montaPilhasDeLivros(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & LuzDosCreditos) {
  const {
    extruda,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    fixa,
    caixaGeo,
    guardaGeo,
    tingeF,
    acasoPlantas,
    arvore,
    papel,
  } = cenario
  const g = lugarNovo(284, 374)
  const Pg = punhado(...papel)
  const cores = [
    tinge("#5f8f78", "#20463c"),
    tinge("#c98a54", "#6b3a2a"),
    tinge("#a34a50", "#4f1a2a"),
    tinge("#d8b873", "#80603a"),
  ].map(([a, b]) => punhado(a, b))
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#a9bf86", "#44694f"), null, true)

  for (const [dd, l, n] of [
    [308, 5.2, 4],
    [312.5, 5.6, 6],
    [317.5, 5.3, 3],
    [322, 5.8, 7],
    [327, 5.4, 4],
  ]) {
    let y = 0
    for (let k = 0; k < n; k++) {
      const h = 0.42 + acasoPlantas() * 0.3
      const w = 2.7 - k * 0.1 + acasoPlantas() * 0.5
      const M = fixa(dd, l + (acasoPlantas() - 0.5) * 0.4, y, (acasoPlantas() - 0.5) * 0.7)
      const P = cores[(k + Math.round(dd)) % 4]
      for (const s of [0, 1]) {
        P.por(caixaGeo(w, 0.08, 2), M.clone().multiply(matriz(0, s * (h - 0.04), 0)))
      }
      P.por(caixaGeo(0.1, h, 2), M.clone().multiply(matriz(-w / 2, h / 2 - 0.04, 0)))
      Pg.por(caixaGeo(w - 0.18, h - 0.1, 1.84), M.clone().multiply(matriz(0.02, h / 2 - 0.02, 0)))
      y += h + 0.02
    }
  }

  const aba = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0.06)
    s.quadraticCurveTo(0.7, 0.62, 1.9, 0.3)
    s.lineTo(1.9, 0.16)
    s.quadraticCurveTo(0.8, 0.2, 0, 0)
    s.closePath()
    return guardaGeo(extruda(s, 2.3))
  })()
  const linha = caixaGeo(1.2, 0.02, 0.06)

  for (const [dd, l, ry] of [
    [310.2, 3.2, -0.4],
    [319.8, 3.3, 0.3],
    [326.5, 3.1, 0.5],
  ]) {
    const M = fixa(dd, l, 0.1, ry).multiply(matriz(0, 0, 0, 0, 1, 0.24))
    for (const s of [0, Math.PI]) {
      Pg.por(aba, M.clone().multiply(matriz(0, 0, 0, s)))
      for (let k = 0; k < 5; k++) {
        T.por(linha, M.clone().multiply(matriz((s ? -1 : 1) * 1.1, 0.47, -0.7 + k * 0.32, 0, 1, 0, (s ? 1 : -1) * 0.1)))
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const s = i % 2 ? 1 : -1
    const dd = 310 + i * 2.6
    const l = s * (9.5 + (i % 4) * 3)
    if (s > 0 && dd > 326) {
      continue
    }
    arvore(T, C1, dd, l, 2.6 + acasoPlantas() * 1.6, 1.4 + acasoPlantas() * 0.8)
  }
  for (const k of [Pg, ...cores, T, C1]) {
    k.fecha(g)
    yield
  }
  yield
}
