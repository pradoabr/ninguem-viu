import * as THREE from "three"
import type { Esculturas } from "../base/esculturas"
import type { Materiais } from "../base/materiais"
import type { Pecas } from "../base/pecas"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { FormaCarta } from "./objetosDaCarta"
import type { Base, Entrega } from "../contexto"
import type { FormaConfucio } from "../mundos/confucio/objetos"
import type { FormaMaquiavel } from "../mundos/maquiavel/objetos"
import type { FormaMontaigne } from "../mundos/montaigne/objetos"
import type { FormaNietzsche } from "../mundos/nietzsche/objetos"
import type { FormaPlatao } from "../mundos/platao/objetos"
import type { FormaSartre } from "../mundos/sartre/objetos"
import type { FormaSchopenhauer } from "../mundos/schopenhauer/objetos"

export function* montaAchados(
  cenario: Base &
    Terreno &
    Materiais &
    Pecas &
    Plantio &
    Esculturas &
    FormaNietzsche &
    FormaSartre &
    FormaMontaigne &
    FormaConfucio &
    FormaMaquiavel &
    FormaSchopenhauer &
    FormaPlatao &
    FormaCarta,
) {
  const {
    mundo,
    ACHADOS,
    outro,
    platao,
    cena,
    poe,
    extruda,
    arcoForma,
    marcos,
    ouro,
    ouroL,
    rubro,
    rubroL,
    formaNietzsche,
    formaSartre,
    formaMontaigne,
    formaConfucio,
    formaMaquiavel,
    formaSchopenhauer,
    formaPlatao,
    formaCarta,
  } = cenario

  const objetos = ACHADOS.map((a, pos) => {
    const i = a.m
    const g = new THREE.Group()
    const ad = (x: THREE.BufferGeometry, y = 0, m = ouro, t = ouroL, ang = 24) => {
      const q = poe(x, m, t, ang)
      q.position.y = y
      g.add(q)
      return q
    }
    if (!outro && i === 1) {
      ad(new THREE.TorusKnotGeometry(0.34, 0.085, 130, 12, 2, 3), 0, rubro, rubroL, 60)
    }
    if (!outro && i === 2) {
      ad(new THREE.ConeGeometry(0.2, 0.62, 20).rotateX(Math.PI), 0)
      ad(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20), 0.37)
      ad(new THREE.CylinderGeometry(0.008, 0.008, 26, 6), 13.4)
    }
    if (!outro && i === 3) {
      ad(extruda(arcoForma(0.72, 0.95, 0.44, 0.75), 0.24), -0.45)
    }
    if (!outro && i === 4) {
      ad(new THREE.BoxGeometry(0.8, 0.44, 0.5), -0.12)
      const t = ad(new THREE.CylinderGeometry(0.25, 0.25, 0.8, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-0.5), 0.14)
      t.position.z = -0.03
      ad(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 14).rotateX(Math.PI / 2), 0).position.z = 0.27
    }
    if (!outro && i === 5) {
      ad(new THREE.ConeGeometry(0.72, 0.36, 8, 1, true), 0.35, rubro, rubroL)
      ad(new THREE.CylinderGeometry(0.014, 0.014, 1.15, 8), -0.05)
      const c = ad(new THREE.TorusGeometry(0.08, 0.014, 8, 20, Math.PI).rotateX(Math.PI), -0.62)
      c.position.x = 0.08
    }
    if (!outro && i === 6) {
      ad(
        new THREE.LatheGeometry(
          [
            [0.36, -0.3],
            [0.33, -0.24],
            [0.24, -0.05],
            [0.2, 0.15],
            [0.12, 0.27],
            [0, 0.3],
          ].map(([x, y]) => new THREE.Vector2(x, y)),
          26,
        ),
      )
      ad(new THREE.SphereGeometry(0.07, 14, 10), -0.32, ouro, ouroL, 60)
      ad(new THREE.TorusGeometry(0.07, 0.018, 8, 20), 0.36, ouro, ouroL, 60)
    }
    if (!outro && i === 7) {
      for (const x of [-0.42, 0, 0.42]) {
        ad(new THREE.BoxGeometry(0.09, 0.9, 0.09), 0).position.x = x
      }
      for (const y of [-0.16, 0.2]) {
        ad(new THREE.BoxGeometry(1.15, 0.08, 0.05), y).position.z = 0.06
      }
    }
    if (!outro && i === 8) {
      const e = new THREE.OctahedronGeometry(0.42)
      e.scale(0.5, 1.25, 0.5)
      ad(e)
      const f = new THREE.OctahedronGeometry(0.42)
      f.scale(1.1, 0.36, 0.36)
      ad(f)
    }
    if (outro && a.p === undefined) {
      ;(platao
        ? formaPlatao
        : mundo === "nietzsche"
          ? formaNietzsche
          : mundo === "montaigne"
            ? formaMontaigne
            : mundo === "schopenhauer"
              ? formaSchopenhauer
              : mundo === "confucio"
                ? formaConfucio
                : mundo === "maquiavel"
                  ? formaMaquiavel
                  : formaSartre)(i as number, ad)
    }
    if (typeof i === "string") {
      formaCarta(i, ad)
    }
    const p = marcos[pos]
    g.position.set(p.x, a.p === undefined ? a.y : p.y, p.z)
    g.userData.quem = a.nome
    cena.add(g)
    return g
  })

  yield
  return { objetos }
}

export type Achados = Entrega<typeof montaAchados>
