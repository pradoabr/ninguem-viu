import * as THREE from "three"
import type { Punhado } from "../tipos"
import type { Arvores } from "./arvores"
import type { Crescimento } from "./crescimento"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Placas } from "./placas"
import type { Base } from "../contexto"

export function montaLetreiros(cenario: Base & Placas & Crescimento & Ferramentas & Arvores & Esculturas) {
  const { placa, guardaGeo, galho, suaviza } = cenario

  const escrito = (texto: string, alto: number, cor = "#2c1f2a", largo = 768) => {
    const c = document.createElement("canvas")
    c.width = largo
    c.height = 160
    const x = c.getContext("2d")!
    const tx = new THREE.CanvasTexture(c)
    const faz = () => {
      x.clearRect(0, 0, largo, 160)
      x.font = "400 104px 'Josefin Sans', sans-serif"
      x.textAlign = "center"
      x.textBaseline = "middle"
      x.fillStyle = cor
      x.fillText(texto, largo / 2, 88)
      tx.needsUpdate = true
    }
    faz()
    document.fonts
      .load("400 104px 'Josefin Sans'")
      .then(faz)
      .catch(() => {})
    return placa(tx, alto)
  }

  const junta = (a: THREE.Vector3, b: THREE.Vector3, cai: number, n = 12) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const u = i / n
      const p = a.clone().lerp(b, u)
      p.y -= Math.sin(u * Math.PI) * cai
      return p
    })

  const corda = (P: Punhado, a: THREE.Vector3, b: THREE.Vector3, cai: number, r0 = 0.03, n = 10) => {
    const l = junta(a, b, cai, n)
    for (let i = 1; i < l.length; i++) {
      galho(P, l[i - 1], l[i], r0, r0)
    }
  }

  const lateG = (l: number[][], n = 20) =>
    guardaGeo(
      new THREE.LatheGeometry(
        l.map(([x, y]) => new THREE.Vector2(x, y)),
        n,
      ),
    )
  const lateS = (l: number[][], n = 26) =>
    lateG(
      suaviza(l.map(([x, y]) => [x, y, 0])).map(([x, y]) => [Math.max(0, x), y]),
      n,
    )

  return { escrito, junta, corda, lateG, lateS }
}

export type Letreiros = ReturnType<typeof montaLetreiros>
