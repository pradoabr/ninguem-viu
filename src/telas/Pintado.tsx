import { useEffect, useRef } from "react"

export const Pintado = ({ pinta, className }: { pinta: (c: HTMLCanvasElement) => void; className?: string }) => {
  const r = useRef<HTMLCanvasElement>(null)
  const p = useRef(pinta)
  useEffect(() => {
    p.current(r.current!)
  }, [])
  return <canvas ref={r} className={className} aria-hidden="true" />
}
