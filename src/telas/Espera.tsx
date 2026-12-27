import { useEffect, useRef } from "react"
import type * as React from "react"
import { pintorEspera } from "../pintura/espera"
import { limita } from "../util/conta"

export const Espera = ({ feito }: { feito: React.MutableRefObject<number> }) => {
  const tela2 = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = tela2.current!
    const nv = c.closest(".nv")!
    let id = 0
    let k = 0
    let fim = 0
    let antes = performance.now()
    let pinta: ReturnType<typeof pintorEspera> | null = null
    const muda = () => {
      pinta = null
    }
    const passo = (agora: number) => {
      const dt = Math.min(0.12, (agora - antes) / 1000)
      const pronto = nv.classList.contains("nv-pronto")
      antes = agora
      if (nv.classList.contains("nv-simples") || (pronto && (fim += dt) > 1.6)) {
        return void ((c.width = c.height = 0), (pinta = null))
      }
      const k0 = k
      const alvo = pronto ? 1 : Math.min(0.98, 0.1 + feito.current)
      k = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : k + limita(alvo - k, 0, dt * (pronto ? 1.4 : 0.8))
      if (!pinta || k !== k0 || k < 1) {
        ;(pinta ??= pintorEspera(c))(k)
      }
      id = requestAnimationFrame(passo)
    }
    id = requestAnimationFrame(passo)
    addEventListener("resize", muda)
    return () => {
      cancelAnimationFrame(id)
      removeEventListener("resize", muda)
    }
  }, [])

  return (
    <div className="nv-espera">
      <canvas ref={tela2} aria-hidden="true" />
      <p role="status">Preparando a aquarela</p>
    </div>
  )
}
