import * as THREE from "three"
import { giro, lugar } from "../../caminho/trilho"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { sorteio } from "../../util/conta"

export function* montaPrimeiroPlano(cenario: Base & Terreno & Materiais & Plantio) {
  const { cena, relevo, outro, ambiente, ACHADOS, FRASES, pinta, poe, cheio, reserva, bichoAli, vago, quadradinho } = cenario
  const escura = pinta({ escuro: 1 })
  const escuraL = pinta({ escuro: 1 }, true)

  const pedraGeo = (semente: number) => {
    const g = new THREE.IcosahedronGeometry(1, 9)
    const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      const y = p.getY(i)
      const z = p.getZ(i)
      const k = 1 + 0.26 * Math.sin(x * 4.1 + semente) * Math.cos(y * 3.3 + z * 2.7 + semente * 2)
      p.setXYZ(i, x * k * 1.25, Math.max(-0.3, y * k * 1.1), z * k)
    }
    const n = g.attributes.normal as THREE.BufferAttribute
    const w = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      w.fromBufferAttribute(p, i).normalize()
      n.setXYZ(i, w.x, w.y, w.z)
    }
    return g
  }

  const pedras = [1, 5, 9].map(pedraGeo)

  const ramo = (n: number, abre: number, alto: number, folha: number) => {
    const l: THREE.Shape[] = []
    for (let i = 0; i < n; i++) {
      const a = (i - (n - 1) / 2) * abre
      const h = alto * (1 - Math.abs(a) * 0.35) * (0.85 + ((i * 7) % 4) * 0.08)
      const x = Math.sin(a) * h
      const y = Math.cos(a) * h
      const e = 0.012 + alto * 0.004
      const c = new THREE.Shape()
      c.moveTo(-e, 0)
      c.quadraticCurveTo(-e, y * 0.6, x - e, y)
      c.lineTo(x + e, y)
      c.quadraticCurveTo(e, y * 0.6, e, 0)
      c.closePath()
      l.push(c)
      const f = new THREE.Shape()
      f.absellipse(
        x + Math.sin(a * 1.6) * folha,
        y + Math.cos(a * 1.6) * folha,
        folha * 0.42,
        folha,
        0,
        Math.PI * 2,
        false,
        -a * 1.6,
      )
      l.push(f)
    }
    return new THREE.ShapeGeometry(l, 10)
  }

  const ramos = [ramo(5, 0.42, 0.7, 0.2), ramo(4, 0.2, 2.3, 0.1), ramo(7, 0.3, 0.45, 0.12)]
  const folhaRubra = pinta({ tinta: ["#d8504c", "#7d1a2c"] })
  const folhaRubraL = pinta({ tinta: ["#d8504c", "#7d1a2c"] }, true)
  const q = sorteio(777)
  const antesB2 = new Set(cheio)

  cena.traverse((o) => {
    if (o.userData.quem && o.userData.quem !== "menina") {
      const p = o.getWorldPosition(new THREE.Vector3())
      if (p.lengthSq() > 1) {
        reserva(p.x, p.z, 1.2)
      }
    }
  })

  for (const k of cheio) {
    if (!antesB2.has(k)) {
      bichoAli.add(k)
    }
  }

  const finca = (o: THREE.Object3D, d: number, l: number, afunda: number) => {
    const p = lugar(d, l, 0)
    o.position.set(p.x, relevo(p.x, p.z) - afunda, p.z)
    cena.add(o)
  }

  for (let d = outro ? 62 : 90, i = 0; d < 405; d += 4.6 + q() * 4.4, i++) {
    if (!ambiente.pedras(d)) {
      continue
    }
    const s = i % 2 ? 1 : -1
    const livra = ACHADOS.some((a) => a.p === undefined && Math.sign(a.lado) === s && d > a.d - 4 && d < a.d + 16) ? 5 : 0
    const l = s * (livra + ((d > 186 && d < 246 ? 9 : 4.6) + q() * 3.4))
    const e = 0.45 + q() * q() * 1.5
    const lv = vago(d, l, e * 1.15)
    if (lv === null) {
      continue
    }
    const p = poe(pedras[i % 3], escura, escuraL, 38)
    p.scale.set(e, e * (0.8 + q() * 0.7), e)
    {
      const c = lugar(d, lv, 0)
      const n = Math.ceil(e * 2.4)
      for (let i = -n; i <= n; i++) {
        for (let j = -n; j <= n; j++) {
          if (i * i + j * j <= n * n) {
            cheio.add(quadradinho(c.x + i / 2, c.z + j / 2))
          }
        }
      }
    }
    p.rotation.y = q() * 6
    finca(p, d, lv, 0.08)
    for (let j = 0; j < 2; j++) {
      const rubra = (i + j) % 3 === 0
      const baixa = FRASES.some((f) => f.lado * s > 0 && Math.abs(d - f.d) < 12)
      const r1 = poe(
        ramos[baixa && (i + j) % 3 === 1 ? 2 : (i + j) % 3],
        rubra ? folhaRubra : escura,
        rubra ? folhaRubraL : escuraL,
      )
      r1.rotation.y = giro(d) + (q() - 0.5) * 0.7
      r1.scale.setScalar(0.8 + q() * 0.7)
      const dr = d - 0.7 - q() * 1.2
      const lr = vago(dr, lv + (q() - 0.5) * (1.4 + e * 2), 0.35)
      if (lr !== null) {
        finca(r1, dr, lr, 0.04)
        reserva(r1.position.x, r1.position.z, 0.7)
      }
    }
  }

  yield
}
