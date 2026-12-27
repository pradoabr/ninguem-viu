import * as kant from "./kant"
import * as platao from "./platao"
import * as nietzsche from "./nietzsche"
import * as sartre from "./sartre"
import * as montaigne from "./montaigne"
import * as schopenhauer from "./schopenhauer"
import * as confucio from "./confucio"
import * as maquiavel from "./maquiavel"
import * as creditos from "./creditos"
import type { Achado, Citacao, Frase, Ideia, Mundo, Oculto, Tom } from "./tipos"
import { type Piso, pisoEm } from "../som/piso"
import { faixa, mix } from "../util/conta"

export const TODOS: Mundo[] = [
  "kant",
  "platao",
  "nietzsche",
  "sartre",
  "montaigne",
  "schopenhauer",
  "confucio",
  "maquiavel",
  "creditos",
]

type Textos = {
  FRASES: Frase[]
  OCULTOS: Oculto[]
  ACHADOS: Achado[]
  RESUMO: Ideia[]
  VOZES: Citacao[]
  TONS: Tom[]
  ini: number
  licao: string
  escuro: (d: number) => boolean
}

export const MUNDOS: Record<Mundo, Textos> = {
  kant: {
    ...kant,
    ini: 0,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d > 366,
  },
  platao: {
    ...platao,
    ini: -0.5,
    licao: "Um resumo do caminho",
    escuro: (d: number) => (d > 41 && d < 101) || d > 388,
  },
  nietzsche: {
    ...nietzsche,
    ini: 8,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d > 328,
  },
  sartre: {
    ...sartre,
    ini: 8,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d < 100,
  },
  montaigne: {
    ...montaigne,
    ini: 8,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d < 100 || d > 392,
  },
  schopenhauer: {
    ...schopenhauer,
    ini: 8,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d < 104 || (d > 152 && d < 192) || d > 386,
  },
  confucio: {
    ...confucio,
    ini: 8,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d < 104 || d > 388,
  },
  maquiavel: {
    ...maquiavel,
    ini: 8,
    licao: "Um resumo do caminho",
    escuro: (d: number) => d < 104 || d > 388,
  },
  creditos: {
    ...creditos,
    VOZES: [],
    ini: 110,
    licao: "O que este site treina",
    escuro: (d: number) => d > 397,
  },
}

export const CENA: Record<
  Mundo,
  {
    abismo: boolean
    disco: number[][]
    alto: (d: number) => number
    noite: (d: number) => number
    perto: (d: number) => number
    capim: number[][]
    pedras: (d: number) => boolean
    bando: number[]
    asas: number[]
    piso: (d: number) => Piso
  }
