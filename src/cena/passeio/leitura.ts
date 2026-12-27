import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import type { Caminhada } from "./caminhada"
import { faixa, limita } from "../../util/conta"

export function montaLeitura(cenario: Base & Terreno & Caminhada) {
  const { mundo, passeio, site, raizEl, calmo, outro, alcance } = cenario
  const { ceuRef, setFoi, setPagina, som, paginaRef, prologo, passaRef, vistaRef, entraRef } = site
  const ideias = () => [...ceuRef.current!.children] as HTMLElement[]

  const lendo = () => {
    const meio = innerHeight / 2
    if (ceuRef.current!.getBoundingClientRect().top > innerHeight * 1.2) {
      return
    }
    setFoi((l) => (l.includes(mundo) ? l : [...l, mundo]))
    {
      const ys = passeio.paginas()
      let k = 0
      ys.forEach((y, i) => {
        if (Math.abs(y - scrollY) < Math.abs(ys[k] - scrollY)) {
          k = i
        }
      })
      setPagina(scrollY > ys[ys.length - 1] ? ys.length - 1 : k)
    }
    for (const n of ideias()) {
      const f = n.querySelector<HTMLElement>(":scope>.nv-quadro")
      if (f && !raizEl.classList.contains("nv-simples")) {
        const k = Math.abs(f.getBoundingClientRect().top) / innerHeight
        n.style.setProperty(
          "--v",
          (calmo.matches ? 1 : 1 - (n.classList.contains("nv-longa") ? faixa(k, 0.04, 0.15) : faixa(k, 0.06, 0.42))).toFixed(3),
        )
        continue
      }
      const b = n.getBoundingClientRect()
      const p = innerHeight * 0.16
      const longe = Math.max(0, b.top + p - meio, meio - b.bottom + p) / innerHeight
      n.style.setProperty("--v", (calmo.matches ? 1 : 1 - 0.94 * faixa(longe, 0.02, 0.3)).toFixed(3))
    }
  }

  passeio.paginas = () =>
    ideias()
      .map((n) => {
        const b = n.getBoundingClientRect()
        const x = (b.height - innerHeight) / 2
        return b.top + scrollY + (n.querySelector(":scope>.nv-quadro") ? x : Math.min(0, x))
      })
      .map(Math.round)

  passeio.vaiPagina = (y: number) => {
    if (calmo.matches) {
      return scrollTo(0, y)
    }
    if (Math.abs(y - scrollY) > 4) {
      som.current?.vira()
    }
    passeio.voo = { de: scrollY, para: y, t0: performance.now(), seg: Math.abs(y - scrollY) > innerHeight * 1.6 ? 1.15 : 0.85 }
  }

  const vira = (lado: number) => {
    const y0 = passeio.voo ? passeio.voo.para : scrollY
    const ys = passeio.paginas()
    const fundo = document.documentElement.scrollHeight - innerHeight

    passeio.vaiPagina(
      lado > 0
        ? (ys.find((x) => x > y0 + 8) ?? Math.min(fundo, y0 + innerHeight * 0.8))
        : ([...ys].reverse().find((x) => x < y0 - 8) ?? raizEl.offsetTop + alcance()),
    )
  }

  paginaRef.current = (i) => passeio.vaiPagina(passeio.paginas()[i])
  let giroR = 0
  let giroEm = 0
  let viroR = 0
  let dedoE: { x: number; y: number } | null = null
  const naEntrada = () =>
    !outro &&
    passeio.emPe &&
    passeio.pos < 0.6 &&
    !prologo.current &&
    !passeio.viagem &&
    !passeio.voo &&
    (!passeio.recomeco || passeio.recomeco.la) &&
    !raizEl.classList.contains("nv-simples")

  const pegaT = (e: TouchEvent) => {
    passeio.arrasto = null
    dedoE = e.touches.length === 1 && naEntrada() ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
    if (
      e.touches.length !== 1 ||
      calmo.matches ||
      raizEl.classList.contains("nv-simples") ||
      scrollY < raizEl.offsetTop + alcance() - 6
    ) {
      return
    }
    passeio.voo = null
    passeio.arrasto = { x: e.touches[0].clientX, y: e.touches[0].clientY, de: scrollY, dy: 0, pegou: false }
  }

  const arrastaT = (e: TouchEvent) => {
    if (passeio.passa || passeio.pediu) {
      return void (e.cancelable && e.preventDefault())
    }
    if (dedoE) {
      if (e.cancelable) {
        e.preventDefault()
      }
      const dx = e.touches[0].clientX - dedoE.x
      const dy = e.touches[0].clientY - dedoE.y
      if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy)) {
        dedoE = null
        passaRef.current(dx < 0 ? 1 : -1)
      } else if (dy < -60) {
        dedoE = null
        if (vistaRef.current < 0) {
          passaRef.current(1)
        } else {
          entraRef.current(vistaRef.current)
        }
      }
      return
    }
    if (!passeio.arrasto) {
      return
    }
    const q = e.touches[0]
    const dy = passeio.arrasto.y - q.clientY
    const ys = passeio.paginas()
    const fimP = ys[ys.length - 1]
    if (
      !passeio.arrasto.pegou &&
      (e.touches.length > 1 ||
        !e.cancelable ||
        Math.abs(q.clientX - passeio.arrasto.x) > Math.abs(dy) ||
        (dy < 0 && passeio.arrasto.de < ys[0] - 4) ||
        (passeio.arrasto.de > fimP - 4 && (dy > 0 || passeio.arrasto.de > fimP + 8)))
    ) {
      return void (passeio.arrasto = null)
    }
    e.preventDefault()
    passeio.arrasto.pegou = true
    passeio.arrasto.dy = dy
    scrollTo({ top: passeio.arrasto.de + limita(dy, -innerHeight, innerHeight), behavior: "instant" as ScrollBehavior })
  }

  const soltaT = () => {
    const a2 = passeio.arrasto
    passeio.arrasto = null
    if (!a2?.pegou) {
      return
    }
    const ys = passeio.paginas()
    const volta0 = raizEl.offsetTop + alcance()
    if (Math.abs(a2.dy) < 30) {
      return passeio.vaiPagina(
        a2.de < ys[0] - 4 ? volta0 : ys.reduce((a, b) => (Math.abs(b - a2.de) < Math.abs(a - a2.de) ? b : a)),
      )
    }
    passeio.vaiPagina(
      a2.dy > 0 ? (ys.find((x) => x > a2.de + 8) ?? ys[ys.length - 1]) : ([...ys].reverse().find((x) => x < a2.de - 8) ?? volta0),
    )
  }

  const toques = [
    ["touchstart", pegaT],
    ["touchmove", arrastaT],
    ["touchend", soltaT],
    ["touchcancel", soltaT],
  ] as [string, EventListener][]

  const folheia = (e: WheelEvent) => {
    if (passeio.passa || passeio.pediu) {
      return e.preventDefault()
    }
    if (!passeio.nosLivros() || e.ctrlKey || raizEl.classList.contains("nv-simples") || calmo.matches) {
      return
    }
    const agora2 = performance.now()
    const lado = Math.sign(e.deltaY)
    const ys = passeio.paginas()
    if (!lado || (lado < 0 && scrollY <= ys[0] + 4 && !passeio.voo)) {
      return
    }
    if (lado > 0 && scrollY >= ys[ys.length - 1] - 4 && !passeio.voo) {
      return
    }
    if (lado < 0 && scrollY > ys[ys.length - 1] + 8 && !passeio.voo) {
      return
    }
    e.preventDefault()

    const novo = agora2 - giroEm > 140 || Math.sign(giroR) !== lado || Math.abs(e.deltaY) > Math.abs(giroR) * 1.6
    giroR = e.deltaY
    giroEm = agora2
    if (!novo || agora2 - viroR < 520) {
      return
    }
    viroR = agora2
    vira(lado)
  }

  return { lendo, vira, toques, folheia }
}

export type Leitura = ReturnType<typeof montaLeitura>
