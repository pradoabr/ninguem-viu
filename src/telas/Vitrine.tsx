import type { CSSProperties, RefObject } from "react"
import { FILA, PORTAIS } from "../pensadores/portais"
import { semViuva } from "../util/texto"

type Props = {
  caixa: RefObject<HTMLDivElement | null>
  vista: number
  passa: (lado: number) => void
  entra: (i: number) => void
  escolhe: (i: number) => void
}

export const Vitrine = ({ caixa, vista, passa, entra, escolhe }: Props) => (
  <div ref={caixa} className="nv-vitrine">
    <div className="nv-vista" role="status" key={vista}>
      {vista >= 0 && (
        <>
          <h2>{PORTAIS[vista].nome}</h2>
          <p>{semViuva(PORTAIS[vista].chama)}</p>
        </>
      )}
    </div>
    <div className="nv-passa-vista">
      <button onClick={() => passa(-1)} aria-label="Lugar anterior">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M33 24H15M23 15L14.5 24L23 33" />
        </svg>
      </button>
      <button className="nv-entra" disabled={vista < 0} onClick={() => entra(vista)}>
        {vista < 0 ? "Escolha uma entrada" : "Entrar"}
      </button>
      <button onClick={() => passa(1)} aria-label="Próximo lugar">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M15 24H33M25 15L33.5 24L25 33" />
        </svg>
      </button>
    </div>
    <div className="nv-gotas">
      {FILA.map((i) => (
        <button
          key={i}
          aria-label={PORTAIS[i].nome}
          aria-current={i === vista}
          style={{ "--cor": PORTAIS[i].cor[0] } as CSSProperties}
          onClick={() => escolhe(i)}
        >
          <i />
        </button>
      ))}
    </div>
  </div>
)
