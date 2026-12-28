import type { Rastro } from "../base/rastro"
import type { Terreno } from "../base/terreno"
import type { Abertura } from "../comum/abertura"
import type { Base } from "../contexto"
import type { Bolha } from "../mundos/kant/bolha"
import type { Totens } from "../mundos/kant/totens"
import type { Caminhada } from "./caminhada"
import type { Laco } from "./laco"
import type { Medidas } from "./medidas"
import type { Teclas } from "./teclas"
import type { Viagens } from "./viagens"
import { PORTAIS } from "../../pensadores/portais"
import type { Mundo } from "../../pensadores/tipos"
import { limita } from "../../util/conta"

export function montaPonteiro(
  cenario: Base & Terreno & Rastro & Totens & Bolha & Abertura & Medidas & Caminhada & Laco & Viagens & Teclas,
) {
  const {
    passeio,
    site,
    cam,
    outro,
    calmo,
    raizEl,
    base,
    pinga,
    totens,
    HALO,
    pA,
    mira,
    bifurca2,
    mouse,
    vaiPorta,
    descobre,
    atravessar,
    seguirLado,
  } = cenario
  const { pontos, prologo, adianta, som, portais, setVista, irPara } = site

  const acerta = (e: PointerEvent) => {
    const alvoE = e.target as HTMLElement
    const b = alvoE.closest?.("button, a")
    const i = b ? pontos.current.indexOf(b as HTMLButtonElement) : -1
    if (i >= 0) {
      return i
    }
    if (b || alvoE.closest?.(".nv-aberto") || passeio.nosLivros()) {
      return -1
    }
    let melhor = -1
    let menor = 1
    mira.forEach((m, j) => {
      const k = Math.hypot(m.x - e.clientX, m.y - e.clientY) / m.raio
      if (m.vale && k < menor) {
        melhor = j
        menor = k
      }
    })
    return melhor
  }

  const predio = (x: number, y: number) => {
    let melhor = -1
    let menor = 0.8
    HALO.forEach(([alto, raio], j) => {
      const g = totens[j]?.g ?? (j ? null : passeio.kantG)
      if (!g) {
        return
      }
      const e = g.scale.x
      const q = passeio.naTela(pA.copy(g.position).setY(g.position.y + alto * e))
      const r = (raio * e * passeio.altura) / (2 * Math.tan((cam.fov * Math.PI) / 360) * q.prof)
      const k = Math.hypot(q.x - x, q.y - y) / r
      if (q.prof > 0 && k < menor) {
        melhor = j
        menor = k
      }
    })
    return melhor
  }

  let tocado = -1
  let tx = 0
  let ty = 0
  const desce = (e: PointerEvent) => {
    tocado = e.button ? -1 : acerta(e)
    tx = e.clientX
    ty = e.clientY
  }
  const larga = () => (tocado = -1)

  const sobe = (e: PointerEvent) => {
    const parou = Math.hypot(e.clientX - tx, e.clientY - ty) < 14
    if (tocado >= 0 && parou) {
      descobre(tocado)
    } else if (parou && prologo.current && !(e.target as HTMLElement).closest?.("button, a")) {
      adianta.current()
    } else if (parou && !e.button && passeio.noGarfo() && !(e.target as HTMLElement).closest?.("button, a")) {
      seguirLado(e.clientX > innerWidth / 2 ? 1 : 0)
    } else if (
      parou &&
      !e.button &&
      !outro &&
      passeio.pos < 0.5 &&
      !prologo.current &&
      !passeio.recomeco &&
      !(e.target as HTMLElement).closest?.("button, a")
    ) {
      const j = predio(e.clientX, e.clientY)
      if (j >= 0) {
        som.current?.portal()
        if (calmo.matches && j) {
          atravessar(PORTAIS[j].id as Mundo)
        } else {
          escolher(j, true)
        }
      }
    }
    tocado = -1
  }

  passeio.aponta = (x: number) => {
    const k = x / innerWidth
    if (passeio.noGarfo() && (k < 0.45 || k > 0.55)) {
      bifurca2(k > 0.5 ? 1 : 0)
    }
  }

  const mexe = (e: PointerEvent) => {
    passeio.mexeuEm = performance.now()
    if (e.pointerType === "mouse") {
      passeio.aponta((passeio.ultX = e.clientX))
    }
    if (e.pointerType === "mouse" && !outro && passeio.pos < 0.5) {
      const j = portais.current.indexOf((e.target as HTMLElement).closest?.(".nv-portal") as HTMLButtonElement)
      if (j >= 0) {
        escolher(j)
      }
    }
    if (e.pointerType === "mouse") {
      if (passeio.sobeCeu < 0.3) {
        pinga(e.clientX, e.clientY)
      }
      assopra(e.movementX || 0)
      raizEl.style.cursor = acerta(e) >= 0 ? "var(--mao)" : ""
    }
    if (e.pointerType === "mouse" && !calmo.matches) {
      mouse.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
    }
  }

  const escolher = (j: number, vai = false) => {
    if (outro || (passeio.pos > 0.5 && !vai) || base.passagem) {
      return
    }
    if (base.escolha !== j || !passeio.apontou) {
      base.escolha = j
      som.current?.toque()
    }
    passeio.apontou = true
    setVista(j)
    base.indo = vai
    if (vai) {
      if (j) {
        vaiPorta(j, "voa")
      } else {
        irPara.current(66, 11)
      }
    }
  }

  const assopra = (dx: number) => (passeio.sopro = limita(passeio.sopro + (dx / innerWidth) * 5, -1.5, 1.5))
  const toma = (e: Event) =>
    e.defaultPrevented
      ? undefined
      : ((base.indo = false),
        !outro && (base.passagem = null),
        (passeio.depois = 0),
        (passeio.voo = null),
        (passeio.viagem = null),
        (passeio.chegou = true))
  let dx0 = 0
  let dy0 = 0

  const dedo = (e: TouchEvent) => {
    const q = e.touches[0]
    if (Math.abs(q.clientX - dx0) > Math.abs(q.clientY - dy0)) {
      pinga(q.clientX, q.clientY)
      assopra(q.clientX - dx0)
    }
    dx0 = q.clientX
    dy0 = q.clientY
  }

  const encosta = (e: TouchEvent) => {
    dx0 = e.touches[0].clientX
    dy0 = e.touches[0].clientY
  }
  return { desce, larga, sobe, mexe, escolher, toma, dedo, encosta }
}

export type Ponteiro = ReturnType<typeof montaPonteiro>
