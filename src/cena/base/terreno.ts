import * as THREE from "three"
import {
  relevoConfucio,
  relevoCreditos,
  relevoKant,
  relevoMaquiavel,
  relevoMontaigne,
  relevoNietzsche,
  relevoPlatao,
  relevoSartre,
  relevoSchopenhauer,
} from "../../caminho/relevo"
import { lugar } from "../../caminho/trilho"
import type { Base } from "../contexto"
import { TRAJETO } from "../motor"
import { CENA, MUNDOS } from "../../pensadores/mundos"
import { PORTAIS } from "../../pensadores/portais"
import { faixa, limita, mix } from "../../util/conta"
import { poeNoLugar } from "../../util/leveza"

export function montaTerreno(cenario: Base) {
  const { mundo, site } = cenario
  const { raiz, tela, motor } = site
  const { FRASES, OCULTOS, ACHADOS, TONS, ini: INI, escuro: noEscuro } = MUNDOS[mundo]
  const raizEl = raiz.current!
  const cv = tela.current!
  const base = motor.current!
  const renderizador = base.R
  const porta = INI && mundo !== "creditos" ? INI + TRAJETO : INI
  const platao = mundo === "platao"
  const outro = mundo !== "kant"
  const ambiente = CENA[mundo]
  const relevo0 = {
    kant: relevoKant,
    platao: relevoPlatao,
    nietzsche: relevoNietzsche,
    sartre: relevoSartre,
    montaigne: relevoMontaigne,
    schopenhauer: relevoSchopenhauer,
    confucio: relevoConfucio,
    maquiavel: relevoMaquiavel,
    creditos: relevoCreditos,
  }[mundo]

  const subidas = outro
    ? []
    : ["confucio", "maquiavel"].map((id) => {
        const k = PORTAIS.find((p) => p.id === id)!
        const e = innerWidth < innerHeight ? 1 : 0
        const p = lugar(k.d[e], k.lado[e], 0)
        const ry = -Math.atan2(p.x, 60) * 0.8
        const nx = Math.sin(ry)
        const nz = Math.cos(ry)
        const n = e ? 9 : 15
        const vao = 0.6
        const sobe = e ? 0.17 : 0.18
        const topo = e ? 1.5 : 2.4
        const pe = topo + n * vao
        const larg = e ? 2.3 : 3.6

        const a = [0, -39]
        const b = [p.x + nx * (pe + 1.4), p.z + nz * (pe + 1.4)]
        return { id, x: p.x, z: p.z, ry, nx, nz, n, vao, sobe, topo, pe, larg, a, b, alto: n * sobe, base: 0.1, e }
      })

  type Subida = (typeof subidas)[number]
  const noEixo = (q: Subida, x: number, z: number) => {
    const dx = x - q.x
    const dz = z - q.z
    return [dx * q.nx + dz * q.nz, dx * q.nz - dz * q.nx]
  }

  const relevo = outro
    ? relevo0
    : (x: number, z: number) => {
        let y = relevo0(x, z)
        if (z > -8 || z < -84 || Math.abs(x) < 4) {
          return y
        }
        for (const q of subidas) {
          if (x * q.x < 0) {
            continue
          }
          if (!q.e) {
            const fx = q.x + q.nx * q.pe
            const fz = q.z + q.nz * q.pe
            const v = limita((x * fx + z * fz) / (fx * fx + fz * fz))
            const fora = Math.hypot(x - fx * v, z - fz * v)
            const teto = Math.max(0.02, 2.5 * (1 - v) - 0.3)
            if (y > teto) {
              y = mix(y, teto, 1 - faixa(fora, 0.8 + q.larg * 0.6 * v, 7))
            }
          }
          const ux = q.b[0] - q.a[0]
          const uz = q.b[1] - q.a[1]
          const u = limita(((x - q.a[0]) * ux + (z - q.a[1]) * uz) / (ux * ux + uz * uz))
          const longe = Math.hypot(x - q.a[0] - ux * u, z - q.a[1] - uz * u)
          y = mix(y, 0.08, (1 - faixa(longe, 2, 9)) * faixa(Math.abs(x), 4, 9))
          const [w, l] = noEixo(q, x, z)
          const s = limita((q.pe - w) / (q.n * q.vao))
          const abre = 1 - faixa(w, q.topo, q.topo + 4)
          y = mix(
            y,
            q.base + q.alto * s - 0.05 - 0.2 * faixa(s, 0, 0.08) * (1 - faixa(s, 0.92, 1)),
            (1 - faixa(Math.abs(l), mix(q.larg * 0.62, q.e ? 3.4 : 7.6, abre), mix(q.larg * 0.62 + 5, q.e ? 9 : 15, abre))) *
              (1 - faixa(w, q.pe + 1, q.pe + 6)) *
              (1 - faixa(-w, 5, 15)),
          )
        }
        return y
      }

  const degrau = (x: number, z: number) => {
    for (const q of subidas) {
      const [w, l] = noEixo(q, x, z)
      const s = (q.pe - w) / q.vao
      if (Math.abs(l) > q.larg / 2 + 0.2 || s < -0.5 || w < q.topo - 1) {
        continue
      }
      const i = Math.floor(s)
      return q.base + q.sobe * limita(i + 1 + faixa(s - i, 0.5, 1), 0, q.n) + 0.02
    }
    return -9
  }

  const calmo = matchMedia("(prefers-reduced-motion: reduce)")
  const cena = new THREE.Scene()
  cena.updateMatrixWorld = (forca) => poeNoLugar(cena, forca)
  const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 420)
  const lixo: { dispose(): void }[] = []
  return {
    FRASES,
    OCULTOS,
    ACHADOS,
    TONS,
    INI,
    noEscuro,
    raizEl,
    cv,
    base,
    renderizador,
    porta,
    platao,
    outro,
    ambiente,
    subidas,
    relevo,
    degrau,
    calmo,
    cena,
    cam,
    lixo,
  }
}

export type Terreno = ReturnType<typeof montaTerreno>
