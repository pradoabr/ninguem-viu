import { useEffect, useRef, useState, type CSSProperties } from "react"
import * as THREE from "three"
import type { Site } from "./cena/contexto"
import { ergue } from "./cena/ergue"
import type { Motor } from "./cena/motor"
import { CONTO, type Prologo } from "./pensadores/conto"
import { GARFOS } from "./pensadores/garfos"
import { MUNDOS, TODOS } from "./pensadores/mundos"
import { FILA, PORTAIS } from "./pensadores/portais"
import type { Mundo, Trilhas } from "./pensadores/tipos"
import { ETAPAS, GOLES, PINTADA } from "./pintura/espera"
import { criaSom } from "./som/som"
import { Abertura, type Fase } from "./telas/Abertura"
import type { Mao } from "./telas/Baloes"
import { BotaoSom } from "./telas/BotaoSom"
import { Espera } from "./telas/Espera"
import { Final } from "./telas/Final"
import { Guia } from "./telas/Guia"
import { Marca } from "./telas/Marca"
import { Painel } from "./telas/Painel"
import { TextoCorrido, TextoEscondido } from "./telas/TextoDoCaminho"
import { Vitrine } from "./telas/Vitrine"
import { calmo, defineCalmo, sistemaPedeCalma } from "./util/movimento"
import { semViuva } from "./util/texto"
import "./estilo.css"

const ADIANTA = 17000
const ADIANTA_SEM_PARALELO = 7000
const TERMINA = 5000
const avanco = (prontos: number, desde: number) =>
  (prontos + 0.92 * (1 - Math.exp((desde - performance.now()) / 1300))) / ETAPAS

