import type { Citacao } from "../pensadores/tipos"
import { useLayoutEffect, useRef, useState } from "react"
import type * as React from "react"
import { PINTOR } from "../pintura/emblemas"
import { pintaGravura } from "../pintura/gravura"
import { folhaDoLivro } from "../pintura/livro"
import { Pintado } from "./Pintado"
import { limita, suave } from "../util/conta"
import { calmo } from "../util/movimento"
import { semViuva } from "../util/texto"

const TIRAS_DO_LIVRO = 9
const FolhaE = ({ v, n, id }: { v: Citacao; n: number; id: string }) => (
  <div className="nv-pag nv-pag-e">
    <Pintado key={id + n} className="nv-gravura" pinta={(c) => pintaGravura(c, id, n)} />
    <p>
      <b>{semViuva(v.quem)}</b>
      <span>{semViuva(v.obra)}</span>
    </p>
  </div>
)

const FolhaD = ({ v, n, id, de }: { v: Citacao; n: number; id: string; de: number }) => (
  <div className="nv-pag nv-pag-d">
    <Pintado key={id + n} className="nv-gravura" pinta={(c) => pintaGravura(c, id, n)} />
    <blockquote>“{semViuva(v.fala)}”</blockquote>
    {v.nota && <p>{semViuva(v.nota)}</p>}
    <p className="nv-de">
      <b>{semViuva(v.quem)}</b>, <span>{semViuva(v.obra)}</span>
    </p>
    <a href={v.link} target="_blank" rel="noreferrer">
      {semViuva(v.onde)}
    </a>
    <i>
      {n + 1} de {de}
    </i>
  </div>
)

export function LivroFrases({ vozes, id, som }: { vozes: Citacao[]; id: string; som: () => void }) {
  const [n, setN] = useState(0)
  const [vai, setVai] = useState<null | { de: number; para: number }>(null)
  const folha = useRef<HTMLDivElement>(null)
  const livro = useRef<HTMLDivElement>(null)
  const dedoL = useRef<null | [number, number]>(null)

  const vira = (lado: number) => {
    const para = n + lado
    if (vai || para < 0 || para >= vozes.length) {
      return
    }
    som()
    if (calmo.matches || livro.current?.closest(".nv-simples")) {
      return setN(para)
    }
    setVai({ de: n, para })
  }

  useLayoutEffect(() => {
    if (!vai || !folha.current) {
      return
    }
    const tiras = [...folha.current.querySelectorAll<HTMLElement>(".nv-tira")]
    const frente = vai.para > vai.de
    const t0 = performance.now()
    const sombra = livro.current!
    let q = 0
    const passo = (agora: number) => {
      const p0 = limita((agora - t0) / 1050)
      const p = frente ? p0 : 1 - p0
      let antes = 0

      tiras.forEach((x, i) => {
        const u = (i + 1) / TIRAS_DO_LIVRO
        const solta = 0.3 * (1 - u) + 0.1 * Math.sin(u * 3.1)
        const a = -180 * suave(limita((p - solta * (1 - p) * 0.9) / (1 - solta * (1 - p) * 0.9)))
        x.style.transform = `translateX(${i ? "calc(var(--tira) - .4px)" : "0px"}) rotateY(${(a - antes).toFixed(2)}deg)`
        const l = Math.cos((a * Math.PI) / 180)
        x.style.setProperty("--claro", (0.34 * (1 - Math.abs(l)) + (l < 0 ? 0.05 : 0)).toFixed(3))
        antes = a
      })
      sombra.style.setProperty("--deita", Math.sin(p * Math.PI).toFixed(3))
      sombra.style.setProperty("--vez", p.toFixed(3))
      if (p0 < 1) {
        q = requestAnimationFrame(passo)
      } else {
        setN(vai.para)
        setVai(null)
        sombra.style.setProperty("--deita", "0")
      }
    }
    passo(t0)
    return () => cancelAnimationFrame(q)
  }, [vai])

  const F = vozes.length
  const frente = vai && vai.para > vai.de
  const e = vai ? (frente ? vai.de : vai.para) : n
  const d = vai ? (frente ? vai.para : vai.de) : n
  const i0 = vai ? Math.min(vai.de, vai.para) : 0

  return (
    <>
      <div
        ref={livro}
        className="nv-aberto-livro"
        onTouchStart={(x) => (dedoL.current = x.touches.length === 1 ? [x.touches[0].clientX, x.touches[0].clientY] : null)}
        onTouchEnd={(x) => {
          const a = dedoL.current
          const q = x.changedTouches[0]
          dedoL.current = null
          if (!a) {
            return
          }
          const dx = q.clientX - a[0]
          if (Math.abs(dx) > 40 && Math.abs(dx) > 1.4 * Math.abs(q.clientY - a[1])) {
            vira(dx < 0 ? 1 : -1)
          }
        }}
        style={
          {
            "--papel-l": folhaDoLivro(),
            "--c1": PINTOR(id).cor[0],
            "--c2": PINTOR(id).cor[1],
            "--lidas": n,
            "--faltam": F - 1 - n,
          } as React.CSSProperties
        }
      >
        <i className="nv-capa-livro" aria-hidden="true" />
        <i className="nv-fita" aria-hidden="true" />
        <div className="nv-metade nv-metade-e" onClick={() => vira(-1)}>
          <FolhaE v={vozes[e]} n={e} id={id} />
        </div>
        <div className="nv-metade nv-metade-d" aria-live="polite" onClick={(x) => (x.target as Element).closest("a") || vira(1)}>
          <FolhaD v={vozes[d]} n={d} id={id} de={F} />
        </div>
        {vai && (
          <div ref={folha} className="nv-virando" aria-hidden="true" inert>
            {Array.from({ length: TIRAS_DO_LIVRO }).reduceRight<React.ReactNode>(
              (dentro, _, i) => (
                <div className="nv-tira" style={{ "--i": i } as React.CSSProperties}>
                  <div className="nv-face">
                    <FolhaD v={vozes[i0]} n={i0} id={id} de={F} />
                  </div>
                  <div className="nv-face nv-avesso">
                    <FolhaE v={vozes[i0 + 1]} n={i0 + 1} id={id} />
                  </div>
                  {dentro}
                </div>
              ),
              null,
            )}
          </div>
        )}
      </div>
      <div className="nv-passa">
        <button disabled={n === 0} onClick={() => vira(-1)}>
          Página anterior
        </button>
        <button disabled={n === F - 1} onClick={() => vira(1)}>
          Próxima página
        </button>
      </div>
    </>
  )
}
