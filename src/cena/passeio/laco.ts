import * as THREE from "three"
import { CHAO, VOLTA_G } from "../../caminho/trilho"
import type { Rastro } from "../base/rastro"
import type { Terreno } from "../base/terreno"
import type { Aguada } from "../comum/aguada"
import type { Base } from "../contexto"
import type { Estado } from "../motor"
import type { Camera } from "./camera"
import type { Caminhada } from "./caminhada"
import type { Passagem } from "./passagem"
import type { Travessia } from "./travessia"
import type { Quadro } from "../quadro/quadro"
import { TODOS } from "../../pensadores/mundos"
import { PORTAIS } from "../../pensadores/portais"
import type { Mundo } from "../../pensadores/tipos"
import { NITIDEZ, aparelho } from "../../util/aparelho"
import { faixa, limita, mix, suave } from "../../util/conta"

export function montaLaco(cenario: Base & Terreno & Rastro & Aguada & Caminhada & Camera & Quadro & Passagem & Travessia) {
  const {
    mundo,
    passeio,
    site,
    base,
    porta,
    outro,
    raizEl,
    calmo,
    INI,
    pincela,
    lavaM,
    lava,
    alcance,
    deS,
    gP,
    balancoMouse,
    mouse,
    alvo,
    deslAlvo,
    pertinho,
    quadro,
    conduz,
    descanso,
    abrePortal,
    passaPortal,
    fechaTotens,
  } = cenario
  const { atravessa, travessia, chegando, setMundo, abertoRef, avanca, prologo, ergue, irPara } = site
  passeio.preto = new THREE.Color("#0a1420")
  passeio.v3cor = new THREE.Color()
  const doEndereco = (): Mundo => TODOS.find((m) => location.hash === "#" + m) ?? "kant"

  passeio.endereco = (m: Mundo) => {
    if (doEndereco() !== m) {
      history.scrollRestoration = "manual"
      history.pushState(null, "", m === "kant" ? location.pathname + location.search : "#" + m)
    }
  }

  const voltaNav = () => atravessa.current(doEndereco())
  const pouca = matchMedia("(pointer: coarse)").matches
  const semParalelo = !base.R.extensions.has("KHR_parallel_shader_compile")
  const PASSEIO = pouca ? 6 : 4.4
  const ARRANCA = pouca ? 4.8 : 3.4
  passeio.antes = performance.now()

  const laco = (agora: number) => {
    if (passeio.partiu) {
      return
    }

    if (pouca) {
      if (agora - passeio.antes < (aparelho.passo || 10)) {
        passeio.quadroId = requestAnimationFrame(laco)
        return
      }
      const q = agora - passeio.antes
      if (q < 150 && !base.obras.size && agora - passeio.chegueiEm > 2500) {
        aparelho.vistos++
        if (!aparelho.passo) {
          if (q > 21) {
            aparelho.tarde++
          }
          if (aparelho.vistos >= 60) {
            if (aparelho.tarde > 16) {
              aparelho.passo = 28
              aparelho.n = aparelho.soma = aparelho.antes = 0
            }
            aparelho.vistos = aparelho.tarde = aparelho.custo = 0
          }
        } else if (aparelho.vistos >= aparelho.espera) {
          if (aparelho.custo / aparelho.vistos < 8) {
            aparelho.passo = 0
            aparelho.espera = Math.min(9600, aparelho.espera * 2)
          }
          aparelho.vistos = aparelho.tarde = aparelho.custo = 0
        }
      }
    }
    if (passeio.alcAntes && Math.abs(alcance() - passeio.alcAntes) > 4) {
      passeio.mede()
    }
    if (innerWidth === passeio.largura) {
      passeio.yGuarda = scrollY
    }

    {
      const q = agora - passeio.antes
      if (!aparelho.certo && q < 3000 && !base.obras.size && agora - passeio.chegueiEm > 2500) {
        aparelho.soma += q
        if (++aparelho.n >= 50 || (aparelho.n >= 6 && aparelho.soma > 2500)) {
          const m = aparelho.soma / aparelho.n
          aparelho.n = aparelho.soma = 0
          if (aparelho.antes && m > aparelho.antes * 0.9) {
            aparelho.nivel--
            aparelho.certo = true
            passeio.mede()
          } else if (m > (aparelho.passo ? 39 : 27) && aparelho.nivel < NITIDEZ.length - 1) {
            aparelho.nivel++
            aparelho.antes = m
            aparelho.vistos = aparelho.tarde = 0
            passeio.mede()
          } else {
            aparelho.antes = 0
          }
        }
      }
    }
    const dt = Math.min(0.05, Math.max(0.001, (agora - passeio.antes) / 1000))
    passeio.antes = agora
    if (passeio.pediu) {
      const falta = agora - passeio.pediu
      if (falta > 6500) {
        passeio.pediu = 0
        base.vai = undefined
        passeio.aguada("creditos")
      } else if (
        falta > 180 &&
        passeio.foco < 0.04 &&
        passeio.sobeCeu < 0.03 &&
        passeio.pos >= porta &&
        passeio.pos < CHAO + 0.5 &&
        passeio.recua < 0.01 &&
        !passeio.recomeco &&
        (Math.abs(passeio.velocidade) < 0.9 || (falta > 2600 && !passeio.voo))
      ) {
        abrePortal()
      }
    }
    if (passeio.passa) {
      passaPortal(agora / 1000, dt)
      if (!outro) {
        fechaTotens(dt)
      }
      passeio.sonoriza()
      if (!passeio.partiu) {
        passeio.quadroId = requestAnimationFrame(laco)
      }
      return
    }
    if (passeio.recomeco) {
      const q = (agora - passeio.recomeco.t0) / 1000
      if (!passeio.recomeco.la) {
        lavaM.uniforms.uK.value = suave(q / 1.5)
        if (q > 1.6 && passeio.recomeco.para) {
          if (q > (travessia.current?.childElementCount ? 2.7 : 1.75)) {
            chegando.current = true
            passeio.endereco(passeio.recomeco.para)
            setMundo(passeio.recomeco.para)
            passeio.recomeco = null
            passeio.partiu = true
          }
        } else if (q > 1.6) {
          passeio.recomeco = { t0: agora, la: true }
          scrollTo({ top: raizEl.offsetTop, behavior: "instant" as ScrollBehavior })
          passeio.pos = passeio.metro = passeio.velocidade = passeio.sobeCeu = 0
          lavaM.uniforms.uPonto.value.set(0.5, 1.1)
        }
      } else {
        lavaM.uniforms.uK.value = 0.9 - 0.9 * suave(q / 1.9)
        raizEl.classList.toggle("nv-indo", q < 0.5)
        if (q > 1.9) {
          passeio.recomeco = null
        }
      }
      lava.visible = !!passeio.recomeco || passeio.partiu
    } else if (passeio.depois && passeio.foco < 0.26 && abertoRef.current < 0) {
      const l = passeio.depois
      passeio.depois = 0
      avanca.current(l)
    } else if (passeio.viagem) {
      const q = passeio.viagem.para - passeio.viagem.y
      const longe = Math.abs(q)
      const quer = Math.sign(q) * Math.min(PASSEIO, Math.sqrt(2 * 2.6 * longe))
      passeio.viagem.v += limita(quer - passeio.viagem.v, -5 * dt, ARRANCA * dt * (Math.sign(q) < 0 ? 1.5 : 1))
      if (Math.sign(q) < 0) {
        passeio.viagem.v = Math.max(passeio.viagem.v, quer)
      } else {
        passeio.viagem.v = Math.min(passeio.viagem.v, quer)
      }
      passeio.viagem.y += passeio.viagem.v * dt
      scrollTo({ top: raizEl.offsetTop + passeio.paraY(passeio.viagem.y), behavior: "instant" as ScrollBehavior })
      if (longe < 0.03) {
        passeio.viagem = null
      }
    } else if (passeio.voo) {
      const q = limita((agora - passeio.voo.t0) / 1000 / passeio.voo.seg)
      scrollTo({ top: mix(passeio.voo.de, passeio.voo.para, q * q * (3 - 2 * q)), behavior: "instant" as ScrollBehavior })
      if (q === 1) {
        passeio.voo = null
      }
    }

    {
      const la = passeio.nosLivros()
      const le = la && !calmo.matches && !raizEl.classList.contains("nv-simples")
      if (scrollY !== passeio.quietoY) {
        passeio.quietoY = scrollY
        passeio.quietoT = agora
      }
      if (le && !passeio.voo && !passeio.recomeco && !passeio.arrasto) {
        const ys = passeio.paginas()
        const fimP = ys[ys.length - 1]
        if (pouca && !passeio.voo && agora - passeio.quietoT > 170 && scrollY < fimP) {
          const y0 = raizEl.offsetTop + alcance()
          const perto =
            scrollY < ys[0]
              ? scrollY - y0 > innerHeight * 0.18
                ? ys[0]
                : y0
              : ys.reduce((a, b) => (Math.abs(b - scrollY) < Math.abs(a - scrollY) ? b : a))
          if (Math.abs(perto - scrollY) > 3) {
            passeio.vaiPagina(perto)
          }
        }
      }
    }
    pincela(agora)
    if (prologo.current && !outro && scrollY > raizEl.offsetTop + 1) {
      scrollTo({ top: raizEl.offsetTop, behavior: "instant" as ScrollBehavior })
    }
    let a = alvo()
    if (!passeio.volteia && !passeio.volteiaP) {
      passeio.posB = passeio.pos
    }
    const antesP = passeio.pos
    const antesB = passeio.posB
    const casaK = outro ? base.prontos.get("kant") : undefined
    const esc = outro ? 0 : base.escolha
    const alem = esc ? base.prontos.get(PORTAIS[esc].id as Mundo) : undefined
    if (porta > INI && !casaK) {
      a = Math.max(a, porta)
    }
    if (!outro && esc && passeio.pos < 0.6) {
      if (alem && !passeio.recomeco && (a > 0.12 || base.passagem)) {
        return troca(PORTAIS[esc].id as Mundo)
      }
      a = 0
    }
    if (calmo.matches) {
      passeio.posB = a
    } else {
      const w = 3.6
      const n = Math.max(1, Math.round(dt / 0.008))
      for (let i = 0; i < n; i++) {
        passeio.velocidade += ((a - passeio.posB) * w * w - 2 * w * passeio.velocidade) * (dt / n)
        passeio.posB += passeio.velocidade * (dt / n)
      }
    }
    passeio.pos = deS(passeio.posB)
    passeio.metro = Math.max(porta, Math.min(passeio.pos, CHAO))
    const teto = CHAO + (passeio.volteia ? VOLTA_G : 0) + gP()
    const anda = Math.abs(Math.min(passeio.posB, teto) - Math.min(antesB, teto))

    {
      const k = Math.max(
        passeio.ritmo *
          (1 - ((passeio.balsa as { leva: (dg: number) => number } | null)?.leva(passeio.metroGuia) ?? 0)) *
          (1 - passeio.quietaP),
        passeio.ritmoDesl * 0.9,
      )
      const ligeira = pouca && passeio.viagem ? 1 + 0.26 * faixa(Math.abs(passeio.velocidade), 4.4, 6) : 1
      passeio.passo += dt * (3 + 2.7 * k + 5.5 * passeio.corre) * faixa(k, 0.02, 0.25) * ligeira
    }
    passeio.ritmo += (limita((anda / dt) * 0.35) - passeio.ritmo) * (1 - Math.exp(-dt * 5))
    balancoMouse.lerp(mouse, 1 - Math.exp(-dt * 1.3))
    const tq = calmo.matches ? 1 : agora / 1000
    const antes0 = antesP >= porta
    if (porta > INI && passeio.pos < porta - 0.001 && casaK) {
      passeio.corre += (faixa(Math.abs(passeio.velocidade), 9, 20) - passeio.corre) * (1 - Math.exp(-dt * 3.2))
      if (Math.abs(passeio.velocidade) > 0.7) {
        passeio.sentido = passeio.velocidade < 0 ? -1 : 1
      }
      passeio.olhaPara += (passeio.sentido - passeio.olhaPara) * (1 - Math.exp(-dt * 5))
      passeio.parado = Math.abs(passeio.velocidade) < 0.15 ? passeio.parado + dt : 0
      casaK.conduz!(
        tq,
        dt,
        passeio.estado(),
        PORTAIS.findIndex((p) => p.id === mundo),
        passeio.este,
      )
      if (antes0) {
        history.replaceState(null, "", location.pathname + location.search)
      }
      if (passeio.pos < INI + 0.15 && a <= INI + 0.03 && !passeio.voo && !passeio.viagem) {
        return troca("kant")
      }
    } else {
      if (porta > INI && !antes0) {
        history[passeio.clicou ? "pushState" : "replaceState"](null, "", "#" + mundo)
        passeio.clicou = false
      }
      if (!outro && esc && alem && passeio.pos < 0.6) {
        conduz(tq, dt, { ...passeio.estado(), m: 0 }, esc, alem)
      } else {
        if (!outro) {
          deslAlvo.set(0, 0, 0)
          fechaTotens(dt)
          if (passeio.pos < 0.6) {
            if (esc || passeio.apontou) {
              descanso(esc, deslAlvo)
            } else {
              pertinho(deslAlvo)
            }
          }
        }
        quadro(tq, dt)
      }
    }
    passeio.sonoriza()

    const pressa = esc && !alem
    const calma =
      !passeio.voo && !passeio.viagem && !passeio.recomeco && Math.abs(passeio.velocidade) < 0.2 && abertoRef.current < 0
    const naCapa = !!prologo.current?.capa
    const corrida = naCapa && !semParalelo
    const quieta = calma && (naCapa || !prologo.current) && agora - passeio.mexeuEm > 700 && agora - passeio.chegueiEm > 900
    if (pressa || corrida || (quieta && ++vez % 3 === 0)) {
      passeio.constroi(pressa ? (PORTAIS[esc].id as Mundo) : null, pressa ? (pouca ? 22 : 8) : corrida ? 12 : 5)
    }

    if (pouca) {
      raizEl.classList.toggle(
        "nv-chama",
        passeio.parado > 2 &&
          !calmo.matches &&
          abertoRef.current < 0 &&
          passeio.foco < 0.05 &&
          !passeio.voo &&
          !passeio.viagem &&
          !(passeio.noGarfo() && passeio.escolhido === null) &&
          !passeio.nosLivros(),
      )
    }
    aparelho.custo += performance.now() - agora
    passeio.quadroId = requestAnimationFrame(laco)
  }

  passeio.estado = (): Estado => ({
    m: Math.max(0, passeio.pos - INI),
    vel: passeio.velocidade,
    passo: passeio.passo,
    ritmo: passeio.ritmo,
    corre: passeio.corre,
    olhaPara: passeio.olhaPara,
    sentido: passeio.sentido,
    parado: passeio.parado,
    mx: balancoMouse.x,
    my: balancoMouse.y,
    tx: mouse.x,
    ty: mouse.y,
    lava: passeio.partiu
      ? 1
      : passeio.recomeco && !passeio.recomeco.la
        ? Math.max(0.002, suave((performance.now() - passeio.recomeco.t0) / 1500))
        : 0.9 - 0.9 * suave((performance.now() - passeio.aguadaEm) / 1900),
  })

  let vez = 0

  passeio.constroi = (qual: Mundo | null, ms: number) => {
    const m = qual ?? (["kant", ...(pouca ? [] : TODOS.slice(1))] as Mundo[]).find((x) => !base.prontos.has(x))
    if (!m || base.prontos.has(m)) {
      return
    }
    const o = base.obras.get(m) ?? ergue(m)
    const t0 = performance.now()
    base.obras.set(m, o)
    base.fundo = true
    base.espera = false
    do {
      const q = o.next()
      if (q.done) {
        base.prontos.set(m, q.value)
        base.obras.delete(m)
        return
      }
    } while (!base.espera && performance.now() - t0 < ms)
  }

  const troca = (m: Mundo) => {
    passeio.partiu = true
    base.passagem = { ...passeio.estado(), auto: base.passagem?.auto }
    setMundo(m)
  }

  const vaiPorta = (j: number, auto: "voa" | "anda") => {
    base.escolha = j
    base.passagem = { ...passeio.estado(), auto }
    if (passeio.pos > 0.5) {
      irPara.current(0, limita(passeio.pos / 7, 0.8, 2))
    }
  }

  return { voltaNav, laco, vaiPorta }
}

export type Laco = ReturnType<typeof montaLaco>
