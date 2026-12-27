import { lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { limita, suave } from "../../../util/conta"

export function montaLira(cenario: Base & Terreno & Plantio & Ferramentas & Bichos) {
  const { passeio, calmo, V3, vivos, borboleta, voador } = cenario
  const q = borboleta("#ffc46b", "#8a4326")
  const voa1 = voador(q, 15, 4.2)
  const al = new V3()
  let surge = 0

  vivos.push((t, dt) => {
    surge = limita(surge + (passeio.metro > 140 && passeio.metro < 206 ? dt : -dt) / 1.4)
    q.o.visible = surge > 0.01
    if (!q.o.visible) {
      return
    }
    const p = passeio.andante.position
    const para2 = passeio.parado > 1.5 || calmo.matches
    q.o.scale.setScalar(0.62 * suave(surge))
    if (para2) {
      al.set(p.x, p.y + 1.665, p.z)
    } else {
      lugar(passeio.metroGuia + 1.5 + 0.9 * Math.sin(t * 0.7), passeio.desvioGuia + 1.15 * Math.sin(t * 0.93), 0, al)
      al.y = p.y + 1.75 + 0.32 * Math.sin(t * 2.2) + 0.14 * Math.sin(t * 5.1)
    }
    voa1(al, para2, t, dt)
  })
}
