import * as THREE from "three"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "./totens"

export function* montaEscadas(cenario: Base & Terreno & Materiais & Pecas & Totens) {
  const { passeio, subidas, pinta, poe, poeHaste, poeColuna, paraJuntar } = cenario
  for (const [d, l, i, e] of [
    [14, 21, 0.12, 0.9],
    [24, 30, -0.2, 0.7],
    [30, -60, -0.1, 1.2],
    [36, 38, 0.15, 1.3],
  ]) {
    poeHaste(d, l, i, e)
  }
  for (const [d, l, t, e] of [
    [70, -46, 1, 0.8],
    [78, 44, 1, 0.9],
  ]) {
    poeColuna(d, l, t, e)
  }

  for (const q of subidas) {
    const eC = q.id === "confucio"
    const mE = pinta({ tinta: eC ? ["#b4d3ca", "#4b7a74"] : ["#ecc3a6", "#8f5138"] })
    const tE = pinta({ tinta: eC ? ["#b4d3ca", "#2d5450"] : ["#ecc3a6", "#6a3322"] }, true)
    const g = new THREE.Group()
    const laje = new THREE.BoxGeometry(q.larg, 0.7, q.vao * 1.12)
    const guia1 = new THREE.BoxGeometry(0.42, 0.95, q.vao * 1.02)
    for (let i = 0; i < q.n; i++) {
      const w = q.pe - (i + 0.5) * q.vao
      const y = q.base + (i + 1) * q.sobe
      const a = poe(laje, mE, tE)
      a.position.set(0.02 * Math.sin(i * 5), y - 0.35, w)
      a.rotation.y = 0.012 * Math.sin(i * 7)
      g.add(a)
      for (const s of [-1, 1]) {
        const b = poe(guia1, mE, tE)
        b.position.set(s * (q.larg / 2 + 0.2), y - 0.25, w)
        g.add(b)
      }
    }
    for (const s of [-1, 1]) {
      for (const [w, y] of [
        [q.pe + 0.2, q.base],
        [q.topo - 0.3, q.base + q.alto],
      ]) {
        const c = poe(new THREE.BoxGeometry(0.62, 1.5, 0.62), mE, tE)
        const b = poe(new THREE.SphereGeometry(0.32, 20, 14), mE, tE, 90)
        c.position.set(s * (q.larg / 2 + 0.24), y + 0.45, w)
        b.position.set(s * (q.larg / 2 + 0.24), y + 1.45, w)
        g.add(c, b)
      }
    }
    g.position.set(q.x, 0, q.z)
    g.rotation.y = q.ry
    passeio.palco.add(g)
    paraJuntar.push(g)
  }

  yield
}
