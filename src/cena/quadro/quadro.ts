import * as THREE from "three"
import { giro } from "../../caminho/trilho"
import type { Placas } from "../base/placas"
import type { Terreno } from "../base/terreno"
import type { Abertura } from "../comum/abertura"
import type { Acabamento } from "../comum/acabamento"
import type { Achados } from "../comum/achados"
import type { Base } from "../contexto"
import type { Ext } from "../motor"
import type { Ponte } from "../mundos/kant/ponte"
import type { PosicionaCamera } from "./camera"
import type { TransformaCaminho } from "./caminho"
import type { PintaLugar } from "./ceu"
import type { MoveMenina } from "./corpo"
import type { CuidaEntrada } from "./entrada"
import type { LevaMenina } from "./guia"
import type { PoeSol } from "./sol"
import type { PoeTextos } from "./textos"
import { limita } from "../../util/conta"

export function montaQuadro(
  cenario: Base &
    Terreno &
    Placas &
    Ponte &
    Achados &
    Abertura &
    Acabamento &
    PintaLugar &
    PosicionaCamera &
    PoeSol &
    TransformaCaminho &
    LevaMenina &
    MoveMenina &
    PoeTextos &
    CuidaEntrada,
) {
  const {
    passeio,
    ACHADOS,
    calmo,
    outro,
    viradas,
    dono,
    objetos,
    conta0,
    pintaTudo,
    pintaLugar,
    posicionaCamera,
    poeSol,
    transformaCaminho,
    levaMenina,
    moveMenina,
    poeTextos,
    cuidaEntrada,
  } = cenario

  const quadro = (t: number, dt: number, ext?: Ext) => {
    const { noite } = pintaLugar({ t })

    const { dc, sc, v3, ia } = posicionaCamera({ ext, dt, t })

    poeSol({ dc, sc, t, dt })

    transformaCaminho({ t, dt, noite })

    const { correAntes, latAgora, sg, rumoB2, pe, dg } = levaMenina({ sc, v3, ext, dt })

    moveMenina({ dt, t, correAntes, latAgora, ext, sg, rumoB2, sc, pe, dg })

    viradas.forEach((o) => (o.rotation.y = passeio.euler.y))
    ;(dono.material as THREE.ShaderMaterial).uniforms.uAlfa.value = 1 - passeio.abrindo
    objetos.forEach((o, j) => {
      if (ACHADOS[j].p !== undefined) {
        return
      }
      o.rotation.y =
        giro(ACHADOS[j].d) - Math.sign(ACHADOS[j].lado) * 0.4 + limita(ACHADOS[j].d - 6 - passeio.metro, 0, 40) * 0.11
      o.position.y = ACHADOS[j].y + Math.sin(t * 0.7 + j) * 0.05 * (calmo.matches ? 0 : 1)
    })

    if (!ext && !outro) {
      conta0(t, dt)
    }
    if (ext?.mov) {
      return
    }
    pintaTudo(ext?.olhar ?? 0)

    poeTextos({ ext, sc, dc, ia })

    cuidaEntrada({ ext, dt, ia })
  }

  return { quadro }
}

export type Quadro = ReturnType<typeof montaQuadro>