> = {
  kant: {
    abismo: true,
    disco: [
      [0, 0.115],
      [60, 0.13],
      [96, 0.02],
      [130, 0],
      [150, 0.06],
      [190, 0.15],
      [240, 0.12],
      [270, 0.1],
      [300, 0.19],
      [340, 0.07],
      [366, 0],
    ],
    alto: (d) => mix(74, 52, faixa(d, 180, 300)),
    noite: (d) => faixa(d, 362, 394),
    perto: (d) =>
      mix(mix(105, 78, faixa(d, 84, 110) * (1 - faixa(d, 180, 200))), 130, faixa(d, 270, 300) * (1 - faixa(d, 330, 350))),
    capim: [
      [92, 150, 420, 1],
      [146, 192, 420, 0],
      [326, 372, 380, 0],
      [370, 406, 300, 0],
    ],
    pedras: (d) => d < 274 || d > 330,
    bando: [74, -11, 9, 22, 34, 66, 1],
    asas: [35, 110, 170, 284, 342],
    piso: (d) => pisoEm(d),
  },
  platao: {
    abismo: false,
    disco: [
      [56, 0],
      [94, 0],
      [112, 0.2],
      [140, 0.06],
      [176, 0.05],
      [200, 0.12],
      [240, 0.09],
      [268, 0.13],
      [320, 0.12],
      [350, 0.13],
      [384, 0.2],
      [410, 0.27],
    ],
    alto: (d) => mix(mix(34, 70, faixa(d, 112, 150)), 26, faixa(d, 340, 400)),
    noite: (d) => 0.7 * faixa(d, 398, 411),
    perto: (d) => mix(mix(62, 105, faixa(d, 96, 112)), 135, faixa(d, 262, 290) * (1 - faixa(d, 330, 350))),
    capim: [
      [26, 43, 300, 0],
      [108, 150, 380, 0],
      [146, 196, 460, 0],
      [334, 372, 380, 1],
      [370, 404, 300, 0],
    ],
    pedras: (d) => d > 108 && (d < 262 || d > 334),
    bando: [80, -2, 5, 16, 56, 82, 1],
    asas: [58, 108, 170, 258, 284, 342],
    piso: (d) => (d > 405 ? "madeira" : d < 112 || (d > 190 && d < 326) ? "pedra" : d < 190 ? "grama" : "terra"),
  },
  nietzsche: {
    abismo: true,
    disco: [
      [56, 0.05],
      [100, 0.07],
      [146, 0.13],
      [186, 0.19],
      [226, 0.15],
      [262, 0.08],
      [300, 0.13],
      [326, 0.12],
      [350, 0.06],
      [372, 0],
    ],
    alto: (d) => mix(mix(64, 48, faixa(d, 130, 180)), 70, faixa(d, 250, 290)),
    noite: (d) => faixa(d, 340, 380),
    perto: (d) => mix(mix(80, 115, faixa(d, 104, 150)), 150, faixa(d, 262, 290) * (1 - faixa(d, 334, 350))),
    capim: [
      [58, 104, 420, 0],
      [100, 140, 260, 0],
      [330, 384, 380, 0],
      [380, 405, 220, 0],
    ],
    pedras: (d) => d < 274 || d > 330,
    bando: [82, -9, 8, 20, 58, 86, 1],
    asas: [60, 110, 170, 284, 342],
    piso: (d) => (d > 405 ? "madeira" : d < 140 ? "grama" : d > 279 && d < 327 ? "madeira" : "terra"),
  },
  sartre: {
    abismo: true,
    disco: [
      [56, 0.07],
      [98, 0.05],
      [116, 0],
      [140, 0.08],
      [172, 0.13],
      [198, 0.05],
      [216, 0],
      [262, 0.11],
      [320, 0.13],
      [348, 0.16],
      [384, 0.1],
      [410, 0.17],
    ],
    alto: (d) => mix(70, 34, faixa(d, 330, 400)),
    noite: (d) => 0.8 * (1 - faixa(d, 84, 104)),
    perto: (d) => mix(mix(74, 105, faixa(d, 96, 130)), 140, faixa(d, 262, 290) * (1 - faixa(d, 330, 350))),
    capim: [
      [108, 146, 260, 0],
      [334, 384, 380, 0],
      [380, 405, 160, 0],
    ],
    pedras: (d) => d > 104 && (d < 150 || d > 330),
    bando: [82, -9, 9, 18, 58, 86, 1],
    asas: [60, 110, 170, 284, 342],
    piso: (d) => (d > 405 ? "madeira" : d < 262 ? "pedra" : d < 327 ? "madeira" : "grama"),
  },
  montaigne: {
    abismo: true,
    disco: [
      [56, 0],
      [100, 0],
      [118, 0.09],
      [150, 0.06],
      [184, 0.1],
      [214, 0],
      [262, 0.1],
      [320, 0.13],
      [348, 0.16],
      [380, 0.13],
      [410, 0.12],
    ],
    alto: (d) => mix(66, 26, faixa(d, 330, 400)),
    noite: (d) => 0.8 * faixa(d, 392, 410),
    perto: (d) => mix(mix(62, 110, faixa(d, 98, 120)), 145, faixa(d, 262, 290) * (1 - faixa(d, 330, 350))),
    capim: [
      [106, 150, 380, 0],
      [150, 196, 260, 0],
      [332, 384, 420, 0],
      [380, 405, 240, 0],
    ],
    pedras: (d) => d > 106 && (d < 274 || d > 330),
    bando: [124, -9, 9, 22, 104, 146, 1],
    asas: [112, 170, 262, 284, 342],
    piso: (d) => (d > 405 ? "madeira" : d < 104 || (d > 279 && d < 327) ? "madeira" : d < 192 || d > 326 ? "grama" : "pedra"),
  },
  schopenhauer: {
    abismo: true,
    disco: [
      [56, 0.06],
      [100, 0.04],
      [118, 0.09],
      [146, 0.07],
      [160, 0],
      [190, 0],
      [214, 0.12],
      [262, 0.09],
      [320, 0.12],
      [348, 0.14],
      [380, 0.08],
      [396, 0.07],
      [410, 0.08],
    ],
    alto: (d) => mix(70, 46, faixa(d, 330, 400)),
    noite: (d) => faixa(d, 376, 402),
    perto: (d) => mix(mix(84, 98, faixa(d, 100, 130)), 140, faixa(d, 262, 290) * (1 - faixa(d, 330, 350))),
    capim: [
      [60, 102, 240, 0],
      [186, 262, 260, 0],
      [332, 384, 440, 0],
      [380, 405, 260, 0],
    ],
    pedras: (d) => d < 146 || (d > 196 && d < 274) || d > 330,
    bando: [82, -9, 9, 20, 58, 86, 1],
    asas: [60, 110, 200, 284, 342],
    piso: (d) =>
      d > 405 ? "madeira" : d > 104 && d < 148 ? "terra" : d > 148 && d < 264 ? "pedra" : d < 104 ? "terra" : "grama",
  },
  confucio: {
    abismo: false,
    disco: [
      [56, 0.05],
      [98, 0.06],
      [118, 0.1],
      [150, 0.15],
      [186, 0.09],
      [212, 0.12],
      [262, 0.08],
      [282, 0.15],
      [320, 0.17],
      [348, 0.14],
      [380, 0.2],
      [396, 0.1],
      [410, 0.09],
    ],
    alto: (d) => mix(68, 30, faixa(d, 335, 400)),
    noite: (d) => Math.max(0.8 * (1 - faixa(d, 84, 104)), faixa(d, 384, 404)),
    perto: (d) => mix(mix(84, 112, faixa(d, 100, 126)), 140, faixa(d, 262, 290) * (1 - faixa(d, 330, 350))),
    capim: [
      [104, 196, 300, 0],
      [256, 281, 160, 0],
      [326, 384, 460, 0],
      [380, 405, 260, 0],
    ],
    pedras: (d) => (d > 104 && d < 194) || (d > 258 && d < 276) || d > 332,
    bando: [118, -9, 9, 22, 100, 142, 1],
    asas: [108, 170, 258, 284, 342],
    piso: (d) =>
      d > 405
        ? "madeira"
        : (d > 279 && d < 284) || (d > 321 && d < 327)
          ? "madeira"
          : d > 196 && d < 256
            ? "pedra"
            : d < 104
              ? "terra"
              : "grama",
  },
  maquiavel: {
    abismo: true,
    disco: [
      [56, 0.07],
      [96, 0.05],
      [118, 0.12],
      [150, 0.14],
      [186, 0.09],
      [214, 0.12],
      [262, 0.07],
      [284, 0.03],
      [318, 0.09],
      [348, 0.17],
      [380, 0.2],
      [396, 0.1],
      [410, 0.09],
    ],
    alto: (d) => mix(68, 30, faixa(d, 335, 400)),
    noite: (d) => Math.max(0.85 * (1 - faixa(d, 84, 104)), faixa(d, 384, 404)),
    perto: (d) => mix(mix(84, 114, faixa(d, 100, 126)), 140, faixa(d, 262, 290) * (1 - faixa(d, 330, 350))),
    capim: [
      [150, 196, 300, 0],
      [196, 278, 340, 0],
      [330, 384, 460, 0],
      [380, 405, 260, 0],
    ],
    pedras: (d) => (d > 152 && d < 194) || (d > 264 && d < 276) || d > 334,
    bando: [118, -9, 9, 22, 100, 142, 1],
    asas: [108, 170, 258, 284, 342],
    piso: (d) => (d > 405 ? "madeira" : d < 150 || (d > 279 && d < 327) ? "pedra" : d < 270 ? "terra" : "grama"),
  },
  creditos: {
    abismo: false,
    disco: [
      [110, 0.1],
      [160, 0.07],
      [206, 0.05],
      [246, 0.07],
      [272, 0.1],
      [292, 0.17],
      [318, 0.1],
      [345, 0.09],
      [370, 0.17],
      [396, 0.14],
      [410, 0.2],
    ],
    alto: (d) => mix(60, 30, faixa(d, 350, 405)),
    noite: (d) => 0.8 * faixa(d, 388, 408),
    perto: () => 100,
    capim: [
      [116, 190, 280, 0],
      [190, 262, 240, 0],
      [264, 304, 300, 1],
      [304, 362, 420, 0],
      [360, 405, 320, 0],
    ],
    pedras: (d) => d > 148 && d < 300,
    bando: [138, -9, 9, 20, 120, 160, 1],
    asas: [126, 284, 342, 386],
    piso: (d) => (d > 391.5 || (d > 363 && d < 389) ? "madeira" : d < 262 ? "pedra" : "grama"),
  },
}
