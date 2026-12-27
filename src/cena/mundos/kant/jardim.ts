import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa } from "../../../util/conta"

export function* montaJardim(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Agua) {
  const {
    passeio,
    pinta,
    pedra,
    traco,
    poe,
    matriz,
    AGUA,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    noChao,
    guardaGeo,
    vivos,
    tronco2,
    acasoPlantas,
    salgueiroG,
    espelho,
  } = cenario
  const g = lugarNovo(104, 206)
  const T = punhado(escuro, escuroL)
  const C = punhado(pinta({ mole: true, folha: true }), null, true)
  const F1 = punhado(...tinge("#8fbf9c", "#2f6a5c"))
  const F2 = punhado(...tinge("#f0a59b", "#b0485a"))
  const P = punhado(pedra, traco)
  espelho(g, 160, 18, 28, 28)
  espelho(g, 178, -19, 28, 28)

  for (const [dd, l, a] of [
    [152, -13, 7.5],
    [166, 27, 9],
    [171, 12.5, 7],
    [186, -30, 10],
    [189, -11.5, 7.5],
  ]) {
    const topo = tronco2(T, noChao(dd, l), a, 0.42, (acasoPlantas() - 0.5) * 2)

    const H = a * 1.42
    for (const [k, z1, e] of [
      [1, -1.5, 0.94],
      [0, 0.1, 1.04],
      [1, 1.3, 0.84],
    ]) {
      C.por(
        salgueiroG[k],
        matriz(
          topo.x + (acasoPlantas() - 0.5) * 1.2,
          topo.y - H * 0.5 + a * 0.3,
          topo.z + z1,
          giro(dd) + (acasoPlantas() - 0.5) * 0.5,
          [H * 1.08 * e * (acasoPlantas() > 0.5 ? 1 : -1), H * e, 1],
        ),
        { peso: (_x, y) => Math.pow(0.5 - y, 2) * 0.8 },
      )
    }
  }

  const lirio = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.absarc(0, 0, 0.6, 0.25, Math.PI * 2 - 0.25, false)
    s.closePath()
    return guardaGeo(new THREE.ShapeGeometry(s, 14).rotateX(-Math.PI / 2))
  })()
  const petala = guardaGeo(new THREE.ConeGeometry(0.16, 0.4, 6).rotateX(Math.PI))

  for (let i = 0; i < 46; i++) {
    const c = i % 2 ? [160, 18] : [178, -19]
    const a = acasoPlantas() * 6.3
    const R1 = 3 + acasoPlantas() * 7
    const p = lugar(c[0] + Math.sin(a) * R1, c[1] + Math.cos(a) * R1, AGUA + 0.03)
    const e = 0.6 + acasoPlantas() * 1.1
    F1.por(lirio, matriz(p.x, p.y, p.z, acasoPlantas() * 6, e))
    if (i % 4 === 0) {
      for (let k = 0; k < 5; k++) {
        F2.por(
          petala,
          matriz(
            p.x + Math.cos(k * 1.26) * 0.13,
            p.y + 0.2,
            p.z + Math.sin(k * 1.26) * 0.13,
            0,
            1,
            Math.sin(k * 1.26) * 0.5,
            -Math.cos(k * 1.26) * 0.5,
          ),
        )
      }
    }
  }

  const [ou, ouL] = tinge("#f0cd86", "#a06a2c")
  const b = noChao(184, 17.5)
  const eixo = new THREE.Group()
  const pratos: THREE.Object3D[] = []
  P.por(
    guardaGeo(
      new THREE.LatheGeometry(
        [
          [2.6, -2],
          [2.6, 0.5],
          [1.9, 0.9],
          [1.5, 1.6],
          [0.6, 2.4],
          [0.42, 6],
          [0.62, 6.2],
          [0.4, 6.5],
          [0.34, 13],
          [0.7, 13.3],
          [0.3, 13.8],
          [0.42, 14.6],
          [0, 15.4],
        ].map(([x, y]) => new THREE.Vector2(x, y)),
        26,
      ),
    ),
    matriz(b.x, b.y, b.z),
  )
  eixo.position.set(b.x, b.y + 13.4, b.z + 0.7)
  eixo.rotation.y = giro(184)
  eixo.add(poe(guardaGeo(new THREE.CylinderGeometry(0.1, 0.1, 13, 8).rotateZ(Math.PI / 2)), ou, ouL, 60))

  for (const q of [-1, 1]) {
    const p = new THREE.Group()
    p.position.x = q * 6.4
    p.add(
      poe(
        guardaGeo(
          new THREE.LatheGeometry(
            [
              [0, -6.1],
              [1.2, -5.95],
              [1.9, -5.5],
              [2, -5.4],
            ].map(([x, y]) => new THREE.Vector2(x, y)),
            26,
          ),
        ),
        ou,
        ouL,
      ),
    )
    for (const a of [0.5, 2.6, 4.7]) {
      const c = poe(guardaGeo(new THREE.CylinderGeometry(0.02, 0.02, 5.75, 4)), ou, ouL, 80)
      c.position.set(Math.cos(a), -2.7, Math.sin(a))
      c.rotation.set(-Math.sin(a) * 0.36, 0, Math.cos(a) * 0.36)
      p.add(c)
    }
    if (q < 0) {
      for (let i = 0; i < 9; i++) {
        const c = poe(guardaGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 18)), ou, ouL)
        c.position.set((acasoPlantas() - 0.5) * 1.6, -5.7 + i * 0.13, (acasoPlantas() - 0.5) * 1.2)
        p.add(c)
      }
    } else {
      const c = poe(guardaGeo(new THREE.OctahedronGeometry(0.62)), ...tinge("#e7f1ea", "#5b8f87"))
      c.position.y = -4.9
      c.scale.y = 1.4
      p.add(c)
    }
    eixo.add(p)
    pratos.push(p)
  }

  g.add(eixo)

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    const k = 0.24 * (1 - faixa(passeio.metro, 160, 180)) + 0.012 * Math.sin(t * 0.5)
    eixo.rotation.z = k
    pratos.forEach((p) => (p.rotation.z = -k))
  })

  for (const k of [T, C, F1, F2, P]) {
    k.fecha(g)
    yield
  }
  yield
}
