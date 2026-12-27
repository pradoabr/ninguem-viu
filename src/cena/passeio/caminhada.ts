import * as THREE from "three"
import {
  FIM,
  PASSO_TELA,
  PENSA_D,
  PENSA_G,
  VOLTA_D,
  VOLTA_G,
  VOLTA_N,
  VOLTA_R,
  eixoP,
  giro,
  lugar,
  naVolta,
  nosPensa,
} from "../../caminho/trilho"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Palavras } from "../comum/palavras"
import type { Base } from "../contexto"
import { GARFO_C, GARFO_D, GARFO_P } from "../../pensadores/garfos"
import type { Achado, Frase } from "../../pensadores/tipos"
import { faixa, limita } from "../../util/conta"

export function montaCaminhada(cenario: Base & Terreno & Plantio & Palavras) {
  const { passeio, site, calmo, raizEl, INI, emCreditos, toque } = cenario
  const { setLado, som } = site
  const zero = new THREE.Vector3()
  const mouse = new THREE.Vector2()
  const balancoMouse = new THREE.Vector2()
  const olho = new THREE.Vector3()
  const alvoV = new THREE.Vector3()
  passeio.vetor = new THREE.Vector3()
  const vetor2 = new THREE.Vector3()
  passeio.euler = new THREE.Euler(0, 0, 0, "YXZ")
  passeio.garfo = emCreditos ? GARFO_P : GARFO_D
  const gP = () => (passeio.volteiaP ? PENSA_G : 0)
  passeio.tiraP = (q: number) => (passeio.volteiaP && q > PENSA_D ? Math.max(PENSA_D, q - PENSA_G) : q)
  const noArcoP = (q: number) => passeio.volteiaP && q > PENSA_D && q < PENSA_D + PENSA_G
  const recuoC = (x: number) => (passeio.emPe ? -13 : 0) * (1 - faixa(x, 0, 44))
  passeio.deS0 = (q: number) => (passeio.volteia && q > VOLTA_D ? Math.max(VOLTA_D, q - VOLTA_G) : q)
  passeio.noArco0 = (q: number) => passeio.volteia && q > VOLTA_D && q < VOLTA_D + VOLTA_G
  passeio.pista0 = (q: number, l: number, y: number, p: THREE.Vector3) =>
    passeio.noArco0(q) ? naVolta(q - VOLTA_D, l, y, p) : lugar(passeio.deS0(q), l, y, p)
  passeio.giroS0 = (q: number) => giro(passeio.deS0(q)) - (passeio.volteia ? limita(q - VOLTA_D, 0, VOLTA_G) / VOLTA_R : 0)
  const deS = (q: number) => passeio.deS0(passeio.tiraP(q))
  passeio.noArco = (q: number) => noArcoP(q) || passeio.noArco0(passeio.tiraP(q))
  const pista = (q: number, l: number, y: number, p: THREE.Vector3) =>
    noArcoP(q) ? nosPensa(q - PENSA_D, l, y, p) : passeio.pista0(passeio.tiraP(q), l, y, p)
  const giroS = (q: number) => passeio.giroS0(passeio.tiraP(q)) + (passeio.volteiaP && q > PENSA_D ? eixoP(q - PENSA_D).t : 0)
  const fimS = () => FIM + (passeio.volteia ? VOLTA_G : 0) + gP()

  const naBeira = (f: Frase) =>
    f.p !== undefined
      ? PENSA_D + f.p - (passeio.emPe && f.p > 20 && f.p < 222 ? (f.p % 25 > 10 ? 4.5 : calmo.matches ? 0 : 2.5) : 0)
      : (f.v !== undefined
          ? VOLTA_D + f.v
          : f.d +
            (passeio.emPe || (toque && passeio.altura <= 520) ? (f.pe ?? 0) : 0) +
            (passeio.volteia && f.d >= VOLTA_D ? VOLTA_G : 0)) + (f.d >= PENSA_D ? gP() : 0)
  const aberta = (f: Frase) => (f.v === undefined || passeio.volteia) && (f.p === undefined || passeio.volteiaP)

  const OI = VOLTA_D - 0.4
  const TORII = VOLTA_D + VOLTA_N + 108.6
  const noMetro = (a: Achado) => (a.p === undefined ? a.d : passeio.volteiaP ? PENSA_D + a.p : -1e6)
  const recuoA = (a: Achado) => (a.p === undefined ? 5.5 : passeio.emPe ? 21 : 12.5)
  const ondeA = (a: Achado) => (a.p === undefined ? passeio.metro : passeio.posB)
  const PAUSA = toque ? 6 : 16
  const esperas = () => (emCreditos ? [GARFO_P.para, GARFO_C.para + gP()] : [passeio.garfo.para])
  const trechoEl = raizEl.querySelector<HTMLElement>(".nv-trecho")!
  const tudo = () => fimS() - INI + PAUSA * esperas().length
  const medeTrecho = () => {
    trechoEl.style.height = `${(tudo() * PASSO_TELA).toFixed(2)}vh`
    passeio.alcAntes = alcance()
    passeio.alturaAntes = innerHeight
  }
  const alcance = () => Math.max(1, trechoEl.offsetHeight)
  const deY = (y: number) => {
    let q = INI + limita(y / alcance()) * tudo()
    for (const e of esperas()) {
      if (q > e) {
        q = Math.max(e, q - PAUSA)
      }
    }
    return q
  }
  passeio.paraY = (x: number) =>
    Math.round(((x - INI + PAUSA * esperas().filter((e) => x > e + 0.01).length) / tudo()) * alcance())

  const bifurca2 = (k: number, quieto = false) => {
    if (passeio.escolhido === k) {
      if (!quieto) {
        passeio.sorteado = false
      }
      return
    }
    if (
      emCreditos &&
      (passeio.qualG ? passeio.volteia && passeio.metro > VOLTA_D - 1 : passeio.volteiaP && passeio.posB > PENSA_D - 1)
    ) {
      return
    }
    passeio.escolhido = k
    passeio.sorteado = quieto && toque
    setLado(k)
    if (!quieto) {
      som.current?.toque()
    }
    if (emCreditos && passeio.qualG) {
      const v0 = k === 1
      if (v0 !== passeio.volteia) {
        passeio.volteia = v0
        medeTrecho()
      }
    }
    if (emCreditos && !passeio.qualG) {
      const v0 = k === 0
      if (v0 !== passeio.volteiaP) {
        passeio.volteiaP = v0
        medeTrecho()
      }
    }
    passeio.confirmou = false
  }

  return {
    zero,
    mouse,
    balancoMouse,
    olho,
    alvoV,
    vetor2,
    gP,
    noArcoP,
    recuoC,
    deS,
    pista,
    giroS,
    fimS,
    naBeira,
    aberta,
    OI,
    TORII,
    noMetro,
    recuoA,
    ondeA,
    esperas,
    medeTrecho,
    alcance,
    deY,
    bifurca2,
  }
}

export type Caminhada = ReturnType<typeof montaCaminhada>
