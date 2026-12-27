import { useEffect, useRef, type MouseEvent, type PointerEvent, type RefObject } from "react"

type Props = {
  dica: RefObject<HTMLParagraphElement | null>
  avanca: RefObject<(lado: number, repete?: boolean) => void>
  toque: () => void
}

export function Guia({ dica, avanca, toque }: Props) {
  const segurando = useRef(0)
  const solta = () => {
    clearInterval(segurando.current)
    segurando.current = 0
  }

  const segura = (l: number) => ({
    onPointerDown: (e: PointerEvent) => {
      if (e.button) {
        return
      }
      solta()
      toque()
      avanca.current(l)
      segurando.current = window.setInterval(() => avanca.current(l, true), 180)
    },
    onPointerUp: solta,
    onPointerCancel: solta,
    onPointerLeave: solta,
    onContextMenu: (e: MouseEvent) => e.preventDefault(),
    onClick: (e: MouseEvent) => {
      if (!e.detail) {
        toque()
        avanca.current(l)
      }
    },
  })

  useEffect(() => solta, [])

  return (
    <div className="nv-guia">
      <p ref={dica} className="nv-dica" role="status">
        {matchMedia("(pointer: coarse)").matches ? "Segure a seta para andar" : "Role para baixo ou aperte a tecla"}
      </p>
      <div className="nv-controle" role="group" aria-label="Andar pelo caminho">
        <button {...segura(1)} aria-label="Andar para a frente">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M9 25C8 14 14 5 25 5C36 5 41 14 40 25C39 37 34 43 24 43C14 43 10 36 9 25" />
            <path d="M24 34V15.5M16 23.5L24 15L32 23.5" />
          </svg>
        </button>
        <button {...segura(-1)} aria-label="Andar para trás">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M8 24C8 13 13 5 24 5C35 5 40 12 40 23C40 35 35 43 24 43C13 43 8 36 8 24" />
            <path d="M24 14V32.5M16 24.5L24 33L32 24.5" />
          </svg>
        </button>
      </div>
      <button
        className="nv-desce"
        onClick={() => {
          toque()
          return avanca.current(1)
        }}
        aria-label="Descer até o próximo ponto do caminho"
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="3" y="3" width="42" height="40" rx="9" />
          <path d="M5 38.5Q24 46.5 43 38.5M24 13V31M16.5 24L24 31.5L31.5 24" />
        </svg>
      </button>
    </div>
  )
}
