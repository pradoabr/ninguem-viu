import { useEffect, useRef } from "react"
import type * as React from "react"
import { ORDEM } from "../pensadores/garfos"
import { PORTAIS } from "../pensadores/portais"
import { NO_Y, pintaBalao, pintaMorro } from "../pintura/balao"
import { PINTOR } from "../pintura/emblemas"
import { Pintado } from "./Pintado"
import { limita, mix, suave } from "../util/conta"
import { semViuva } from "../util/texto"

const CRONO = ["confucio", "platao", "maquiavel", "montaigne", "kant", "schopenhauer", "nietzsche", "sartre"]

const TESES: Record<string, string> = {
  confucio: "Não faça aos outros o que não quer para você.",
  platao: "Nem tudo o que aparece é verdade.",
  maquiavel: "Veja o mundo como ele é antes de agir.",
  montaigne: "Duvide, inclusive de você.",
  kant: "Faça só o que todos poderiam fazer.",
  schopenhauer: "A compaixão é a base da moral.",
  nietzsche: "Pergunte de onde vieram os seus valores.",
  sartre: "Você é o que escolhe fazer.",
}

export type Mao = { x: number; y: number; vale: boolean; fios: number[][] }

export function Baloes({
  mundo,
  foi,
  vai,
  mao,
  titulo,
  children,
}: {
  mundo: string
  foi: string[]
  vai: (id: string) => void
  mao: React.MutableRefObject<Mao>
  titulo: React.ReactNode
  children: React.ReactNode
}) {
  const caixa = useRef<HTMLDivElement>(null)
  const cred = mundo === "creditos"
  const i0 = Math.max(
    0,
    ORDEM.findIndex((o) => o.id === mundo),
  )
  const ordem = cred ? CRONO : [...ORDEM.slice(i0), ...ORDEM.slice(0, i0)].map((o) => o.id)

  useEffect(() => {
    const el = caixa.current!
    const nv = el.closest(".nv")!
    const li = el.closest("li")!
    const calmo = matchMedia("(prefers-reduced-motion: reduce)")
    const baloes = [...el.querySelectorAll<HTMLElement>(".nv-balao")]
    const corpos = baloes.map((b) => b.querySelector<HTMLElement>("i")!)
    const ela = el.querySelector<HTMLElement>(".nv-ela")!
    const morro = el.querySelector<HTMLCanvasElement>(".nv-morro")!
    let lugar: { x: number; y: number; l: number; a: number }[] = []
    let T = 0
    let longe = 0
    let antes = 0
    let id = 0
    let L = 0
    let tam = ""
    const puxa = baloes.map(() => 0)
    const mede = () => {
      const c = el.getBoundingClientRect()
      L = c.width
      if (!L || nv.classList.contains("nv-simples")) {
        return
      }
      corpos.forEach((n) => (n.style.transform = "none"))
      lugar = corpos.map((n) => {
        const b = n.getBoundingClientRect()
        return { x: b.left - c.left + b.width / 2, y: b.top - c.top + b.height * NO_Y, l: b.width, a: b.height }
      })
      const t = morro.clientWidth + "x" + morro.clientHeight
      if (t !== tam) {
        tam = t
        pintaMorro(morro, PORTAIS.find((p) => p.id === mundo)?.cor[1] ?? "#3a3a72", mundo === "sartre")
      }
    }
    const passo = (agora: number) => {
      id = requestAnimationFrame(passo)
      const dt = Math.min(0.05, (agora - antes) / 1000)
      antes = agora
      const v = +getComputedStyle(li).getPropertyValue("--v")
      if (v < 0.02 || !nv.classList.contains("nv-lendo")) {
        longe += dt
        if (T && longe > 0.7) {
          T = 0
          baloes.forEach((b) => b.classList.remove("nv-solto"))
        }
        return
      }
      longe = 0
      if (!lugar.length) {
        mede()
      }
      if (!lugar.length) {
        return
      }
      T = calmo.matches ? 9 : T + (v > 0.35 ? dt : 0)
      const t = calmo.matches ? 0 : agora / 1000
      const c = el.getBoundingClientRect()
      const e = ela.getBoundingClientRect()
      const mx = mao.current.vale ? mao.current.x - c.left : e.left - c.left + e.width / 2
      const my = mao.current.vale ? mao.current.y - c.top : e.top - c.top
      lugar.forEach((p, i) => {
        const k = suave((T - 0.35 - i * 0.13) / 1.7)
        const sobre = baloes[i].matches(":hover,:focus-visible") ? 1 : 0
        puxa[i] += (sobre - puxa[i]) * (1 - Math.exp(-dt * 5))
        const sx = p.l * (0.05 * Math.sin(t * 0.47 + i * 1.9) + 0.03 * Math.sin(t * 0.9 + i))
        const sy = p.a * 0.025 * Math.sin(t * 0.61 + i * 2.7) - puxa[i] * p.a * 0.07
        const x = mix(mx, p.x + sx, k)
        const y = mix(my, p.y + sy, k)
        const esc = mix(0.16, 1, k) * (1 + 0.05 * puxa[i])
        const gira = limita(((x - mx) / Math.max(120, L)) * 26, -9, 9) * k + 2.4 * Math.sin(t * 0.53 + i * 1.3)
        corpos[i].style.transform =
          `translate(${(x - p.x).toFixed(1)}px,${(y - p.y).toFixed(1)}px) rotate(${gira.toFixed(2)}deg) scale(${esc.toFixed(3)})`
        corpos[i].style.opacity = String(limita((T - 0.3 - i * 0.13) * 4))

        const folga = (0.1 - 0.07 * puxa[i]) * Math.abs(y - my) + 5
        const meio = 0.5 + 0.06 * Math.sin(t * 0.5 + i)
        const qx = mix(mx, x, meio) * 0.55 + 0.45 * mix(mx, x, 0.82 - 0.1 * (i % 3))
        const qy = mix(my, y, 0.42) + folga
        mao.current.fios[i] = [qx + c.left, qy + c.top, x + c.left, y + c.top, limita((T - 0.3) * 2) * (0.55 + 0.4 * puxa[i])]
        baloes[i].classList.toggle("nv-solto", k > 0.62)
      })
    }
    const ob = new ResizeObserver(mede)
    ob.observe(el)
    id = requestAnimationFrame(passo)
    document.fonts?.ready.then(mede)
    return () => {
      cancelAnimationFrame(id)
      ob.disconnect()
    }
  }, [mundo])

  return (
    <div ref={caixa} className="nv-quadro nv-ceu">
      <h3>{titulo}</h3>
      <i className="nv-ela" aria-hidden="true" />
      <canvas className="nv-morro" aria-hidden="true" />
      <div className="nv-oito">
        {ordem.map((id) => {
          const p = PINTOR(id)
          const eu = id === mundo
          const dentro = (
            <>
              <i>
                <Pintado pinta={(c) => pintaBalao(c, id)} />
              </i>
              <span>
                <b>{p.nome}</b>
                {semViuva(cred ? TESES[id] : ORDEM.find((o) => o.id === id)!.leva)}
              </span>
            </>
          )
          const cl = "nv-balao" + (cred || eu || foi.includes(id) ? " nv-aceso" : "")
          return eu ? (
            <div key={id} className={cl} aria-current="true">
              {dentro}
            </div>
          ) : (
            <button key={id} className={cl} onClick={() => vai(id)}>
              {dentro}
            </button>
          )
        })}
      </div>
      <div className="nv-rumo">{children}</div>
    </div>
  )
}
