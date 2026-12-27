import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, limita, mix } from "../../../util/conta"

export function* montaGentilezasMontaigne(cenario: Base & Terreno & Plantio & Ferramentas & Esculturas & Gentilezas) {
  const {
    passeio,
    site,
    relevo,
    V3,
    escuro,
    noChao,
    vivos,
    loft,
    grupoSolto,
    cor1,
    junto,
    esf,
    sombraNoPe,
    ladoDe,
    repara,
    sopraFlor,
    guarda1,
    perto2,
  } = cenario
  const { som } = site

  {
    const o = grupoSolto()
    const m = cor1("#a89a94", "#5a4c4c")
    const rosa = cor1("#e8b0a4", "#a5645e")
    const rabo1 = junto(
      o,
      loft(
        [
          [0, 0.05, 0.016],
          [-0.18, 0.03, 0.013],
          [-0.36, 0.06, 0.01],
          [-0.52, 0.03, 0.004],
        ],
        6,
      ),
      rosa,
      -0.18,
      0,
      0,
    )
    junto(
      o,
      loft(
        [
          [-0.2, 0.09, 0.02],
          [-0.14, 0.11, 0.1, 0.085],
          [0, 0.115, 0.115, 0.09],
          [0.12, 0.1, 0.08, 0.07],
          [0.22, 0.085, 0.045, 0.045],
          [0.29, 0.07, 0.012],
        ],
        12,
      ),
      m,
    )
    for (const s of [-1, 1]) {
      junto(o, esf(0.05, 0.35, 1, 1), rosa, 0.1, 0.19, s * 0.06)
      junto(o, esf(0.014), escuro, 0.2, 0.115, s * 0.036)
    }
    junto(o, esf(0.017), rosa, 0.295, 0.07, 0)
    sombraNoPe(o, 0.26)
    o.scale.setScalar(1.7)
    let u = 0
    let soou = false
    const r0 = [
      [73.3, -3.1],
      [75.4, -1.2],
      [79, 1],
      [81.6, 2.9],
    ]
    const onde1 = (x: number, w: THREE.Vector3) => {
      const k = limita(x) * 3
      const i = Math.min(2, Math.floor(k))
      const f = k - i
      return w.copy(noChao(mix(r0[i][0], r0[i + 1][0], f), mix(r0[i][1], r0[i + 1][1], f), 0.02))
    }
    const n1 = new V3()
    const n2 = new V3()
    vivos.push((t, dt) => {
      if (passeio.metro < 40) {
        u = 0
        soou = false
      }
      const vai = passeio.metroGuia > 62
      if (vai && dt) {
        u += dt / 5.4
      }
      o.visible = vai && u > 0 && u < 1
      if (!o.visible) {
        return
      }
      const x = 0.1 * faixa(u, 0, 0.1) + 0.4 * faixa(u, 0.22, 0.42) + 0.5 * faixa(u, 0.66, 0.96)
      const anda = +(faixa(u, 0.22, 0.24) * (1 - faixa(u, 0.4, 0.42)) + faixa(u, 0.66, 0.68) * (1 - faixa(u, 0.94, 0.96)) > 0.5)
      onde1(x, n1)
      onde1(x + 0.02, n2)
      o.position.copy(n1)
      o.position.y += anda * 0.04 * Math.abs(Math.sin(t * 26))
      o.rotation.y = Math.atan2(-(n2.z - n1.z), n2.x - n1.x) + (anda ? 0 : 0.5 * Math.sin(t * 2.2))
      o.rotation.z = anda ? 0 : 0.42 + 0.06 * Math.sin(t * 17)
      rabo1.rotation.y = 0.4 * Math.sin(t * (anda ? 14 : 3))
      if (anda && !soou) {
        soou = true
        som.current?.patinhas(ladoDe(n1))
      }
    })
    repara(o.position, () => o.visible)
  }

  yield
  for (const [dd, l, h] of [
    [186.5, 2.5, 0.8],
    [188, -2.6, 0.95],
    [189.4, 2.9, 0.62],
    [256, -2.5, 0.85],
    [258.5, 2.7, 0.75],
  ]) {
    sopraFlor(dd, l, h)
  }

  {
    const o = grupoSolto()
    const pele1 = cor1("#d8c39a", "#8a6f4c")
    const casca = cor1("#c98055", "#6e3a2c")
    const p = guarda1(noChao(371.5, -0.5), 0.6)
    junto(
      o,
      loft(
        [
          [-0.36, 0.03, 0.012, 0.03],
          [-0.2, 0.05, 0.05, 0.075],
          [0.1, 0.06, 0.055, 0.08],
          [0.26, 0.12, 0.05, 0.05],
          [0.34, 0.2, 0.045],
          [0.38, 0.23, 0.012],
        ],
        10,
      ),
      pele1,
    )
    const es: number[][] = []
    for (let k = 0; k <= 44; k++) {
      const a = k * 0.25
      const r1 = 0.185 * (1 - k / 56)
      es.push([Math.cos(a) * r1 * 0.9, Math.sin(a) * r1 * 0.9, 0.088 * (1 - k / 68)])
    }
    junto(
      o,
      loft(es, 12, (k) => k * 0.036),
      casca,
      -0.06,
      0.225,
      0,
    )
    junto(o, esf(0.14, 1, 1, 0.4), casca, -0.06, 0.225, 0)
    junto(o, esf(0.036, 1, 1, 0.6), pele1, -0.06, 0.225, 0.1)
    const ant = [-1, 1].map((s) => {
      const x = new THREE.Group()
      junto(
        x,
        loft(
          [
            [0, 0, 0.01],
            [0.05, 0.12, 0.007],
          ],
          6,
        ),
        pele1,
      )
      junto(x, esf(0.018), escuro, 0.05, 0.125, 0)
      x.position.set(0.34, 0.23, s * 0.03)
      x.rotation.x = s * 0.25
      o.add(x)
      return x
    })
    sombraNoPe(o, 0.34)
    o.scale.setScalar(1.5)
    o.rotation.y = giro(371.5) + Math.PI * 0.86
    const x0 = Math.cos(o.rotation.y)
    const z0 = -Math.sin(o.rotation.y)
    let foi = 0
    vivos.push((t, dt) => {
      o.visible = perto2(371.5, 30)
      if (!o.visible) {
        return void (foi = 0)
      }
      foi = Math.min(1.2, foi + dt * 0.035)
      const susto =
        1 -
        0.7 *
          (1 - faixa(Math.hypot(passeio.andante.position.x - o.position.x, passeio.andante.position.z - o.position.z), 1.6, 2.6))
      o.position.set(p.x + x0 * foi, 0, p.z + z0 * foi)
      o.position.y = relevo(o.position.x, o.position.z) + 0.02
      o.scale.x = 1.5 * (1 + 0.035 * Math.sin(t * 1.3))
      ant.forEach((q, i) => {
        q.scale.y = susto
        q.rotation.z = 0.16 * Math.sin(t * 0.8 + i * 2)
      })
    })
    repara(o.position, () => o.visible)
  }
}