export default function NinguemViu() {
  const raiz = useRef<HTMLDivElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)
  const frases = useRef<(HTMLElement | null)[]>([])
  const pontos = useRef<(HTMLButtonElement | null)[]>([])
  const portais = useRef<(HTMLButtonElement | null)[]>([])
  const abertura = useRef<HTMLElement>(null)
  const dica = useRef<HTMLParagraphElement>(null)
  const conta = useRef<HTMLSpanElement>(null)
  const avanca = useRef<(lado: number, repete?: boolean) => void>(() => {})
  const aKant = useRef(false)

  const recomeca = useRef<() => void>(() => {
    origem.current = null
    history.replaceState(null, "", location.pathname + location.search)
    setLado(-1)
    setMundo("kant")
    requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, 0)))
  })

  const ceuRef = useRef<HTMLOListElement>(null)
  const paginaRef = useRef<(i: number) => void>(() => {})
  const [pagina, setPagina] = useState(0)
  const [qualG, setQualG] = useState(0)
  const irPara = useRef<(d: number, seg: number) => void>(() => {})
  const abreAchado = useRef<(i: number) => void>(() => {})
  const som = useRef<ReturnType<typeof criaSom> | null>(null)
  const [mundo, setMundo] = useState<Mundo>(
    () => (typeof location !== "undefined" && TODOS.find((m) => location.hash === "#" + m)) || "kant",
  )
  const { FRASES, ACHADOS, RESUMO } = MUNDOS[mundo]
  const atravessa = useRef<(m: Mundo) => void>(() => {})
  const motor = useRef<Motor | null>(null)
  const [vista, setVista] = useState(-1)
  const vitrine = useRef<HTMLDivElement>(null)
  const passaVista = (l: number) => {
    const k = FILA.indexOf(vista)
    escolhe.current(FILA[k < 0 ? (l > 0 ? 0 : 7) : (k + l + 8) % 8])
  }
  const passaRef = useRef(passaVista)
  passaRef.current = passaVista
  const entraVista = (i: number) => {
    som.current?.portal()
    return raiz.current!.classList.contains("nv-simples") || calmo.matches
      ? i || simples
        ? vai(PORTAIS[i].id as Mundo)
        : irPara.current(66, 11)
      : escolhe.current(i, true)
  }
  const entraRef = useRef(entraVista)
  entraRef.current = entraVista
  const vistaRef = useRef(vista)
  vistaRef.current = vista
  const [simples, setSimples] = useState(false)
  const escolhe = useRef<(i: number, vai?: boolean) => void>(() => {})
  const chegando = useRef(false)
  const travessia = useRef<HTMLParagraphElement>(null)
  const [aberto, setAberto] = useState(-1)
  const [vistosDe, setVistosDe] = useState<Partial<Record<Mundo, number[]>>>({})
  const vistos = vistosDe[mundo] ?? []
  const [trilhas, setTrilhas] = useState<Trilhas>({})
  const [lado, setLado] = useState(-1)
  const garfoRef = useRef<HTMLDivElement>(null)
  const depoisRef = useRef<(HTMLParagraphElement | null)[]>([])
  const bifurca = useRef<(k: number) => void>(() => {})
  const segueLado = useRef<(k: number) => void>(() => {})
  const [comSom, setComSom] = useState(true)
  const comSomRef = useRef(true)
  const [fase, setFase] = useState<Fase>(() =>
    typeof location === "undefined" || location.hash || /direto/.test(location.search) ? "fim" : "capa",
  )
  const prologo = useRef<Prologo | null>(fase === "capa" ? { capa: true, S: 0, T: 0, salta: 0, pula: 0 } : null)
  const obraFeita = useRef(0)
  const capaRef = useRef<HTMLDivElement>(null)
  const contoRef = useRef<(HTMLParagraphElement | null)[]>([])
  const adianta = useRef<() => void>(() => {})

  const comeca = () => {
    const p = prologo.current
    if (!p?.capa || !raiz.current!.classList.contains("nv-pronto")) {
      return
    }
    if (calmo.matches) {
      return acabaPrologo()
    }
    p.capa = false
    setFase("conto")
  }

  const comecaRef = useRef(comeca)
  comecaRef.current = comeca
  const acabaPrologo = () => {
    prologo.current = null
    setFase("fim")
  }
  const maoRef = useRef<Mao>({ x: 0, y: 0, vale: false, fios: [] })
  const [foi, setFoi] = useState<string[]>([])
  const origem = useRef<null | { m: Mundo; y: number }>(null)

  const vai = (m: Mundo) => {
    if (!raiz.current!.classList.contains("nv-simples")) {
      aKant.current = m === "kant"
      return atravessa.current(m)
    }
    const y = mundo === "creditos" && origem.current?.m === m ? origem.current.y : 0
    origem.current = m === "creditos" ? { m: mundo, y: scrollY } : null
    history.replaceState(null, "", m === "kant" ? location.pathname + location.search : "#" + m)
    setLado(trilhas[m] ?? -1)
    setMundo(m)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const n = raiz.current?.querySelector<HTMLElement>(".nv-texto")
        scrollTo(0, y || (n ? n.getBoundingClientRect().top + scrollY - 24 : 0))
        if (!y) {
          n?.focus({ preventScroll: true })
        }
      }),
    )
  }

  const [quieto, setQuieto] = useState(calmo.matches)
  const trocaCalmo = () => {
    defineCalmo(!calmo.matches)
    setQuieto(calmo.matches)
  }
  useEffect(() => {
    raiz.current!.classList.toggle("nv-calmo", quieto)
  }, [quieto])

  const abertoRef = useRef(-1)
  abertoRef.current = aberto

  useEffect(() => {
    const el = raiz.current!
    try {
      const R = new THREE.WebGLRenderer({ canvas: tela.current!, antialias: true, powerPreference: "high-performance" })
      R.debug.checkShaderErrors = location.search.includes("depura")
      R.outputColorSpace = THREE.LinearSRGBColorSpace
      THREE.ColorManagement.enabled = false

      tela.current!.addEventListener("webglcontextlost", (e) => {
        if (!motor.current) {
          return
        }
        e.preventDefault()
        const soTexto = () => {
          const b = motor.current
          b?.prontos.get(b.ativo)?.para()
          acabaPrologo()
          setAberto(-1)
          setSimples(true)
          el.classList.add("nv-simples")
        }
        const volta = () => {
          if (document.hidden) {
            return
          }
          document.removeEventListener("visibilitychange", volta)
          try {
            const u = JSON.parse(sessionStorage.getItem("nv-caiu") || "{}")
            const n = Date.now() - (u.t || 0) < 90000 ? (u.n || 0) + 1 : 1
            sessionStorage.setItem("nv-caiu", JSON.stringify({ t: Date.now(), n, m: location.hash, y: Math.round(scrollY) }))
            if (n > 2) {
              return void soTexto()
            }
          } catch {
            return void soTexto()
          }
          location.reload()
        }
        document.addEventListener("visibilitychange", volta)
        volta()
      })
      motor.current = {
        R,
        rastro: [],
        prontos: new Map(),
        obras: new Map(),
        tamanhos: new WeakMap(),
        cores: {},
        ativo: mundo,
        passagem: null,
        escolha: 0,
        trilhas: {},
      }
    } catch {
      acabaPrologo()
      setSimples(true)
      el.classList.add("nv-simples")
    }
    return () => {
      const b = motor.current
      if (!b) {
        return
      }
      b.prontos.forEach((x) => x.morre())
      for (const x of [b.ruido, b.folhas, b.rt, b.folha, b.janela]) {
        x?.dispose()
      }
      b.R.dispose()
      motor.current = null
    }
  }, [])

  const site: Site = {
    raiz,
    tela,
    frases,
    pontos,
    portais,
    abertura,
    dica,
    conta,
    avanca,
    aKant,
    recomeca,
    ceuRef,
    paginaRef,
    setPagina,
    setQualG,
    irPara,
    abreAchado,
    som,
    setMundo,
    RESUMO,
    atravessa,
    motor,
    setVista,
    vitrine,
    passaRef,
    entraRef,
    vistaRef,
    escolhe,
    chegando,
    travessia,
    setAberto,
    setVistosDe,
    setTrilhas,
    setLado,
    garfoRef,
    depoisRef,
    bifurca,
    segueLado,
    setFase,
    prologo,
    capaRef,
    contoRef,
    adianta,
    comecaRef,
    acabaPrologo,
    maoRef,
    setFoi,
    origem,
    abertoRef,
    ergue: (m: Mundo) => ergue(m, site),
  }

  useEffect(() => {
    const b = motor.current
    if (!b) {
      return
    }
    let eu = b.prontos.get(mundo)
    let saiu = false
    let relogio = 0
    if (eu) {
      eu.ativa()
    } else {
      const o = b.obras.get(mundo) ?? ergue(mundo, site)
      b.obras.set(mundo, o)
      let goles = 0
      const inicio = performance.now()
      let desde = inicio
      const estreia = !b.prontos.size
      const primeira = estreia && !matchMedia("(pointer: coarse)").matches
      const abre = () => {
        obraFeita.current = 1
        const fim = performance.now() + TERMINA
        const ve = () => {
          if (saiu) {
            return
          }
          if (obraFeita.current >= PINTADA || performance.now() > fim) {
            return eu!.ativa()
          }
          relogio = window.setTimeout(ve, 60)
        }
        relogio = window.setTimeout(ve, 60)
      }
      const adiante = () => {
        const fila = TODOS.filter((m) => m !== mundo)
        const limite = b.R.extensions.has("KHR_parallel_shader_compile") ? ADIANTA : ADIANTA_SEM_PARALELO
        b.adianta = true
        const segue = () => {
          if (saiu) {
            b.adianta = false
            return
          }
          const m = fila.find((x) => !b.prontos.has(x))
          if (!m || performance.now() - inicio > limite) {
            b.adianta = false
            return abre()
          }
          const t1 = performance.now()
          const obra = b.obras.get(m) ?? ergue(m, site)
          b.obras.set(m, obra)
          b.fundo = true
          do {
            b.espera = false
            const q = obra.next()
            if (q.done) {
              b.obras.delete(m)
              b.prontos.set(m, q.value)
              desde = performance.now()
              break
            }
          } while (!b.espera && performance.now() - t1 < 30)
          obraFeita.current = Math.min(0.99, avanco(b.prontos.size, desde))
          relogio = window.setTimeout(segue, b.espera ? 8 : 0)
        }
        segue()
      }
      const gole = () => {
        if (saiu) {
          return
        }
        const t0 = performance.now()
        b.fundo = true
        do {
          b.espera = false
          const q = o.next()
          goles++
          obraFeita.current = primeira ? avanco(0, desde) : Math.min(0.99, goles / GOLES)
          if (q.done) {
            b.obras.delete(mundo)
            b.prontos.set(mundo, (eu = q.value))
            if (primeira) {
              desde = performance.now()
              adiante()
            } else if (estreia) {
              abre()
            } else {
              eu.ativa()
            }
            return
          }
        } while (!b.espera && (goles % 8 || performance.now() - t0 < 40))
        relogio = window.setTimeout(gole, b.espera ? 8 : 0)
      }
      gole()
    }
    return () => {
      saiu = true
      clearTimeout(relogio)
      eu?.para()
      if (!motor.current || !matchMedia("(pointer: coarse)").matches) {
        return
      }
      for (const [m, x] of b.prontos) {
        if (m !== "kant" && x !== eu && m !== motor.current.vai) {
          x.morre()
          b.prontos.delete(m)
        }
      }
    }
  }, [mundo])

  useEffect(
    () => () => {
      som.current?.fim()
      som.current = null
    },
    [],
  )
  const focado = useRef(-1)

  useEffect(() => {
    const texto = raiz.current?.querySelector<HTMLElement>(".nv-achado")
    const antes = focado.current
    focado.current = aberto
    if (aberto >= 0) {
      texto?.querySelector("h3")?.focus({ preventScroll: true })
    } else if (antes >= 0 && (texto?.contains(document.activeElement) || document.activeElement === document.body)) {
      const n = pontos.current[antes]
      const tenta = (k: number) => {
        if (focado.current >= 0 || !n || document.activeElement === n) {
          return
        }
        n.focus({ preventScroll: true })
        if (k) {
          setTimeout(() => tenta(k - 1), 200)
        }
      }
      tenta(8)
    }
  }, [aberto])

  useEffect(() => {
    const quais = ["pointerup", "touchend", "click", "keydown"]
    const acorda = () => {
      quais.forEach((n) => removeEventListener(n, acorda, true))
      if (comSomRef.current && !som.current) {
        som.current = criaSom()
        som.current.liga(true)
      }
    }
    quais.forEach((n) => addEventListener(n, acorda, true))
    return () => quais.forEach((n) => removeEventListener(n, acorda, true))
  }, [])

  const pulaAbertura = () => {
    if (prologo.current) {
      prologo.current.pula ||= 0.01
    }
  }

  const alternaSom = () => {
    comSomRef.current = !comSomRef.current
    if (comSomRef.current) {
      som.current ??= criaSom()
    }
    som.current?.liga(comSomRef.current)
    setComSom(comSomRef.current)
  }

  const garfoJ = GARFOS[mundo === "creditos" && !qualG ? "pensadores" : mundo]
  return (
    <div ref={raiz} className="nv" data-mundo={mundo}>
      <div className="nv-caminho">
        <button
          className="nv-pula"
          onClick={() => {
            acabaPrologo()
            scrollTo({ top: 1e9, behavior: "instant" as ScrollBehavior })
            scrollBy({
              top: innerHeight - raiz.current!.querySelector<HTMLElement>(".nv-livros")!.offsetHeight,
              behavior: "instant" as ScrollBehavior,
            })
            setTimeout(() => raiz.current?.querySelector<HTMLElement>(".nv-livros h2")?.focus({ preventScroll: true }), 1800)
          }}
        >
          Ir para o resumo
        </button>
        {!simples && <TextoEscondido mundo={mundo} />}
        <main className="nv-palco">
          <canvas ref={tela} aria-hidden="true" />
          <Espera feito={obraFeita} />
          {fase !== "fim" && <Abertura fase={fase} capaRef={capaRef} contoRef={contoRef} comeca={comeca} pula={pulaAbertura} quieto={quieto} trocaCalmo={trocaCalmo} />}
          <header ref={abertura} className="nv-abertura" style={fase === "capa" ? { opacity: 0 } : undefined}>
            <h1>
              <Marca />
            </h1>
            <p>{semViuva(CONTO.map((f) => f.t).join(" "))}</p>
            <p className="nv-sem-gabarito">
              {semViuva("Aqui não tem certo nem errado. São oito jeitos de pensar no que acontece depois.")}
            </p>
          </header>
          {PORTAIS.map((p, i) => (
            <button
              key={p.id}
              ref={(n) => {
                portais.current[i] = n
              }}
              className="nv-portal"
              style={{ "--cor": p.cor[0] } as CSSProperties}
              aria-label={`Entrar com ${p.nome}: ${p.chama}`}
              onFocus={() => escolhe.current(i)}
              onClick={() => {
                som.current?.portal()
                return raiz.current!.classList.contains("nv-simples") || calmo.matches
                  ? i || simples
                    ? vai(p.id as Mundo)
                    : irPara.current(66, 11)
                  : escolhe.current(i, true)
              }}
            >
              <span>{p.nome}</span>
              <small>{p.momento}</small>
            </button>
          ))}
          {mundo === "kant" && !simples && (
            <Vitrine caixa={vitrine} vista={vista} passa={passaVista} entra={entraVista} escolhe={(i) => escolhe.current(i)} />
          )}
          <p ref={travessia} className="nv-travessia" role="status" />
          <Guia dica={dica} avanca={avanca} toque={() => som.current?.toque()} />
          {simples && <TextoCorrido mundo={mundo} />}
          {!simples &&
            FRASES.map((f, i) => (
              <h2
                key={f.texto}
                ref={(n) => {
                  frases.current[i] = n
                }}
                className={f.mini ? "nv-frase nv-mini" : "nv-frase"}
              >
                {semViuva(f.texto)}
                {f.sub && <small>{semViuva(f.sub)}</small>}
                {f.carta && <em className="nv-linha">{semViuva(`“${f.carta}”`)}</em>}
              </h2>
            ))}
          <div ref={garfoRef} className="nv-garfo" role="group" aria-label={garfoJ.pergunta}>
            <h2>{semViuva(garfoJ.pergunta)}</h2>
            {garfoJ.nomes.map((n, k) => (
              <button
                key={n}
                aria-pressed={lado === k}
                className={lado === k ? "nv-escolhida" : ""}
                onPointerEnter={(e) => e.pointerType === "mouse" && bifurca.current(k)}
                onFocus={() => simples || bifurca.current(k)}
                onClick={() => (simples ? (setLado(k), setTrilhas({ ...trilhas, [mundo]: k })) : segueLado.current(k))}
              >
                <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    pathLength="1"
                    d="M34 78C8 50 48 14 140 10C236 6 296 32 288 64C280 98 196 114 118 110C62 107 20 92 22 64C24 42 62 26 104 20"
                  />
                </svg>
                <span>{semViuva(n)}</span>
              </button>
            ))}
            <p>
              {simples
                ? "Escolha um lado e continue"
                : matchMedia("(pointer: coarse)").matches
                  ? "Toque em um lado para seguir por\u00a0ele"
                  : "Clique em um lado para seguir por ele. As setas também\u00a0servem"}
            </p>
          </div>
          {[0, 1].map((k) => (
            <p
              key={k}
              ref={(n) => {
                depoisRef.current[k] = n
              }}
              className="nv-depois"
            >
              {lado >= 0 && semViuva(GARFOS[mundo][k ? "aberto" : "bom"][lado])}
            </p>
          ))}
          {!simples &&
            ACHADOS.map((x, i) => (
              <button
                key={x.nome}
                ref={(n) => {
                  pontos.current[i] = n
                }}
                className={x.p === undefined ? "nv-ponto" : "nv-ponto nv-rosto"}
                onContextMenu={(e) => e.preventDefault()}
                onClick={(e) => e.detail === 0 && abreAchado.current(i)}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="48" />
                  <circle cx="50" cy="50" r="48" pathLength="1" />
                </svg>
                <span>{x.p === undefined ? x.nome : `Mais sobre ${x.nome}`}</span>
                <small>{matchMedia("(pointer: coarse)").matches ? "Toque para\u00a0ver" : "Clique ou aperte\u00a0Enter"}</small>
              </button>
            ))}
          <Painel mundo={mundo} aberto={aberto} som={som} segue={() => avanca.current(1)} />
          <nav className="nv-menu" aria-label="Opções">
            {sistemaPedeCalma() && !simples && (
              <button className="nv-troca-calmo" onClick={trocaCalmo}>
                {quieto ? "Ativar animações" : "Desativar animações"}
              </button>
            )}
            <button
              className="nv-ao-inicio"
              onClick={() => {
                som.current?.portal()
                return recomeca.current()
              }}
            >
              Voltar ao início
            </button>
            {mundo !== "creditos" && (
              <button className="nv-abre-creditos" onClick={() => vai("creditos")}>
                Créditos
              </button>
            )}
            <BotaoSom ligado={comSom} alterna={alternaSom} />
          </nav>
          <span
            ref={conta}
            hidden={!ACHADOS.length || mundo === "creditos"}
            className="nv-conta"
            role="img"
            aria-label={`${vistos.length} de ${ACHADOS.length} objetos descobertos`}
          >
            {ACHADOS.map((x, i) => (
              <i key={x.nome} className={vistos.includes(i) ? "nv-visto" : ""} />
            ))}
          </span>
        </main>
        <div className="nv-trecho" />
        <Final
          mundo={mundo}
          foi={foi}
          pagina={pagina}
          vaiPagina={(i) => paginaRef.current(i)}
          paginas={ceuRef}
          mao={maoRef}
          som={som}
          comSom={comSom}
          alternaSom={alternaSom}
          vai={vai}
          recomeca={() => recomeca.current()}
        />
      </div>
    </div>
  )
}
