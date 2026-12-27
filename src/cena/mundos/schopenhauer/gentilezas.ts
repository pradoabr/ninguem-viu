import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Materiais } from "../../base/materiais"
import type { Ovelhas } from "../../base/ovelhas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, limita } from "../../../util/conta"

export function* montaGentilezasSchopenhauer(
  cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Esculturas & Bichos & Ovelhas & Gentilezas,
) {
  const {
    passeio,
    calmo,
    relevo,
    pinta,
    V3,
    noChao,
    vivos,
    escuro,
    voltaCurta,
    bola,
    loft,
    roda2,
    paraEla,
    pegadas,
    perto2,
    grupoSolto,
    junto,
    esf,
    sombraNoPe,
    repara,
    sopraFlor,
    vagalumes,
  } = cenario
  pegadas(110, 152, 0.62)
  yield

  for (const [dd, l] of [
    [154.5, -3.6],
    [158.5, 5],
    [163, -5.4],
    [167, 3.7],
    [171.5, -3.6],
    [176, 5.6],
    [180.5, -5],
    [185, 3.7],
  ]) {
    for (let k = 0; k < 2; k++) {
      const r1 = roda2("#f2f8fb")
      const p = noChao(dd + 1.6 + (k ? 0.12 : -0.16), l * 0.72 + (k ? 0.4 : -0.36), 0.075)
      const f = dd * 0.37 + k * 0.5
      r1.o.position.copy(p)
      r1.o.scale.setScalar(0.3 + 0.1 * k)
      vivos.push((t, dt) => {
        if (!perto2(dd, 30) || passeio.metro < 146 || passeio.metro > 190 || !dt || calmo.matches) {
          return void (r1.o.visible = false)
        }
        r1.k(((t * 0.8 + f) % 1) * 1.25)
      })
    }
  }

  {
    const o = grupoSolto()
    const m = pinta({ bicho: true, tinta: ["#9a6a48", "#4a2b20"] })
    const m2 = pinta({ bicho: true, tinta: ["#b98a62", "#61402c"] })
    const nov = (a: number, b: number, c: number) =>
      bola(30, 22, (w) => {
        const k = 1 + 0.07 * Math.sin(w.x * 17 + w.y * 5) * Math.sin(w.y * 15 + 1) * Math.sin(w.z * 16 + 2)
        return w.multiplyScalar(k).multiply(new V3(a, b, c))
      })
    const corpo = new THREE.Group()
    const cab = new THREE.Group()
    const rabo = new THREE.Group()
    o.add(corpo)
    junto(corpo, nov(0.24, 0.15, 0.13), m, -0.05, 0, 0)
    junto(corpo, nov(0.17, 0.185, 0.165), m2, 0.12, 0.02, 0)
    corpo.position.y = 0.44
    corpo.add(cab, rabo)
    cab.position.set(0.24, 0.24, 0)
    junto(corpo, nov(0.075, 0.13, 0.075), m, 0.2, 0.13, 0)
    junto(cab, nov(0.09, 0.085, 0.082), m)
    junto(cab, nov(0.095, 0.085, 0.095), m2, -0.015, 0.09, 0)
    junto(
      cab,
      loft(
        [
          [0.05, -0.015, 0.045],
          [0.13, -0.025, 0.032],
          [0.2, -0.03, 0.028],
          [0.215, -0.03, 0.008],
        ],
        10,
      ),
      m,
    )
    junto(cab, esf(0.018), escuro, 0.212, -0.018, 0)
    const ore = [-1, 1].map((s) => {
      const x = junto(cab, nov(0.045, 0.1, 0.035), m2, -0.005, -0.03, s * 0.092)
      junto(cab, esf(0.013), escuro, 0.076, 0.02, s * 0.042)
      return x
    })
    rabo.position.set(-0.27, 0.06, 0)
    junto(
      rabo,
      loft(
        [
          [0, 0, 0.022],
          [-0.05, 0.1, 0.018],
          [-0.06, 0.18, 0.014],
        ],
        7,
      ),
      m,
    )
    junto(rabo, nov(0.062, 0.062, 0.062), m2, -0.065, 0.22, 0)
    const patas = [
      [0.14, 0.075, 0],
      [0.14, -0.075, 0.5],
      [-0.17, 0.075, 0.5],
      [-0.17, -0.075, 0],
    ].map(([x, zz, f]) => {
      const q = new THREE.Group()
      q.position.set(x, 0.38, zz)
      junto(
        q,
        loft(
          [
            [0, 0.04, 0.05],
            [0, -0.12, 0.028],
            [0, -0.3, 0.022],
            [0, -0.36, 0.024],
          ],
          8,
        ),
        m,
      )
      junto(q, nov(0.05, 0.05, 0.048), m2, 0, -0.26, 0)
      junto(q, esf(0.032, 1.3, 0.6, 1), m, 0.012, -0.36, 0)
      o.add(q)
      return { q, f, tras: x < 0 }
    })
    sombraNoPe(o, 0.42)
    o.scale.setScalar(1.85)
    o.userData.quem = "poodle"
    let s0 = 159.5
    let anda = 0
    let fase = 0
    let senta = 1
    let vira1 = 0
    let volta2 = 0
    const FOLGA = 1.4
    let lad = -1.3 - FOLGA
    vivos.push((t, dt) => {
      o.visible = perto2(s0, 44, -6) && passeio.metro < 192
      if (!o.visible) {
        if (passeio.metro < 130) {
          s0 = 159.5
        }
        return
      }
      const quer = limita(passeio.metroGuia + 1.5, 159.5, 183)
      const falta = quer - s0
      const vel1 = calmo.matches || Math.abs(falta) > 12 ? 0 : limita(falta * 1.6, -5, 5)
      if (calmo.matches || Math.abs(falta) > 12) {
        s0 = quer
      } else if (Math.abs(falta) > 0.25 || anda > 0.1) {
        s0 += vel1 * dt
      }
      const mov = Math.abs(vel1) > 0.35 ? 1 : 0
      anda += (mov - anda) * (1 - Math.exp(-dt * 7))
      fase += Math.abs(vel1) * dt * 3.4
      senta += ((mov ? 0 : 1) - senta) * (1 - Math.exp(-dt * (mov ? 9 : 2.4)))
      {
        lugar(s0, 0, 0, o.position)
        lugar(s0, 1, 0, passeio.vetor).sub(o.position)
        const x0 = passeio.metroGuia
        const c = lugar(x0, 0, 0, o.position)
        const la =
          limita(
            (passeio.andante.position.x - c.x) * passeio.vetor.x + (passeio.andante.position.z - c.z) * passeio.vetor.z,
            -1.5,
            1.5,
          ) -
          FOLGA +
          0.2 * faixa(s0, 167, 169.5) * (1 - faixa(s0, 172, 175))
        lad += (la - lad) * (dt ? 1 - Math.exp(-dt * 3) : 1)
      }
      lugar(s0, lad - 0.1 * Math.sin(s0 * 0.6), 0, o.position)
      o.position.y = relevo(o.position.x, o.position.z) + 0.045 * anda * Math.abs(Math.sin(fase))
      volta2 = vel1 < -0.35 ? 1 : vel1 > 0.35 ? 0 : volta2
      const r1 = giro(s0) + Math.PI / 2 + volta2 * Math.PI
      o.rotation.y += voltaCurta(r1 - o.rotation.y) * (dt ? 1 - Math.exp(-dt * 8) : 1)
      corpo.rotation.z = 0.62 * senta
      corpo.position.set(-0.05 * senta, 0.44 - 0.07 * senta, 0)
      patas.forEach(({ q, f, tras }) => {
        q.rotation.z = 0.62 * anda * Math.sin(fase + f * Math.PI * 2) + (tras ? 1.15 * senta : 0)
        q.position.y = tras ? 0.38 - 0.24 * senta : 0.38
      })
      vira1 += (limita(paraEla(o), -1.1, 1.1) * (0.35 + 0.65 * senta) - vira1) * (1 - Math.exp(-dt * 3))
      cab.rotation.set(0, vira1, -0.5 * senta + 0.18 * senta * faixa(Math.sin(t * 0.5), 0.6, 0.9))
      rabo.rotation.x = 0.6 * Math.sin(t * (9 + 3 * anda)) * (0.45 + 0.55 * anda)
      ore.forEach((q, i) => (q.rotation.x = (i ? -1 : 1) * 0.35 * anda * Math.abs(Math.sin(fase))))
    })
    repara(o.position, () => o.visible)
  }

  yield
  for (const [dd, l, h] of [
    [334, 2.7, 0.8],
    [336.4, -2.8, 0.95],
    [344, -2.6, 0.75],
  ]) {
    sopraFlor(dd, l, h)
  }
  vagalumes(378, 412, 22, 2.8, 7.5, 362)
}
