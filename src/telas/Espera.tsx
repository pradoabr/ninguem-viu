import { useEffect, useRef } from "react"
import type * as React from "react"
import { ETAPAS, FOLGA, PINTADA, pintaMesa, pintorEspera } from "../pintura/espera"
import { limita } from "../util/conta"
import { calmo } from "../util/movimento"

export const Espera = ({ feito }: { feito: React.MutableRefObject<number> }) => {
  const mesa = useRef<HTMLCanvasElement>(null)
  const tela2 = useRef<HTMLCanvasElement>(null)
  const aviso = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const c = tela2.current!
    const nv = c.closest(".nv")!
    let id = 0
    let k = 0
    let fim = 0
    let resta = 0
    let proxima = 0
    let antes = performance.now()
    let pinta: ReturnType<typeof pintorEspera> | null = null
    const poe = () => {
      const caixa = nv.querySelector(".nv-palco")!.getBoundingClientRect()
      const nome = nv.querySelector(".nv-capa .nv-titulo")?.getBoundingClientRect()
      const cima = nome?.height ? nome.bottom - caixa.top : 0
      const vao = aviso.current!.getBoundingClientRect().top - caixa.top - cima
      const l = Math.round(Math.min(210, caixa.width * 0.44, (vao * 0.74) / FOLGA.alto))
      const a = l * FOLGA.alto
      const largo = l * (1 + 2 * FOLGA.lado)
      if (Math.abs(c.clientWidth - largo) > 1) {
        pinta = null
      }
      c.style.width = `${largo}px`
      c.style.height = `${a * (1 + FOLGA.cima + FOLGA.baixo)}px`
      c.style.left = `${(caixa.width - largo) / 2}px`
      c.style.top = `${cima + (vao - a) / 2 - a * FOLGA.cima}px`
    }
    const muda = () => {
      pintaMesa(mesa.current!)
      poe()
    }
    const passo = (agora: number) => {
      const dt = Math.min(0.3, (agora - antes) / 1000)
      const pronto = nv.classList.contains("nv-pronto")
      antes = agora
      if (nv.classList.contains("nv-simples") || (pronto && (fim += dt) > 1.6)) {
        return void ((c.width = c.height = mesa.current!.width = mesa.current!.height = 0), (pinta = null))
      }
      const k0 = k
      const alvo = pronto ? 1 : Math.min(1, feito.current)
      const ritmo = alvo < 1 ? Math.max(0.17, (alvo - k) * 1.3) : Math.max(0.3, resta ? resta / 0.9 : 0)
      if (alvo === 1 && !resta) {
        resta = 1 - k
      }
      k = calmo.matches ? Math.floor(alvo * ETAPAS + 0.001) / ETAPAS : k + limita(alvo - k, 0, dt * ritmo)
      if (!pinta || (agora > proxima && (!calmo.matches || k !== k0))) {
        const t0 = performance.now()
        if ((pinta ??= pintorEspera(c))(k, agora, calmo.matches)) {
          feito.current = PINTADA
        }
        proxima = agora + Math.min(200, (performance.now() - t0) * 4)
      }
      id = requestAnimationFrame(passo)
    }
    muda()
    document.fonts?.ready.then(() => c.isConnected && c.width && poe())
    id = requestAnimationFrame(passo)
    addEventListener("resize", muda)
    return () => {
      cancelAnimationFrame(id)
      removeEventListener("resize", muda)
    }
  }, [])

  return (
    <div className="nv-espera">
      <canvas ref={mesa} aria-hidden="true" />
      <canvas ref={tela2} className="nv-paleta" aria-hidden="true" />
      <p ref={aviso} role="status">Preparando a aquarela</p>
    </div>
  )
}
