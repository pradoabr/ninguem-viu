import * as THREE from "three"
import type { Estado, Inst, Mov } from "./motor"
import type { Lugar, Passa, Teclado } from "./tipos"
import type { Achado, Mundo } from "../pensadores/tipos"

export interface Passeio {
  cursor: { x: number; y: number; t: number }
  palco: THREE.Object3D
  kantG: THREE.Group | null
  anota: boolean
  lugares: Lugar[]
  reparo: number
  teclado: Teclado | null
  noPulo: number
  balsa: { y: (dg: number) => number | null; leva: (dg: number) => number } | null
  quietaP: number
  andadoGuia: number
  desvioGuia: number
  soltaRebanho: () => unknown
  rajada: number
  fimRede: THREE.Vector3
  andante: THREE.Group<THREE.Object3DEventMap>
  miudas: THREE.Mesh[]
  metroPeneira: number
  largura: number
  altura: number
  emPe: boolean
  abriuEm: number
  chegou: boolean
  altPainel: number
  noAntes: Element | null
  recomeco: null | { t0: number; la: boolean; para?: Mundo }
  sumindo: number
  metroGuia: number
  planar: number
  sentido: number
  olhaPara: number
  latAntes: number
  pende: number
  sopro: number
  volta: number
  giroAntes: number
  parado: number
  voando: number
  abrindo: number
  pos: number
  recua: number
  metro: number
  velocidade: number
  mexeuEm: number
  passo: number
  ritmo: number
  foco: number
  vFoco: number
  corre: number
  vetor: THREE.Vector3
  euler: THREE.Euler
  garfo: { de: number; para: number; trava: number }
  qualG: number
  pergunta1: number
  sorteado: boolean
  escolhido: number | null
  ladoV: number
  volteia: boolean
  volteiaP: boolean
  posB: number
  confirmou: boolean
  tiraP: (q: number) => number
  deS0: (q: number) => number
  noArco0: (q: number) => boolean
  pista0: (q: number, l: number, y: number, p: THREE.Vector3) => THREE.Vector3
  giroS0: (q: number) => number
  noArco: (q: number) => boolean
  alcAntes: number
  alturaAntes: number
  yGuarda: number
  paraY: (x: number) => number
  sobeCeu: number
  poseCalma: number
  assenta: number
  baixa: number
  naTela: (p: THREE.Vector3) => { x: number; y: number; prof: number }
  mostra: (n: HTMLElement, o: number) => void
  apontou: boolean
  banco: {
    s: number
    quer: number
    antes: number
    solta: boolean
    u: number
    b: number
    junto: number
    olha: number
    anda: number
    lado: number
    rumo: number
  }
  vira2: number
  difOi: number
  tempoOi: number
  acena: number
  curva: number
  ritmoDesl: number
  correDesl: number
  movAntes: Mov | null
  tom: number
  tomQuer: number
  pertoK: number
  chegaPerto: (o: THREE.Vector3, a: THREE.Vector3, dt: number, m: number, de?: number, ate?: number) => void
  passa: Passa | null
  pediu: number
  ultimo: number
  preto: THREE.Color
  v3cor: THREE.Color
  endereco: (m: Mundo) => void
  partiu: boolean
  depois: number
  viagem: null | { para: number; v: number; y: number }
  quadroId: number
  antes: number
  voo: null | { de: number; para: number; t0: number; seg: number }
  estado: () => Estado
  aguadaEm: number
  clicou: boolean
  chegueiEm: number
  constroi: (qual: Mundo | null, ms: number) => void
  sonoriza: () => void
  aguada: (m: Mundo) => void
  paginas: () => number[]
  vaiPagina: (y: number) => void
  quietoY: number
  quietoT: number
  arrasto: { x: number; y: number; de: number; dy: number; pegou: boolean } | null
  paraEm: (a: Achado) => number
  nosLivros: () => boolean
  noGarfo: () => boolean
  ultX: number
  aponta: (x: number) => void
  mede: () => void
  este: Inst
}

const ainda = undefined as never

export const novoPasseio = (): Passeio => ({
  cursor: ainda,
  palco: ainda,
  kantG: null,
  anota: true,
  lugares: ainda,
  reparo: 0,
  teclado: null,
  noPulo: 0,
  balsa: null,
  quietaP: 0,
  andadoGuia: 0,
  desvioGuia: 0,
  soltaRebanho: ainda,
  rajada: 0,
  fimRede: ainda,
  andante: ainda,
  miudas: ainda,
  metroPeneira: ainda,
  largura: 1,
  altura: 1,
  emPe: ainda,
  abriuEm: 0,
  chegou: true,
  altPainel: 0.45,
  noAntes: null,
  recomeco: null,
  sumindo: 0,
  metroGuia: 0,
  planar: 0,
  sentido: 1,
  olhaPara: 1,
  latAntes: 0,
  pende: 0,
  sopro: 0,
  volta: 0,
  giroAntes: 0,
  parado: 0,
  voando: 0,
  abrindo: 0,
  pos: 0,
  recua: 0,
  metro: 0,
  velocidade: 0,
  mexeuEm: 0,
  passo: 0,
  ritmo: 0,
  foco: 0,
  vFoco: 0,
  corre: 0,
  vetor: ainda,
  euler: ainda,
  garfo: ainda,
  qualG: 0,
  pergunta1: 0,
  sorteado: false,
  escolhido: null,
  ladoV: 0,
  volteia: false,
  volteiaP: false,
  posB: 0,
  confirmou: false,
  tiraP: ainda,
  deS0: ainda,
  noArco0: ainda,
  pista0: ainda,
  giroS0: ainda,
  noArco: ainda,
  alcAntes: 0,
  alturaAntes: 1,
  yGuarda: 0,
  paraY: ainda,
  sobeCeu: 0,
  poseCalma: 99,
  assenta: 90,
  baixa: 0,
  naTela: ainda,
  mostra: ainda,
  apontou: false,
  banco: ainda,
  vira2: 0,
  difOi: 0,
  tempoOi: 0,
  acena: 0,
  curva: 0,
  ritmoDesl: 0,
  correDesl: 0,
  movAntes: null,
  tom: -1,
  tomQuer: 0,
  pertoK: 0,
  chegaPerto: ainda,
  passa: null,
  pediu: 0,
  ultimo: 0,
  preto: ainda,
  v3cor: ainda,
  endereco: ainda,
  partiu: false,
  depois: 0,
  viagem: null,
  quadroId: 0,
  antes: ainda,
  voo: null,
  estado: ainda,
  aguadaEm: -1e9,
  clicou: false,
  chegueiEm: 0,
  constroi: ainda,
  sonoriza: ainda,
  aguada: ainda,
  paginas: ainda,
  vaiPagina: ainda,
  quietoY: -1,
  quietoT: 0,
  arrasto: null,
  paraEm: ainda,
  nosLivros: ainda,
  noGarfo: ainda,
  ultX: -1,
  aponta: ainda,
  mede: ainda,
  este: ainda,
})
