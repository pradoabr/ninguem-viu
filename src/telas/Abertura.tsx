import type { RefObject } from "react"
import { CONTO } from "../pensadores/conto"
import { sistemaPedeCalma } from "../util/movimento"
import { semViuva } from "../util/texto"
import { Marca } from "./Marca"

export type Fase = "capa" | "conto" | "fim"

type Props = {
  fase: Fase
  capaRef: RefObject<HTMLDivElement | null>
  contoRef: RefObject<(HTMLParagraphElement | null)[]>
  comeca: () => void
  pula: () => void
  quieto: boolean
  trocaCalmo: () => void
}

export const Abertura = ({ fase, capaRef, contoRef, comeca, pula, quieto, trocaCalmo }: Props) => (
  <div className="nv-prologo" data-fase={fase}>
    <div ref={capaRef} className="nv-capa" inert={fase !== "capa"}>
      <div className="nv-titulo" aria-hidden="true">
        <Marca />
      </div>
      <p className="nv-capa-conto">{semViuva(CONTO.map((f) => f.t).join(" "))}</p>
      <div>
        {quieto && (
          <p className="nv-aviso-calmo">
            {semViuva("Seu aparelho está com as animações desligadas. Sem elas, a menina não anda e quase tudo fica parado.")}
          </p>
        )}
        <button className="nv-comeca" onClick={quieto ? trocaCalmo : comeca}>
          {quieto ? "Ativar animações" : "Começar"}
        </button>
        {sistemaPedeCalma() && (
          <button className="nv-menos" onClick={quieto ? comeca : trocaCalmo}>
            {quieto ? "Começar sem animações" : "Desativar animações"}
          </button>
        )}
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
