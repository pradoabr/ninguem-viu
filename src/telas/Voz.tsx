import type { Citacao } from "../pensadores/tipos"
import { semViuva } from "../util/texto"

export const Voz = ({ v, so }: { v: Citacao; so?: boolean }) => (
  <figure>
    {so && (
      <svg className="nv-traco" viewBox="0 0 240 12" aria-hidden="true">
        <path d="M2 7.2C28 3.6 62 2.4 104 3.1C150 3.8 196 2.2 238 5.4C202 5.8 168 8.6 122 8.9C78 9.2 34 7.4 2 7.2Z" />
      </svg>
    )}
    <blockquote>“{semViuva(v.fala)}”</blockquote>
    <figcaption>
      <span>
        <b>{v.quem}</b>
        <cite>{semViuva(v.obra)}</cite>
      </span>
      {!so && v.nota && <p>{semViuva(v.nota)}</p>}
      <a href={v.link} target="_blank" rel="noreferrer">
        {semViuva(v.onde)}
      </a>
    </figcaption>
  </figure>
)
