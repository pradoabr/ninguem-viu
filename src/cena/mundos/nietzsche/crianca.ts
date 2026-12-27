import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaCrianca(
  cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros,
) {
  const {
    passeio,
    poe,
    V3,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    guardaGeo,
    noChao,
    vivos,
    acasoPlantas,
    galho,
    ouro,
    ouroL,
    lateG,
  } = cenario
  const g = lugarNovo(196, 306)
  const T = punhado(escuro, escuroL)
  const cores = [
    ["#e8635a", "#8a1f30"],
    ["#f4c869", "#a3632a"],
    ["#6fb0b6", "#27566a"],
    ["#f3e6cf", "#b08470"],
  ].map(([a, b]) => tinge(a, b))
  const pa = new THREE.Shape()
  pa.moveTo(0, 0)
  pa.lineTo(0.05, 0.95)
  pa.lineTo(0.62, 0.62)
  pa.closePath()

  const pg = (() => {
    const q = new THREE.ShapeGeometry(pa)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      a.setZ(i, a.getX(i) * 0.5)
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })()
  const rodas: { o: THREE.Object3D; v: number }[] = []

  for (let i = 0; i < 24; i++) {
    const s = i % 2 ? 1 : -1
    const dd = 232 + i * 1.65
    const l = s * (3.4 + (i % 5) * 1.5 + acasoPlantas())
    const h = 1.2 + acasoPlantas() * 2
    const b = noChao(dd, l)
    const e = 0.6 + acasoPlantas() * 0.7
    const o = new THREE.Group()
    galho(T, b, b.clone().add(new V3(0, h, 0)), 0.035, 0.025)
    for (let k = 0; k < 4; k++) {
      const [m, l2] = cores[(i + (k % 2)) % 4]
      const q = poe(pg, m, l2)
      q.rotation.z = (k * Math.PI) / 2
      o.add(q)
    }
    o.add(poe(guardaGeo(new THREE.SphereGeometry(0.08, 8, 6)), ouro, ouroL, 90))
    o.position.set(b.x, b.y + h, b.z + 0.1)
    o.rotation.y = giro(dd) - s * 0.3
    o.scale.setScalar(e)
    g.add(o)
    rodas.push({ o, v: 0.6 + acasoPlantas() * 0.7 })
  }

  const lo = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 1.1)
    s.lineTo(0.75, 0)
    s.lineTo(0, -1.3)
    s.lineTo(-0.75, 0)
    s.closePath()
    return guardaGeo(new THREE.ShapeGeometry(s))
  })()
  const rab = guardaGeo(new THREE.PlaneGeometry(0.34, 0.2))
  const pipas: { o: THREE.Group; b: THREE.Vector3; f: number }[] = []

  ;[
    [246, -7, 8.5, 1.3],
    [252, 6, 10, 1.6],
    [259, -12, 13, 1.9],
    [262, 13, 9, 1.4],
    [270, -6, 15, 1.7],
    [276, 9, 16, 2],
  ].forEach(([dd, l, y, e], i) => {
    const o = new THREE.Group()
    const [m, l2] = cores[i % 4]
    o.add(poe(lo, m, l2))
    for (let k = 0; k < 7; k++) {
      const q = poe(rab, ...cores[(i + 1 + k) % 4])
      q.position.set(Math.sin(k * 0.9) * 0.24, -1.5 - k * 0.42, 0)
      q.rotation.z = Math.sin(k * 1.7) * 0.7
      o.add(q)
    }
    o.scale.setScalar(e)
    const b = lugar(dd, l, y)
    g.add(o)
    pipas.push({ o, b, f: i * 1.3 })
  })

  const pi = new THREE.Group()
  const pb = noChao(247, -5.6, 0.1)
  pi.add(
    poe(
      lateG(
        [
          [0, 0],
          [0.08, 0.1],
          [0.2, 0.5],
          [0.9, 1.3],
          [1.15, 1.9],
          [0.95, 2.35],
          [0.3, 2.6],
          [0.14, 2.7],
          [0.12, 3.3],
          [0, 3.32],
        ],
        30,
      ),
      cores[0][0],
      cores[0][1],
      50,
    ),
  )
  for (const [y, r1] of [
    [1.62, 1.09],
    [2.1, 1.12],
  ]) {
    const q = poe(guardaGeo(new THREE.TorusGeometry(r1, 0.07, 8, 40).rotateX(Math.PI / 2)), ouro, ouroL, 70)
    q.position.y = y
    pi.add(q)
  }
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2
    const q = poe(guardaGeo(new THREE.OctahedronGeometry(0.2)), cores[1][0], cores[1][1])
    q.position.set(Math.cos(a) * 1.18, 1.87, Math.sin(a) * 1.18)
    pi.add(q)
  }
  pi.position.copy(pb)
  g.add(pi)
  T.fecha(g)

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of rodas) {
      q.o.rotation.z = -t * q.v - passeio.metro * 0.3
    }
    for (const q of pipas) {
      q.o.position.set(q.b.x + 1.1 * Math.sin(t * 0.5 + q.f), q.b.y + 0.7 * Math.sin(t * 0.7 + q.f * 2), q.b.z)
      q.o.rotation.set(-0.15, 0.3 * Math.sin(t * 0.4 + q.f), 0.28 * Math.sin(t * 0.5 + q.f + 1))
    }
    pi.rotation.set(0.12 * Math.sin(t * 1.3), t * 4, 0.12 * Math.cos(t * 1.3), "XZY")
  })

  yield
}
