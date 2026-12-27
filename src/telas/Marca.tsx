import { useEffect, useRef } from "react"
import { pintaMarca } from "../pintura/marca"

export const Marca = () => {
  const tela2 = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const n = tela2.current!
    const pai = n.parentElement!
    let feito = 0
    let vivo = true
    const pinta = (denovo = false) => {
      const f = parseFloat(getComputedStyle(pai).fontSize)
      if (vivo && (denovo || Math.abs(f - feito) > 0.5)) {
        feito = f
        pintaMarca(n, f, Math.min(2, devicePixelRatio || 1))
      }
    }
    const muda = () => pinta()
    const letra = () => pinta(true)
    document.fonts.load("300 80px 'Josefin Sans'", "Ninguém vıu").then(letra, letra)
    document.fonts.addEventListener("loadingdone", letra)
    addEventListener("resize", muda)
    return () => {
      vivo = false
      document.fonts.removeEventListener("loadingdone", letra)
      removeEventListener("resize", muda)
    }
  }, [])

  return (
    <>
      <span className="nv-so-leitor">Ninguém viu</span>
      <canvas ref={tela2} aria-hidden="true" />
    </>
  )
}
