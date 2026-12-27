import * as THREE from "three"
import { lugar } from "../../caminho/trilho"
import type { Materiais } from "./materiais"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { mix, sorteio } from "../../util/conta"

export function montaPecas(cenario: Base & Terreno & Materiais) {
  const { passeio, outro, cena, relevo, pinta, poe } = cenario

  const arcoForma = (w: number, h: number, vao: number, vaoH: number, cornija = 0.12) => {
    const s = new THREE.Shape()
    const a = w / 2
    const c = cornija * w * 0.5
    s.moveTo(-a, 0)
    s.lineTo(-a, h - c * 1.6)
    s.lineTo(-a - c * 0.5, h - c * 1.6)
    s.lineTo(-a - c * 0.5, h - c)
    s.lineTo(-a - c, h - c)
    s.lineTo(-a - c, h)
    s.lineTo(a + c, h)
    s.lineTo(a + c, h - c)
    s.lineTo(a + c * 0.5, h - c)
    s.lineTo(a + c * 0.5, h - c * 1.6)
    s.lineTo(a, h - c * 1.6)
    s.lineTo(a, 0)
    s.lineTo(vao / 2, 0)
    s.lineTo(vao / 2, vaoH - vao / 2)
    s.absarc(0, vaoH - vao / 2, vao / 2, 0, Math.PI, false)
    s.lineTo(-vao / 2, 0)
    s.closePath()
    return s
  }

  const extruda = (s: THREE.Shape, d: number) => {
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 22 })
    g.translate(0, 0, -d / 2)
    return g
  }

  const colunaGeo = (h: number, r0: number, semente: number) => {
    const r = sorteio(semente)
    const p: THREE.Vector2[] = [
      new THREE.Vector2(r0 * 1.7, 0),
      new THREE.Vector2(r0 * 1.7, 0.4),
      new THREE.Vector2(r0 * 1.15, 0.7),
    ]
    let y = 1.2
    while (y < h - 1) {
      const raio = r0 * mix(1.12, 0.78, y / h)
      p.push(
        new THREE.Vector2(raio, y),
        new THREE.Vector2(raio * 1.38, y + 0.06),
        new THREE.Vector2(raio * 1.38, y + 0.26),
        new THREE.Vector2(raio * 1.02, y + 0.34),
        new THREE.Vector2(raio * 1.18, y + 0.42),
        new THREE.Vector2(raio * 1.18, y + 0.5),
        new THREE.Vector2(raio * 0.99, y + 0.58),
      )
      y += 1.4 + r() * 4.2
    }
    p.push(new THREE.Vector2(r0 * 0.78, h))
    return new THREE.LatheGeometry(p, 34)
  }

  const colunas = [colunaGeo(34, 0.75, 3), colunaGeo(46, 1.05, 8), colunaGeo(24, 0.5, 5)]
  const hasteGeo = new THREE.LatheGeometry(
    [
      [0.09, 0],
      [0.05, 4],
      [0.05, 6],
      [0.12, 6.05],
      [0.16, 6.9],
      [0.05, 7],
      [0.045, 9],
      [0.75, 8.85],
      [0.82, 8.95],
      [0.05, 9.5],
      [0.4, 9.75],
      [0.44, 9.82],
      [0.04, 10.15],
      [0.03, 11.5],
      [0.09, 11.6],
      [0, 11.75],
    ].map(([x, y]) => new THREE.Vector2(x, y)),
    18,
  )
  const tronco = pinta({ tinta: ["#a93c49", "#5a1530"] })
  const troncoL = pinta({ tinta: ["#a93c49", "#5a1530"] }, true)
  passeio.palco = outro ? new THREE.Group() : cena

  const poeColuna = (d: number, lado: number, tipo: number, esc = 1, escuro = false) => {
    const m = escuro ? poe(colunas[tipo], tronco, troncoL) : poe(colunas[tipo])
    const p = lugar(d, lado, 0)
    m.position.set(p.x, relevo(p.x, p.z) - 1, p.z)
    m.scale.setScalar(esc)
    passeio.palco.add(m)
  }

  const poeHaste = (d: number, lado: number, inclina: number, esc = 1) => {
    const m = poe(hasteGeo)
    const p = lugar(d, lado, 0)
    m.position.set(p.x, relevo(p.x, p.z) - 0.6, p.z)
    m.rotation.set(inclina * 0.4, lado, inclina)
    m.scale.setScalar(esc)
    passeio.palco.add(m)
  }

  return { arcoForma, extruda, colunas, tronco, troncoL, poeColuna, poeHaste }
}

export type Pecas = ReturnType<typeof montaPecas>
