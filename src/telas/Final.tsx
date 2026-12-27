import type { RefObject } from "react"
import { ORDEM } from "../pensadores/garfos"
import { MUNDOS } from "../pensadores/mundos"
import { PORTAIS } from "../pensadores/portais"
import type { Mundo } from "../pensadores/tipos"
import type { criaSom } from "../som/som"
import { semViuva } from "../util/texto"
import { Baloes, type Mao } from "./Baloes"
import { BotaoSom } from "./BotaoSom"
import { LivroFrases } from "./LivroFrases"
import { Voz } from "./Voz"

type Props = {
  mundo: Mundo
  foi: string[]
  pagina: number
  vaiPagina: (i: number) => void
  paginas: RefObject<HTMLOListElement | null>
  mao: RefObject<Mao>
  som: RefObject<ReturnType<typeof criaSom> | null>
  comSom: boolean
  alternaSom: () => void
  vai: (m: Mundo) => void
  recomeca: () => void
}

export function Final({ mundo, foi, pagina, vaiPagina, paginas, mao, som, comSom, alternaSom, vai, recomeca }: Props) {
  const { RESUMO, VOZES, licao } = MUNDOS[mundo]
  const deCa = ORDEM.findIndex((o) => o.id === mundo)
  const roda = deCa < 0 ? [] : [...ORDEM.slice(deCa + 1), ...ORDEM.slice(0, deCa)]
  const seguinte = PORTAIS.find((p) => p.id === (roda.find((o) => !foi.includes(o.id)) ?? roda[0])?.id)

  return (
    <section className="nv-livros">
      <nav className="nv-pontos" aria-label="Partes do final">
        <button className="nv-vai" disabled={pagina < 1} aria-label="Tela anterior" onClick={() => vaiPagina(pagina - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 15L12 9L18 15" />
          </svg>
        </button>
        {Array.from({ length: VOZES.length ? 3 : 2 }, (_, i) => (
          <button key={i} aria-label={`Parte ${i + 1}`} aria-current={pagina === i} onClick={() => vaiPagina(i)}>
            <i />
          </button>
        ))}
        <button
          className="nv-vai"
          disabled={pagina >= (VOZES.length ? 2 : 1)}
          aria-label="Próxima tela"
          onClick={() => vaiPagina(pagina + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9L12 15L18 9" />
          </svg>
        </button>
        <BotaoSom ligado={comSom} alterna={alternaSom} />
      </nav>
      <ol ref={paginas}>
        <li>
          <div className="nv-quadro nv-resumo">
            <h2 tabIndex={-1}>{licao}</h2>
            <div className="nv-ideias">
              {RESUMO.map((r) => (
                <div key={r.titulo} className="nv-ideia">
                  <i className="nv-lugar" aria-hidden="true" />
                  <h3>{semViuva(r.titulo)}</h3>
                  <p>{semViuva(r.texto)}</p>
                </div>
              ))}
            </div>
            {VOZES.filter((v) => v.em < 0).map((v) => (
              <Voz key={v.fala} v={v} so />
            ))}
          </div>
        </li>
        {VOZES.length > 0 && (
          <li className="nv-longa nv-frases">
            <div className="nv-quadro nv-livro">
              <h3>As frases nos livros</h3>
              <div className="nv-estante">
                <i className="nv-lugar" aria-hidden="true" />
                <LivroFrases key={mundo} vozes={VOZES} id={mundo} som={() => som.current?.pagina(1.5)} />
              </div>
              <small>{semViuva("Trechos traduzidos para este site.")}</small>
            </div>
          </li>
        )}
        <li className="nv-fecho">
          <Baloes
            key={mundo}
            mundo={mundo}
            foi={foi}
            vai={(id) => vai(id as Mundo)}
            mao={mao}
            titulo={
              mundo === "creditos" ? (
                <>Oito jeitos de&nbsp;pensar</>
              ) : (
                <>
                  Não tem gabarito. <span>Leve as&nbsp;perguntas.</span>
                </>
              )
            }
          >
            <p>
              {semViuva(
                mundo === "creditos"
                  ? "Platão, Kant, Nietzsche, Sartre e Maquiavel estão nas aulas do professor Clóvis. Os outros três vieram de pesquisas."
                  : "Para onde agora? Cada balão leva a outro pensador.",
              )}
            </p>
            <div>
              {mundo !== "creditos" && seguinte && (
                <button className="nv-segue" onClick={() => vai(seguinte.id as Mundo)}>
                  Seguir com {seguinte.nome}
                </button>
              )}
              <button
                onClick={() => {
                  som.current?.portal()
                  recomeca()
                }}
              >
                Voltar ao início
              </button>
              {mundo === "creditos" ? (
                <a
                  href="https://www.youtube.com/playlist?list=PL3hv-2d0ZaimrbxKBxySCFRZxwz1kdfMn"
                  target="_blank"
                  rel="noreferrer"
                >
                  Assistir às aulas no YouTube
                </a>
              ) : (
                <button className="nv-ve-creditos" onClick={() => vai("creditos")}>
                  Créditos
                </button>
              )}
            </div>
            {mundo === "creditos" && (
              <small>
                {semViuva(
                  "Projeto pessoal, só para estudar, sem fins comerciais e sem vínculo com o professor ou com o jogo. Os rostos partem de retratos em domínio público, da foto do busto de Platão por Marie-Lan Nguyen (CC\u00a0BY\u00a02.5) e da foto de Sartre do Government Press Office de Israel (CC\u00a0BY\u00a03.0). Letras Josefin Sans, Jost e IM Fell.",
                )}
              </small>
            )}
          </Baloes>
        </li>
      </ol>
    </section>
  )
}
