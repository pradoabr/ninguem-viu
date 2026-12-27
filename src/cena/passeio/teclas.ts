import { CHAO, FIM, VOLTA_G } from "../../caminho/trilho"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Palavras } from "../comum/palavras"
import type { Base } from "../contexto"
import type { Camera } from "./camera"
import type { Caminhada } from "./caminhada"
import type { Laco } from "./laco"
import type { Leitura } from "./leitura"
import type { Viagens } from "./viagens"
import type { Achado } from "../../pensadores/tipos"

export function montaTeclas(cenario: Base & Terreno & Plantio & Palavras & Caminhada & Camera & Laco & Viagens & Leitura) {
  const {
    mundo,
    passeio,
    site,
    INI,
    FRASES,
    ACHADOS,
    raizEl,
    calmo,
    outro,
    base,
    emCreditos,
    toque,
    aberta,
    gP,
    naBeira,
    esperas,
    TORII,
    fimS,
    alcance,
    deY,
    bifurca2,
    deS,
    recuoC,
    noMetro,
    ondeA,
    noCais,
    calmas,
    alvo,
    vaiPorta,
    descobre,
    vira,
  } = cenario
  const { abertoRef, setAberto, irPara, prologo, adianta, comecaRef, recomeca, som, avanca } = site
  passeio.paraEm = (a: Achado) =>
    Math.min(CHAO, a.d - (a.m === "gaveta" && (passeio.emPe || (toque && passeio.altura <= 520)) ? 12 : 7))

  const paradas = () => {
    return [
      INI,
      ...FRASES.filter((f) => f.d < CHAO && aberta(f)).map((f) =>
        Math.min(CHAO + (passeio.volteia ? VOLTA_G : 0) + gP(), naBeira(f) - 10),
      ),
      ...ACHADOS.filter((a) => a.p === undefined).map(passeio.paraEm),
      ...esperas(),
      ...(emCreditos ? [...(passeio.volteia ? [TORII + 1 + gP()] : []), noCais()] : [371.8, 381]),
      fimS(),
    ]
      .sort((a, b) => a - b)
      .filter((x, i, l) => !i || x - l[i - 1] > 1.7)
  }

  const paradasCalmas = () =>
    [INI, ...ACHADOS.filter((a) => a.p === undefined).map((a) => a.d - 5.5), ...calmas(), fimS()].sort((a, b) => a - b)
  passeio.nosLivros = () => -raizEl.getBoundingClientRect().top > alcance() + 4

  const avancar = (lado: number, repete = false) => {
    if (
      repete &&
      (abertoRef.current >= 0 ||
        passeio.nosLivros() ||
        (passeio.viagem && Math.abs(passeio.viagem.para - passeio.viagem.y) >= 4) ||
        (passeio.noGarfo() && passeio.escolhido === null))
    ) {
      return
    }
    if (abertoRef.current >= 0) {
      return calmo.matches
        ? (setAberto(-1), irPara.current(Math.min(FIM, passeio.metro + 9), 1))
        : ((passeio.voo = passeio.viagem = null), (passeio.depois = lado), setAberto(-1))
    }
    if (!outro && base.escolha && lado > 0 && passeio.pos < 0.6) {
      return vaiPorta(base.escolha, "anda")
    }
    const aqui = deY(-raizEl.getBoundingClientRect().top)
    const dali = passeio.viagem ? passeio.viagem.para : calmo.matches ? alvo() : aqui
    const p = calmo.matches ? paradasCalmas() : paradas()
    const q = lado > 0 ? p.find((x) => x > dali + 1.6) : [...p].reverse().find((x) => x < dali - 1.6)
    if (q === undefined) {
      if (lado > 0) {
        irPara.current(-1, 3)
      }
      return
    }

    const troca = passeio.viagem && Math.sign(passeio.viagem.para - aqui) !== lado
    const alvoQ = troca
      ? ((lado > 0
          ? p.find((x) => x > aqui + 0.5)
          : [...p]
              .reverse()
              .find((x) => x < Math.min(aqui, passeio.volteia || passeio.volteiaP ? passeio.posB : passeio.metro) - 0.5)) ?? q)
      : q
    if (calmo.matches) {
      return irPara.current(alvoQ, 1)
    }
    passeio.voo = null
    passeio.chegou = true
    passeio.viagem = { para: alvoQ, v: passeio.viagem?.v ?? 0, y: passeio.viagem?.y ?? aqui }
  }

  const seguirLado = (k: number) => {
    bifurca2(k)
    setTimeout(() => {
      if (
        !passeio.partiu &&
        base.ativo === mundo &&
        passeio.noGarfo() &&
        passeio.escolhido === k &&
        abertoRef.current < 0 &&
        !(passeio.viagem && passeio.viagem.para > passeio.garfo.trava)
      ) {
        avancar(1)
      }
    }, 420)
  }

  passeio.noGarfo = () => {
    const x = deS((passeio.volteia || passeio.volteiaP ? passeio.posB : passeio.metro) + recuoC(passeio.metro))
    return x > passeio.garfo.de + 1 && x < passeio.garfo.trava && !passeio.nosLivros()
  }

  let virouEm = 0

  const trava = (e: Event) => {
    if (!prologo.current) {
      return
    }
    e.preventDefault()
    if (performance.now() - virouEm > 1100) {
      virouEm = performance.now()
      adianta.current()
    }
  }

  const tecla = (e: KeyboardEvent) => {
    if (passeio.passa || passeio.pediu) {
      if (e.key !== "Tab") {
        e.preventDefault()
      }
      return
    }
    if (prologo.current && !outro) {
      const naBotao = (e.target as HTMLElement).closest?.("button")
      if (e.key === "Escape") {
        return void (prologo.current.capa || (prologo.current.pula ||= 0.01))
      }
      if (
        !["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Enter", " ", "PageDown", "PageUp", "End", "Home"].includes(e.key) ||
        (naBotao && (e.key === "Enter" || e.key === " "))
      ) {
        return
      }
      e.preventDefault()
      if (!e.repeat && !/Up|Left|Home/.test(e.key)) {
        if (prologo.current.capa) {
          comecaRef.current()
        } else {
          adianta.current()
        }
      }
      return
    }
    if ((e.target as HTMLElement).closest?.("textarea, summary")) {
      return
    }
    if (e.key === "Escape" && mundo === "creditos" && abertoRef.current < 0) {
      return void recomeca.current()
    }
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) {
      return
    }
    if (passeio.nosLivros()) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault()
        if (!e.repeat || !passeio.voo) {
          vira(e.key === "ArrowDown" ? 1 : -1)
        }
      }
      return
    }
    if (passeio.noGarfo() && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault()
      return bifurca2(e.key === "ArrowRight" ? 1 : 0)
    }
    const lado = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0
    if (lado) {
      e.preventDefault()

      if (!e.repeat || !passeio.viagem || Math.abs(passeio.viagem.para - passeio.viagem.y) < 4) {
        if (!e.repeat) {
          som.current?.toque()
        }
        avanca.current(lado)
      }
    } else if (e.key === "Escape") {
      setAberto(-1)
    } else if ((e.key === "Enter" || e.key === " ") && !(e.target as HTMLElement).closest?.("button, a")) {
      e.preventDefault()
      const i = ACHADOS.findIndex((a) => {
        const q = noMetro(a) - ondeA(a)
        return a.p === undefined ? q > 2.5 && q < 13 : q > 7 && q < 22
      })
      if (abertoRef.current >= 0) {
        avanca.current(1)
      } else if (i >= 0) {
        descobre(i)
      } else if (!outro && passeio.metro < 20) {
        som.current?.portal()
        if (base.escolha) {
          vaiPorta(base.escolha, "voa")
        } else {
          irPara.current(66, 11)
        }
      }
    }
  }

  return { avancar, seguirLado, trava, tecla }
}

export type Teclas = ReturnType<typeof montaTeclas>
