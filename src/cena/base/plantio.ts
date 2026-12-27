import * as THREE from "three"
import * as creditos from "../../pensadores/creditos"
import { PENSA_G, VOLTA_G, lugar, naVolta, nosPensa, raia } from "../../caminho/trilho"
import type { Brotos } from "./brotos"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import type { Totens } from "../mundos/kant/totens"
import type { Lugar, Peca3 } from "../tipos"
import { BROTOS } from "../../pintura/shaders"
import { faixa, limita, mix } from "../../util/conta"

export function* montaPlantio(cenario: Base & Terreno & Brotos & Totens) {
  const { mundo, passeio, relevo, ACHADOS, brotos, brotoD, brotoT, brotoK, emPe0 } = cenario
  const emCreditos = mundo === "creditos"
  const AGUA = -0.24
  const CAIS = { de: 401.4, largo: 413.4, fim: 418.7, banco: 416.68 }
  const DECK = 0.14
  const passarela = (q: number) =>
    mundo === "creditos"
      ? q < CAIS.de - 0.6
        ? -9
        : mix(-0.12, DECK, faixa(q, CAIS.de - 0.6, CAIS.de + 0.05))
      : q < 404.3
        ? -9
        : mix(-0.5, DECK, faixa(q, 404.3, 405)) + (q > 431.9 ? 0.1 : 0)
  const latPasso = (q: number) => mix(0.75, -0.55, faixa(q, 409, 427))
  const M4 = THREE.Matrix4
  const V3 = THREE.Vector3
  const eu = new THREE.Euler()
  const qu = new THREE.Quaternion()
  const matriz = (x: number, y: number, z: number, ry = 0, e: number | [number, number, number] = 1, rx = 0, rz = 0) =>
    new M4().compose(new V3(x, y, z), qu.setFromEuler(eu.set(rx, ry, rz)), Array.isArray(e) ? new V3(...e) : new V3(e, e, e))
  const cheio = new Set<number>()
  const quadradinho = (x: number, zz: number) => Math.round(x * 2) * 4096 + Math.round(-zz * 2)
  const bichoAli = new Set<number>()
  const cantoO = new THREE.Vector3()

  const ocupa = (g: THREE.BufferGeometry, em: THREE.Matrix4) => {
    if (!g.boundingBox) {
      g.computeBoundingBox()
    }
    const { min, max } = g.boundingBox!
    const e = em.elements
    const lx = (max.x - min.x) * Math.hypot(e[0], e[1], e[2])
    const lz = (max.z - min.z) * Math.hypot(e[8], e[9], e[10])
    if (lx > 7 || lz > 7 || lx + lz < 0.16) {
      return
    }
    const nx = Math.ceil(lx * 2.4) + 1
    const nz = Math.ceil(lz * 2.4) + 1
    for (let i = 0; i <= nx; i++) {
      for (let j = 0; j <= nz; j++) {
        cantoO.set(mix(min.x, max.x, i / nx), min.y, mix(min.z, max.z, j / nz)).applyMatrix4(em)
        const y0 = cantoO.y
        const ch = relevo(cantoO.x, cantoO.z)
        if (y0 - ch < 1.5 && y0 + (max.y - min.y) * Math.hypot(e[4], e[5], e[6]) - ch > 0.12) {
          cheio.add(quadradinho(cantoO.x, cantoO.z))
        }
      }
    }
  }

  const livre = (d: number, l: number, raio: number) => {
    const p = lugar(d, l, 0)
    const n = Math.ceil(raio * 2)
    for (let i = -n; i <= n; i++) {
      for (let j = -n; j <= n; j++) {
        if (i * i + j * j <= raio * raio * 4 + 0.5 && cheio.has(quadradinho(p.x + i / 2, p.z + j / 2))) {
          return false
        }
      }
    }
    return true
  }

  const reserva = (x: number, zz: number, raio: number) => {
    const n = Math.ceil(raio * 2)
    for (let i = -n; i <= n; i++) {
      for (let j = -n; j <= n; j++) {
        if (i * i + j * j <= n * n) {
          cheio.add(quadradinho(x + i / 2, zz + j / 2))
        }
      }
    }
  }

  const vago = (d: number, l: number, raio: number): number | null => {
    const s = Math.sign(l) || 1
    for (let k = 0; k < 14; k++) {
      if (livre(d, l + s * k * 0.6, raio)) {
        return l + s * k * 0.6
      }
    }
    return null
  }

  const marcos = ACHADOS.map((a) => {
    if (a.p !== undefined) {
      const p = nosPensa(a.p, creditos.ladoR((a.p - creditos.ROSTO_V) / 25, emPe0), 0)
      p.y = Math.max(0, relevo(p.x, p.z)) + creditos.ROSTO * (emPe0 ? 0.52 : 0.58)
      return p
    }
    const p = lugar(a.d, a.lado * (emPe0 ? 0.42 : 1.2), 0)
    p.y = a.y
    return p
  })

  for (const m of marcos) {
    if (m.y - relevo(m.x, m.z) < 2.4) {
      for (let i = -2; i <= 2; i++) {
        for (let j = -2; j <= 2; j++) {
          if (i * i + j * j < 6) {
            cheio.add(quadradinho(m.x + i / 2, m.z + j / 2))
          }
        }
      }
    }
  }

  if (mundo !== "creditos") {
    for (let dd = 369; dd < 401; dd += 0.4) {
      for (const s of [-1, 1]) {
        const p = lugar(dd, s * raia(dd), 0)
        for (let i = -2; i <= 2; i++) {
          for (let j = -2; j <= 2; j++) {
            if (i * i + j * j < 4) {
              cheio.add(quadradinho(p.x + i * 0.35, p.z + j * 0.35))
            }
          }
        }
      }
    }
  } else {
    for (let v = 0; v < VOLTA_G; v += 0.4) {
      for (let l = -3; l <= 3; l += 0.4) {
        const p = naVolta(v, l, 0)
        cheio.add(quadradinho(p.x, p.z))
      }
    }
  }

  if (mundo === "creditos") {
    for (let v = 0; v < PENSA_G; v += 0.4) {
      for (let l = -3; l <= 3; l += 0.4) {
        const p = nosPensa(v, l, 0)
        cheio.add(quadradinho(p.x, p.z))
      }
    }
  }

  const marcoDe = (o: THREE.Object3D, alc: number) => {
    let m: THREE.Vector3 | null = null
    for (const q of marcos) {
      const k = Math.hypot(q.x - o.position.x, q.z - o.position.z)
      if (k < alc) {
        alc = k
        m = q
      }
    }
    return m as THREE.Vector3 | null
  }

  const caixaP = new THREE.Box3()
  const medida = (g: THREE.BufferGeometry, em: THREE.Matrix4): Peca3 => {
    if (!g.boundingBox) {
      g.computeBoundingBox()
    }
    const { min, max } = caixaP.copy(g.boundingBox!).applyMatrix4(em)
    return { x0: min.x, x1: max.x, y0: min.y, y1: max.y, z0: min.z, z1: max.z, n: 0, h: 0 }
  }

  const broto = (de: number, h: number, seg = 1.35 + Math.min(1.5, h * 0.13), mola = 0) => {
    const i = brotos.length
    if (i >= BROTOS * BROTOS) {
      return 0
    }
    brotos.push({ de, h, seg, p: 0, mola })
    brotoD[i * 2] = brotoD[i * 2 + 1] = 0
    brotoT.needsUpdate = true
    return i
  }

  const chaves = new Map<string, number>()

  const brotoDe = (lu: Lugar, de: number, h: number) => {
    const a = Math.round(de * 2.5) / 2.5
    const b = Math.max(1, Math.round(h))
    const k = `${lu.de}|${lu.ate}|${a}|${b}`
    let i = chaves.get(k)
    if (i === undefined) {
      chaves.set(k, (i = broto(a, b)))
    }
    lu.meus.add(i)
    return i
  }

  const longeDe = (lu: Lugar, x: number, zz: number) => {
    const p = lugar(lu.de, 0, 0, cantoO)
    return Math.hypot(x - p.x, zz - p.z)
  }
  const horaDe = (lu: Lugar, r0: number) => lu.de + 0.2 + limita((r0 - lu.cedo) / 6, 0, 9)

  const agrupa = (lu: Lugar) => {
    if (lu.pronto) {
      return
    }
    lu.pronto = true
    if (lu.livre) {
      return
    }
    const P = lu.pecas
    const pai = P.map((_, i) => i)
    const raiz = (i: number): number => {
      while (pai[i] !== i) {
        i = pai[i] = pai[pai[i]]
      }
      return i
    }
    const casas = new Map<number, number[]>()
    P.forEach((p, i) => {
      if (p.x1 - p.x0 > 16 || p.z1 - p.z0 > 16) {
        return
      }
      for (let a = Math.floor(p.x0 / 3); a <= Math.floor(p.x1 / 3); a++) {
        for (let b = Math.floor(p.z0 / 3); b <= Math.floor(p.z1 / 3); b++) {
          const k = a * 8192 + b
          const l = casas.get(k)
          if (!l) {
            casas.set(k, [i])
            continue
          }
          for (const j of l) {
            const q = P[j]
            if (
              p.x0 < q.x1 + 0.06 &&
              q.x0 < p.x1 + 0.06 &&
              p.z0 < q.z1 + 0.06 &&
              q.z0 < p.z1 + 0.06 &&
              p.y0 < q.y1 + 0.3 &&
              q.y0 < p.y1 + 0.3
            ) {
              pai[raiz(i)] = raiz(j)
            }
          }
          l.push(i)
        }
      }
    })
    const grupos = new Map<number, Peca3[]>()
    P.forEach((p, i) => {
      const k = raiz(i)
      const l = grupos.get(k)
      if (l) {
        l.push(p)
      } else {
        grupos.set(k, [p])
      }
    })
    const todos = [...grupos.values()].map((l) => {
      const x0 = Math.min(...l.map((p) => p.x0))
      const x1 = Math.max(...l.map((p) => p.x1))
      const z0 = Math.min(...l.map((p) => p.z0))
      const z1 = Math.max(...l.map((p) => p.z1))
      const x = (x0 + x1) / 2
      const zz = (z0 + z1) / 2
      return {
        l,
        x,
        zz,
        comprido: Math.max(x1 - x0, z1 - z0) > 16,
        h: limita(Math.max(...l.map((p) => p.y1)) - Math.max(AGUA, relevo(x, zz)) + 0.7, 1, 15),
      }
    })
    lu.cedo = Math.min(lu.cedo, ...todos.map((q) => longeDe(lu, q.x, q.zz)))
    for (const q of todos) {
      for (const p of q.l) {
        const h = Math.max(1, Math.round(q.h))
        const r0 = q.comprido ? Math.round(longeDe(lu, (p.x0 + p.x1) / 2, (p.z0 + p.z1) / 2) / 4) * 4 : longeDe(lu, q.x, q.zz)
        p.h = h
        p.n = brotoDe(lu, horaDe(lu, r0), h)
      }
    }
  }

  const planta = (o: THREE.Object3D, n: number, h: number) =>
    o.traverse((q) => {
      if (!(q as THREE.Mesh).geometry || q.userData.nasce) {
        return
      }
      let y = 0
      q.onBeforeRender = () => {
        y = (1 - brotoK(n)) * h
        if (y) {
          q.matrixWorld.elements[13] -= y
        }
      }
      q.onAfterRender = () => {
        if (y) {
          q.matrixWorld.elements[13] += y
        }
      }
    })

  const semear = function* (): Generator<void, void> {
    for (const lu of passeio.lugares) {
      agrupa(lu)
      if (lu.livre) {
        continue
      }
      lu.g.updateMatrixWorld(true)
      const solto = !lu.g.userData.lugar
      const itens: { o: THREE.Object3D; r: number; h: number }[] = []
      for (const o of solto ? [lu.g] : lu.g.children) {
        if (o.userData.nasce) {
          continue
        }
        caixaP.makeEmpty()
        o.traverse((q) => {
          const g = (q as THREE.Mesh).geometry
          if (!g || (solto && q === o)) {
            return
          }
          if (!g.boundingBox) {
            g.computeBoundingBox()
          }
          if (!g.boundingBox!.isEmpty()) {
            caixaP.union(new THREE.Box3().copy(g.boundingBox!).applyMatrix4(q.matrixWorld))
          }
        })
        if (caixaP.isEmpty()) {
          continue
        }
        const x = (caixaP.min.x + caixaP.max.x) / 2
        const zz = (caixaP.min.z + caixaP.max.z) / 2
        const h = limita(caixaP.max.y - Math.max(AGUA, relevo(x, zz)) + 0.7, 1.3, 15)
        itens.push({ o, r: longeDe(lu, x, zz), h })
        yield
      }
      if (lu.cedo > 1e8) {
        lu.cedo = Math.min(1e8, ...itens.map((q) => q.r))
      }
      for (const q of itens) {
        planta(q.o, brotoDe(lu, horaDe(lu, q.r), q.h), Math.max(1, Math.round(q.h)))
      }
      yield
    }
  }

  return {
    emCreditos,
    AGUA,
    CAIS,
    DECK,
    passarela,
    latPasso,
    M4,
    V3,
    matriz,
    cheio,
    quadradinho,
    bichoAli,
    ocupa,
    livre,
    reserva,
    vago,
    marcos,
    marcoDe,
    medida,
    broto,
    agrupa,
    semear,
  }
}

export type Plantio = Entrega<typeof montaPlantio>
