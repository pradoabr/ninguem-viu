import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react"
import { MUNDOS } from "../pensadores/mundos"
import type { Mundo } from "../pensadores/tipos"
import type { criaSom } from "../som/som"
import { EM_PARTES, semViuva } from "../util/texto"
import { rotulos } from "./TextoDoCaminho"

type Props = {
  mundo: Mundo
  aberto: number
  som: RefObject<ReturnType<typeof criaSom> | null>
  segue: () => void
}

export function Painel({ mundo, aberto, som, segue }: Props) {
  const { ACHADOS } = MUNDOS[mundo]
  const ROT = rotulos(mundo)
  const a = ACHADOS[aberto]
  const ultimoAberto = useRef<(typeof ACHADOS)[number] | undefined>(undefined)
  if (a) {
    ultimoAberto.current = a
  }
  const [dePe, setDePe] = useState(() => matchMedia(EM_PARTES).matches)
  const [parte, setParte] = useState(0)
  const dedoT = useRef<number[] | null>(null)

  useEffect(() => {
    const m = matchMedia(EM_PARTES)
    const f = () => setDePe(m.matches)
    f()
    m.addEventListener("change", f)
    return () => m.removeEventListener("change", f)
  }, [])

  useLayoutEffect(() => {
    if (aberto >= 0) {
      setParte(0)
    }
  }, [aberto])
  const u = a ?? ultimoAberto.current
  const painelRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const n = painelRef.current
    const dentro = n?.firstElementChild as HTMLElement | null
    if (!n || !dentro) {
      return
    }
    const ajusta = () => {
      const e = getComputedStyle(n)
      const folga = parseFloat(e.paddingTop) + parseFloat(e.paddingBottom)
      const letra = parseFloat(getComputedStyle(dentro.querySelector("p") ?? dentro).fontSize)
      for (let k = 1; ; k -= 0.03) {
        dentro.style.setProperty("--cabe", k.toFixed(2))
        const sobra = dentro.getBoundingClientRect().height + folga - n.clientHeight
        n.classList.toggle("nv-comprido", sobra > 1)
        if (sobra <= 1 || k < 0.8 || letra * (k - 0.03) < (innerHeight < 521 ? 13.9 : 15)) {
          break
        }
      }
    }
    ajusta()
    const olha = new ResizeObserver(ajusta)
    olha.observe(document.documentElement)
    return () => olha.disconnect()
  }, [u?.nome, !!a, dePe])

  const partes = u ? u.texto.length + 1 : 0
  const viraParte = (k: number) => {
    const n = parte + k
    if (n < 0) {
      return
    }
    if (n >= partes) {
      return void (som.current?.segue(), segue())
    }
    som.current?.vira()
    setParte(n)
  }

  return (
    <aside
      ref={painelRef}
      className={`nv-achado ${a ? "nv-aberto" : ""} ${u && u.lado > 0 ? "nv-esq" : "nv-dir"}`}
      aria-hidden={!a}
      onTouchStart={(x) => (dedoT.current = dePe && x.touches.length === 1 ? [x.touches[0].clientX, x.touches[0].clientY] : null)}
      onTouchEnd={(x) => {
        const o = dedoT.current
        const q = x.changedTouches[0]
        dedoT.current = null
        if (!o || !a) {
          return
        }
        const dx = q.clientX - o[0]
        if (Math.abs(dx) > 40 && Math.abs(dx) > 1.4 * Math.abs(q.clientY - o[1]) && !(dx < 0 && parte === partes - 1)) {
          viraParte(dx < 0 ? 1 : -1)
        }
      }}
    >
      {u && dePe && (
        <div key={u.nome} className="nv-passos">
          <div className="nv-partes" aria-live="polite">
            {[...u.texto, u.outro].map((x, i) => (
              <section key={x} className={i === parte ? "nv-agora" : i < parte ? "nv-ja" : ""} aria-hidden={i !== parte}>
                {i ? <h4>{ROT[i === u.texto.length ? 1 : 0].slice(0, -1)}</h4> : <h3 tabIndex={-1}>{u.titulo}</h3>}
                <p>{semViuva(i ? x[0].toUpperCase() + x.slice(1) : x)}</p>
                {i === u.texto.length && <cite>{semViuva(u.fonte)}</cite>}
              </section>
            ))}
          </div>
          <div className="nv-pe">
            <button className="nv-atras" disabled={!parte} onClick={() => viraParte(-1)}>
              Anterior
            </button>
            <span className="nv-onde" role="img" aria-label={`Parte ${parte + 1} de ${partes}`}>
              {Array.from({ length: partes }, (_, i) => (
                <i key={i} className={i === parte ? "nv-visto" : ""} />
              ))}
            </span>
            <button className="nv-adiante" onClick={() => viraParte(1)}>
              {parte === partes - 1 ? "Seguir caminho" : "Continuar"}
            </button>
          </div>
        </div>
      )}
      {u && !dePe && (
        <div key={u.nome}>
          <h3 tabIndex={-1}>{u.titulo}</h3>
          {u.texto.map((x, i) => (
            <p key={x}>
              {i > 0 && <b className="nv-rotulo">{ROT[0]} </b>}
              {semViuva(x)}
            </p>
          ))}
          <p className="nv-outro">
            <b>{ROT[1]}</b> {semViuva(u.outro)}
          </p>
          <cite>{semViuva(u.fonte)}</cite>
          <button
            onClick={() => {
              som.current?.segue()
              segue()
            }}
          >
            Seguir caminho
          </button>
        </div>
      )}
    </aside>
  )
}
