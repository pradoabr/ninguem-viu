import type { RefObject } from "react"
import { CONTO } from "../pensadores/conto"
import { semViuva } from "../util/texto"
import { Marca } from "./Marca"

export type Fase = "capa" | "conto" | "fim"

type Props = {
  fase: Fase
  capaRef: RefObject<HTMLDivElement | null>
  contoRef: RefObject<(HTMLParagraphElement | null)[]>
  comeca: () => void
  pula: () => void
}

export const Abertura = ({ fase, capaRef, contoRef, comeca, pula }: Props) => (
  <div className="nv-prologo" data-fase={fase}>
    <div ref={capaRef} className="nv-capa" inert={fase !== "capa"}>
      <div className="nv-titulo" aria-hidden="true">
        <Marca />
      </div>
      <p className="nv-capa-conto">{semViuva(CONTO.map((f) => f.t).join(" "))}</p>
      <div>
        <button className="nv-comeca" onClick={comeca}>
          Começar
        </button>
      </div>
    </div>
    {CONTO.map((f, i) => (
      <p
        key={f.t}
        ref={(n) => {
          contoRef.current[i] = n
        }}
        className="nv-conto"
        aria-hidden="true"
      >
        {semViuva(f.t)}
      </p>
    ))}
    {fase === "conto" && (
      <button className="nv-pular" onClick={pula}>
        Pular abertura
      </button>
    )}
  </div>
)
