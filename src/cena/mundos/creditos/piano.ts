import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"
import type { Teclado } from "../../tipos"
import { faixa, limita, mix, suave } from "../../../util/conta"

type Tecla = {
  o: THREE.Mesh
  dd: number
  y: number
  meio: number
  topo: number
  braco: number
  quer: number
  p: number
  v: number
}

export function* montaPiano(
  cenario: Base & Terreno & Materiais & Plantio & Crescimento & Ferramentas & Arvores & LuzDosCreditos,
) {
  const {
    passeio,
    relevo,
    calmo,
    poe,
    AGUA,
    punhado,
    lugarNovo,
    tinge,
    caixaGeo,
    escuro,
    escuroL,
    saltador,
    vivos,
    tingeF,
    arvore,
    acasoPlantas,
    noSitio,
  } = cenario
  const g = lugarNovo(330, 412)
  const br = tinge("#f8f1e0", "#b59a7c")
  const D0 = 363.5
  const N0 = 26
  const FUNDO = -2.3

  const faz = (
    dd: number,
    w: number,
    alto: number,
    fundo: number,
    topo: number,
    m: THREE.ShaderMaterial,
    l: THREE.ShaderMaterial,
  ): Tecla => {
    const o = poe(caixaGeo(w, alto, fundo), m, l)
    const meio = FUNDO + w / 2
    noSitio(o, dd, meio, topo - alto / 2)
    g.add(o)
    return { o, dd, y: o.position.y, meio, topo: o.position.y + alto / 2, braco: w, quer: 0, p: 0, v: 0 }
  }

  const brancas = Array.from({ length: N0 }, (_, i) => faz(D0 + i, 4.6, 0.56, 0.95, 0.34, br[0], br[1]))
  const pretas = Array.from({ length: N0 }, (_, i) =>
    [0, 1, 3, 4, 5].includes(i % 7) ? faz(D0 + i + 0.5, 1.9, 0.5, 0.52, 0.6, escuro, escuroL) : null,
  )
  const angulo = (q: Tecla) => (q.p * (q.braco > 3 ? 0.2 : 0.17)) / (q.braco * 0.63)
  const alturaEm = (q: Tecla, l: number) => q.topo - angulo(q) * (l - FUNDO)

  const sob = (x: number, l: number) => {
    const k = Math.round(x - D0 - 0.5)
    const n = pretas[k]
    if (n && Math.abs(x - n.dd) < 0.3 && l < -0.38) {
      return n
    }
    const i = Math.round(x - D0)
    return i >= 0 && i < N0 && Math.abs(l) < 2.35 ? brancas[i] : null
  }

  const ROTA: [number, number, number][] = [
    [362.2, 0.5, 0],
    [363.5, 0.65, 1],
    [364.5, 0.65, 0],
    [365.5, 0.55, 0],
    [367, -1, 1],
    [368, -1.05, 1],
    [369, -1, 1],
    [370.5, 0.65, 1],
    [371.5, 0.7, 0],
    [372.5, 0.65, 0],
    [374.5, 0.75, 1],
    [375.5, 0.65, 0],
    [376.5, 0.6, 0],
    [378, -1, 1],
    [379, -1, 1],
    [380.5, 0.65, 1],
    [381.5, 0.7, 0],
    [383.5, 0.7, 1],
    [385, -1, 1],
    [386, -1, 1],
    [387.5, 0.65, 1],
    [388.5, 0.6, 0],
    [390.4, 0.2, 1],
  ]

  const chaoEm = (x: number, l: number) => {
    const p = lugar(x, l, 0, passeio.vetor)
    return Math.max(AGUA, relevo(p.x, p.z) + 0.03)
  }
  const alto = (x: number, l: number) => {
    const q = sob(x, l)
    return q ? alturaEm(q, l) : chaoEm(x, l)
  }

  const IDA = ROTA.map((_, i) => i).filter((i) => ROTA[i + 1]?.[2])
  const pula2 = saltador(IDA.map((i) => [ROTA[i][0], ROTA[i + 1][0]] as const))
  let antes: Tecla | null = null
  let noAr2 = false
  const notas: [number, number][] = []

  const passo2: Teclado["passo"] = (dt, sg, dg, lat, veloz) => {
    passeio.noPulo = 0
    if (dg < ROTA[0][0] - 2 || dg > ROTA[ROTA.length - 1][0] + 2 || passeio.noArco(sg)) {
      pula2.zera()
      passeio.quietaP = 0
      antes = null
      return null
    }
    const p2 = pula2.anda(dg, veloz, dt)
    const desvio = p2.desvio
    const x = dg + desvio
    const fim = ROTA.length - 1
    passeio.quietaP += ((p2.espera ? 1 : 0) - passeio.quietaP) * (1 - Math.exp(-dt * 9))
    if (x <= ROTA[0][0] || x >= ROTA[fim][0]) {
      const A = x <= ROTA[0][0] ? ROTA[0] : ROTA[fim]
      const k = 1 - faixa(Math.abs(x - A[0]), 0, 2)
      const l = mix(lat, A[1], k)
      antes = null
      return { q: sg + desvio, l, y: chaoEm(x, l), ar: 0 }
    }
    let k = 0
    if (p2.i >= 0) {
      k = IDA[p2.i]
    } else {
      while (ROTA[k + 1][0] < x - 1e-4) {
        k++
      }
    }
    const [a0, la] = ROTA[k]
    const [b0, lb] = ROTA[k + 1]
    const voando = p2.i >= 0
    const w = p2.w
    const calma = 1 - 0.7 * faixa(veloz, 9, 15)
    const l = voando ? mix(la, lb, suave(w)) : mix(la, lb, limita((x - a0) / (b0 - a0)))
    const q = voando ? null : sob(x, l)
    let y: number
    if (voando) {
      y = mix(alto(a0, la), alto(b0, lb), suave(w)) + 4 * (0.3 + 0.17 * (b0 - a0)) * calma * w * (1 - w)
      passeio.noPulo = Math.sin(Math.PI * w) * calma
    } else {
      y = alto(x, l)
    }
    if (q && q !== antes && dt) {
      const n = q.braco > 3 ? brancas.indexOf(q) : pretas.indexOf(q) + 0.5
      notas.push([n, noAr2 ? 1 : 0.6])
      if (noAr2) {
        q.v += 9
      }
      antes = q
    }
    if (voando) {
      antes = null
    }
    noAr2 = voando
    if (q) {
      q.quer = 1
    }
    return { q: sg + desvio, l, y, ar: passeio.noPulo }
  }

  passeio.teclado = {
    passo: passo2,
    notas,
    topo: (x, l, peso = 0) => {
      const q = sob(x, l)
      if (!q) {
        return null
      }
      q.quer = Math.max(q.quer, peso)
      return alturaEm(q, l)
    },
  }

  vivos.push((_t, dt) => {
    if (!g.visible) {
      return
    }
    for (const l of [brancas, pretas]) {
      for (const q of l) {
        if (!q) {
          continue
        }
        if (calmo.matches) {
          q.p = q.quer
          q.v = 0
        } else {
          const h = Math.min(dt, 0.04) / 3
          for (let i = 0; i < 3; i++) {
            q.v += ((q.quer - q.p) * (q.quer ? 420 : 130) - q.v * (q.quer ? 26 : 17)) * h
            q.p = limita(q.p + q.v * h, -0.05, 1.4)
          }
        }
        q.quer = 0
        const a = angulo(q)
        q.o.rotation.z = -a
        q.o.position.y = q.y - a * (q.meio - FUNDO)
      }
    }
  })

  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#f0c877", "#a9663a"), null, true)
  const C2 = punhado(tingeF("#e2a35e", "#8a4a34"), null, true)
  for (let i = 0; i < 16; i++) {
    const s = i % 2 ? 1 : -1
    arvore(T, i % 3 ? C1 : C2, 362 + i * 2.2, s * (6 + (i % 4) * 3), 2.6 + acasoPlantas() * 1.8, 1.3 + acasoPlantas() * 0.9)
  }
  T.fecha(g)
  C1.fecha(g)
  C2.fecha(g)
  yield
}
