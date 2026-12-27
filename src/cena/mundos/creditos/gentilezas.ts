import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"

export function montaGentilezasCreditos(cenario: Base & Terreno & Plantio & Ferramentas & Esculturas & Bichos & Gentilezas) {
  const {
    passeio,
    calmo,
    V3,
    CAIS,
    AGUA,
    escuro,
    vivos,
    loft,
    bola,
    ouro,
    roda2,
    cor1,
    grupoSolto,
    junto,
    esf,
    cadente,
    vagalumes,
  } = cenario

  {
    const gr = cor1("#c9a27a", "#6a4636")
    const cab1 = cor1("#8a5f4a", "#402820")
    const am = cor1("#f6d27a", "#b5832f")
    const pato = (e: number, a: THREE.ShaderMaterial, b: THREE.ShaderMaterial) => {
      const o = grupoSolto()
      junto(
        o,
        loft(
          [
            [-0.42, 0.2, 0.01],
            [-0.32, 0.16, 0.07, 0.09],
            [-0.1, 0.1, 0.13, 0.17],
            [0.12, 0.1, 0.12, 0.16],
            [0.28, 0.15, 0.06, 0.08],
            [0.33, 0.18, 0.02],
          ],
          14,
        ),
        a,
      )
      junto(
        o,
        loft(
          [
            [0.2, 0.12, 0.06],
            [0.25, 0.26, 0.05],
            [0.26, 0.36, 0.045],
          ],
          9,
        ),
        b,
      )
      junto(o, esf(0.082, 1.1, 1, 1), b, 0.28, 0.42, 0)
      junto(
        o,
        bola(12, 8, (w) => w.multiply(new V3(0.075, 0.018, 0.04))),
        ouro,
        0.39,
        0.405,
        0,
      )
      for (const s of [-1, 1]) {
        junto(o, esf(0.012), escuro, 0.33, 0.445, s * 0.06)
      }
      o.scale.setScalar(e)
      return o
    }
    const fila = [pato(1.75, gr, cab1), ...Array.from({ length: 4 }, () => pato(0.85, am, am))]
    const rodas1 = fila.map((_, i) => {
      const r1 = roda2("#f3eefa")
      r1.o.scale.setScalar(i ? 0.6 : 1.1)
      return r1
    })
    const onde1 = (a: number, w: THREE.Vector3) =>
      lugar(CAIS.fim + 6.2 + 1.9 * Math.sin(a * 2) * 0.6, -0.5 + 6.6 * Math.cos(a), AGUA - 0.02, w)
    const n1 = new V3()
    vivos.push((t, dt) => {
      const ve = passeio.metro > 392 && passeio.metro < 432
      fila.forEach((o, i) => {
        o.visible = ve
        if (!ve) {
          return void (rodas1[i].o.visible = false)
        }
        const a = 2.5 + (calmo.matches ? 0 : t * 0.052) - (i ? 0.15 + i * 0.125 : 0)
        onde1(a, o.position)
        onde1(a + 0.02, n1)
        o.rotation.y = Math.atan2(-(n1.z - o.position.z), n1.x - o.position.x) + 0.05 * Math.sin(t * 2.3 + i)
        o.position.y += 0.02 * Math.sin(t * 2 + i * 1.3)
        rodas1[i].o.position.copy(o.position).setY(AGUA + 0.04)
        if (dt) {
          rodas1[i].k((t * 0.42 + i * 0.29) % 1)
        }
      })
    })
  }

  cadente(410, 427)
  vagalumes(388, 412, 12, 3.4, 8, 376)
}
