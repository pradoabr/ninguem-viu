import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "../kant/totens"
import { faixa, limita } from "../../../util/conta"

export function* montaGentilezasSartre(
  cenario: Base & Terreno & Materiais & Totens & Plantio & Ferramentas & Esculturas & Gentilezas,
) {
  const { passeio, site, calmo, poe, emPe0, V3, noChao, guardaGeo, fixa, vivos, papelC, papelCL, pombos, gatinho, guarda1 } =
    cenario
  const { som } = site
  pombos(
    [
      [156.4, 2.9],
      [157.6, 3.7],
      [158, 2.5],
      [173.5, -3],
      [174.6, -3.9],
    ],
    3.9,
  )
  gatinho(guarda1(noChao(83, -4.3, 0.02)), giro(83) - 0.7, 83, "#4b465a", "#24212e", 0.85)
  yield

  {
    const q = guardaGeo(new THREE.BufferGeometry())
    const a = [0.5, 0, 0]
    const b = [-0.4, 0.05, -0.32]
    const c = [-0.4, 0, 0]
    const e = [-0.4, 0.05, 0.32]
    const f = [-0.34, -0.17, 0]
    q.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, e, a, c, f].flat(), 3))
    q.computeVertexNormals()
    const o = poe(q, papelC, papelCL, 5)
    o.rotation.order = "YZX"
    o.visible = false
    passeio.palco.add(o)
    o.scale.setScalar(emPe0 ? 0.75 : 0.85)
    const j = new V3(0.34, 6.78, 0).applyMatrix4(fixa(143, 0, -0.05))
    const c1 = new THREE.CatmullRomCurve3(
      [
        noChao(137.6, 3.1, 1.6),
        noChao(136.8, 1.6, 3.4),
        noChao(138.6, 0.6, 5.6),
        j.clone().add(new V3(0, -0.1, 1.2)),
        j,
        j.clone().add(new V3(0, 0, -1.4)),
        noChao(152, 1.6, 6.2),
        noChao(163, -1.2, 5),
        noChao(176, 1.4, 5.6),
        noChao(192, 6, 9),
      ],
      false,
      "centripetal",
    )
    const tg = new V3()
    let u = 0
    vivos.push((t, dt) => {
      if (passeio.metro < 112) {
        u = 0
      }
      if (passeio.metroGuia > 130 && u < 1 && dt && !calmo.matches) {
        if (!u) {
          som.current?.pagina(0.9, 0.2)
        }
        u = Math.min(1, u + dt / 11)
      }
      o.visible = u > 0 && u < 1
      if (!o.visible) {
        return
      }
      c1.getPointAt(u, o.position)
      c1.getTangentAt(u, tg)
      o.rotation.y = Math.atan2(-tg.z, tg.x)
      o.rotation.z = Math.asin(limita(tg.y, -1, 1)) * 0.8
      o.rotation.x = 0.16 * Math.sin(t * 1.9) * faixa(u, 0.45, 0.6)
    })
  }
}
