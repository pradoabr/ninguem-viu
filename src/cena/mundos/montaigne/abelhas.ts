import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"

export function* montaAbelhas(
  cenario: Base & Terreno & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros,
) {
  const {
    ACHADOS,
    pinta,
    matriz,
    livre,
    V3,
    marcos,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    fixa,
    caixaGeo,
    noChao,
    vivos,
    acasoPlantas,
    galho,
    ouro,
    lateS,
  } = cenario
  const g = lugarNovo(140, 262)
  const Pl = punhado(...tinge("#e3bd72", "#8d5a32"))
  const Es = punhado(escuro, escuroL)
  const Ma = punhado(...tinge("#9a6b48", "#472a22"))
  const Fl = [
    ["#d86f5e", "#7d2a30"],
    ["#8f86bf", "#443a70"],
    ["#f0c564", "#a86f2a"],
  ].map(([a, b]) => punhado(...tinge(a, b)))
  const Ha = punhado(...tinge("#8b9b62", "#48552f"))
  const cort = lateS(
    [
      [0.62, 0],
      [0.7, 0.14],
      [0.66, 0.24],
      [0.71, 0.36],
      [0.63, 0.48],
      [0.64, 0.6],
      [0.52, 0.72],
      [0.5, 0.84],
      [0.32, 0.95],
      [0.27, 1.04],
      [0.08, 1.14],
      [0, 1.15],
    ],
    26,
  )
  const pet = guardaGeo(new THREE.SphereGeometry(0.1, 9, 7).scale(1, 0.45, 0.6))

  for (const [dd, l, e] of [
    [185.6, -6.6, 1],
    [188, -7.8, 1.15],
    [190.6, -6.4, 1.05],
    [192.8, -8.2, 0.95],
  ]) {
    const b = fixa(dd, l, 0.66, 1.1, e)
    Pl.por(cort, b, { angulo: 60 })
    Es.por(
      guardaGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 14, 1, false, 0, Math.PI).rotateX(Math.PI / 2)),
      b.clone().multiply(matriz(0, 0.1, 0.68, 0, 1, 0, Math.PI / 2)),
      { angulo: 60 },
    )
    Ma.por(caixaGeo(1.8, 0.1, 1.6), b.clone().multiply(matriz(0, -0.05, 0)))
    for (const x of [-0.7, 0.7]) {
      for (const q of [-0.6, 0.6]) {
        Ma.por(caixaGeo(0.1, 0.8, 0.1), b.clone().multiply(matriz(x, -0.45, q)))
      }
    }
  }

  for (let i = 0; i < 54; i++) {
    const dd = 182 + acasoPlantas() * 13
    const l = -(4.4 + acasoPlantas() * 6.5)
    const h = 0.35 + acasoPlantas() * 0.4
    if (!livre(dd, l, 0.25)) {
      continue
    }
    const p = noChao(dd, l)
    const a = p.clone().add(new V3((acasoPlantas() - 0.5) * 0.2, h, 0))
    galho(Ha, p, a, 0.014, 0.012)
    for (let k = 0; k < 5; k++) {
      Fl[i % 3].por(pet, matriz(a.x + Math.cos(k * 1.257) * 0.09, a.y, a.z + Math.sin(k * 1.257) * 0.09, -k * 1.257), {
        angulo: 90,
      })
    }
    Pl.por(pet, matriz(a.x, a.y + 0.04, a.z, 0, 0.6), { angulo: 90 })
  }

  for (const k of [Pl, Es, Ma, Ha, ...Fl]) {
    k.fecha(g)
    yield
  }
  const corpoA = guardaGeo(new THREE.SphereGeometry(0.075, 10, 8).scale(1.5, 1, 1))
  const asa = guardaGeo(new THREE.SphereGeometry(0.09, 9, 6).scale(0.55, 0.1, 1))
  const asaM = pinta({ tinta: ["#fbf6e6", "#b9b6a4"] })

  const abelhas = Array.from({ length: 13 }, (_, i) => {
    const o = new THREE.Group()
    const w = [-1, 1].map((s) => {
      const q = new THREE.Mesh(asa, asaM)
      q.position.set(0, 0.06, s * 0.07)
      return q
    })
    const f = new THREE.Mesh(guardaGeo(new THREE.TorusGeometry(0.07, 0.02, 6, 16).rotateY(Math.PI / 2)), escuro)
    o.add(new THREE.Mesh(corpoA, ouro), f, ...w)
    g.add(o)
    return {
      o,
      w,
      i,
      c:
        i < 5
          ? marcos[ACHADOS.findIndex((a) => a.m === "mel")].clone()
          : noChao(185 + acasoPlantas() * 8, -(4.8 + acasoPlantas() * 3), 1.1 + acasoPlantas() * 0.9),
      r0: i < 5 ? 0.75 + i * 0.09 : 0.9 + acasoPlantas() * 1.3,
    }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const { o, w, i, c, r0 } of abelhas) {
      const a = t * (0.8 + (i % 4) * 0.16) * (i % 2 ? 1 : -1) + i * 1.7
      o.position.set(c.x + Math.cos(a) * r0, c.y + 0.3 * Math.sin(a * 1.7 + i) + 0.15, c.z + Math.sin(a) * r0)
      o.rotation.y = -a - (Math.PI / 2) * (i % 2 ? 1 : -1)
      w.forEach((q, s) => (q.rotation.x = (s ? -1 : 1) * (0.35 + 0.35 * Math.sin(t * 34 + i))))
    }
  })

  yield
}
