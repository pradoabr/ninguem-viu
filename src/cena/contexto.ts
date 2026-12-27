import type * as React from "react"
import type { Inst, Motor } from "./motor"
import type { Prologo } from "../pensadores/conto"
import type { Mundo } from "../pensadores/tipos"
import type { Piso } from "../som/piso"
import type { Mao } from "../telas/Baloes"
import type { Passeio } from "./estado"

export interface Site {
  raiz: React.RefObject<HTMLDivElement | null>
  tela: React.RefObject<HTMLCanvasElement | null>
  frases: React.RefObject<(HTMLElement | null)[]>
  pontos: React.RefObject<(HTMLButtonElement | null)[]>
  portais: React.RefObject<(HTMLButtonElement | null)[]>
  abertura: React.RefObject<HTMLElement | null>
  dica: React.RefObject<HTMLParagraphElement | null>
  conta: React.RefObject<HTMLSpanElement | null>
  avanca: React.RefObject<(lado: number, repete?: boolean) => void>
  aKant: React.RefObject<boolean>
  recomeca: React.RefObject<() => void>
  ceuRef: React.RefObject<HTMLOListElement | null>
  paginaRef: React.RefObject<(i: number) => void>
  setPagina: React.Dispatch<React.SetStateAction<number>>
  setQualG: React.Dispatch<React.SetStateAction<number>>
  irPara: React.RefObject<(d: number, seg: number) => void>
  abreAchado: React.RefObject<(i: number) => void>
  som: React.RefObject<{
    liga: (v: boolean) => void
    lugar: (d: number, ritmo: number, sopro: number, plana: number, onde?: Mundo | "abertura") => undefined
    passo: (piso: Piso, forca?: number, lado?: number, quando?: number) => void
    objeto: (i: number, lado?: number) => void
    toque: () => void
    segue: () => void
    portal: () => void
    entrada: (id: string, k: number, dt: number, lado?: number) => undefined
    arco: () => void
    fechado: () => void
    revela: () => void
    capa: (abre: boolean) => void
    asas: () => void
    apaga: () => void
    voam: (lado?: number) => void
    pinga: (forca: number, lado?: number) => void
    mergulha: (lado?: number) => void
    sapo: (lado?: number) => void
    cacareja: (lado?: number) => void
    patinhas: (lado?: number) => void
    sineta: (n: number, lado?: number) => void
    tabua: (lado?: number) => void
    flecha: (lado?: number) => void
    jade: (n: number, lado?: number) => void
    badala: (n: number, lado?: number) => void
    acende: (n: number) => void
    pagina: (perto: number, lado?: number) => void
    cafe: (seg: number, lado?: number) => void
    pincelada: (seg: number, lado?: number) => void
    vira: () => void
    tecla: (n: number, forca: number, lado?: number) => void
    brota: (n: number, lado?: number) => void
    corda: (n: number) => void
    late: (n?: number, forca?: number, lado?: number) => void
    fim: () => void
  } | null>
  setMundo: React.Dispatch<React.SetStateAction<Mundo>>
  RESUMO: { titulo: string; texto: string }[]
  atravessa: React.RefObject<(m: Mundo) => void>
  motor: React.RefObject<Motor | null>
  setVista: React.Dispatch<React.SetStateAction<number>>
  vitrine: React.RefObject<HTMLDivElement | null>
  passaRef: React.RefObject<(l: number) => void>
  entraRef: React.RefObject<(i: number) => void>
  vistaRef: React.RefObject<number>
  escolhe: React.RefObject<(i: number, vai?: boolean) => void>
  chegando: React.RefObject<boolean>
  travessia: React.RefObject<HTMLParagraphElement | null>
  setAberto: React.Dispatch<React.SetStateAction<number>>
  setVistosDe: React.Dispatch<React.SetStateAction<Partial<Record<Mundo, number[]>>>>
  setTrilhas: React.Dispatch<React.SetStateAction<Partial<Record<string, number>>>>
  setLado: React.Dispatch<React.SetStateAction<number>>
  garfoRef: React.RefObject<HTMLDivElement | null>
  depoisRef: React.RefObject<(HTMLParagraphElement | null)[]>
  bifurca: React.RefObject<(k: number) => void>
  segueLado: React.RefObject<(k: number) => void>
  setFase: React.Dispatch<React.SetStateAction<"capa" | "conto" | "fim">>
  prologo: React.RefObject<Prologo | null>
  capaRef: React.RefObject<HTMLDivElement | null>
  contoRef: React.RefObject<(HTMLParagraphElement | null)[]>
  adianta: React.RefObject<() => void>
  comecaRef: React.RefObject<() => void>
  acabaPrologo: () => void
  maoRef: React.RefObject<Mao>
  setFoi: React.Dispatch<React.SetStateAction<string[]>>
  origem: React.RefObject<{ m: Mundo; y: number } | null>
  abertoRef: React.RefObject<number>
  ergue: (mundo: Mundo) => Generator<void, Inst>
}

export type Base = { mundo: Mundo; site: Site; passeio: Passeio }
export type Entrega<F extends (...a: never[]) => Generator<unknown, unknown>> =
  ReturnType<F> extends Generator<unknown, infer R> ? R : never
