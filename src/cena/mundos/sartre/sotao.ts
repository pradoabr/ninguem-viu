import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaSotao(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas) {
  const {
    extruda,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    fixa,
    noChao,
    guardaGeo,
    galho,
    acasoPlantas,
    papelC,
    papelCL,
    rubro,
    rubroL,
    ouro,
    ouroL,
    env,
  } = cenario
  const g = lugarNovo(84, 176)
  const Ta = punhado(...tinge("#c79a68", "#6a4330"))
  const Pa = punhado(...tinge("#dfd6bd", "#8d8a78"))
  const Mo = punhado(...tinge("#a3624f", "#4c2428"))
  const Ca = punhado(papelC, papelCL)
  const Se = punhado(rubro, rubroL)
  const Ou = punhado(ouro, ouroL)
  const Es = punhado(escuro, escuroL)
  const Fi = punhado(...tinge("#6f8f8a", "#2c4a4c"))
  for (let k = 0; k < 19; k++) {
    Ta.por(caixaGeo(8.6 - (k % 3) * 0.16, 0.1, 0.68), fixa(128.8 + k * 0.74, (k % 2 ? 1 : -1) * 0.06, 0.02))
  }
  for (const s of [-1, 1]) {
    for (const dd of [129.6, 132.6, 135.6, 138.6, 141.4]) {
      Pa.por(caixaGeo(0.16, 1.15, 3), fixa(dd, s * 4.45, 0.5))
    }
    for (const dd of [130, 134, 138, 141.6]) {
      const a = noChao(dd, s * 4.4, 0.4)
      const b = noChao(dd, s * 4, 2.6 + (dd > 137 ? 0.8 : 0))
      galho(Ta, a, b, 0.09, 0.07)
    }
  }

  {
    const s = new THREE.Shape()
    s.moveTo(-4.6, 0)
    s.lineTo(-4.6, 2.2)
    s.lineTo(0, 9.4)
    s.lineTo(4.6, 2.2)
    s.lineTo(4.6, 0)
    s.lineTo(1.7, 0)
    s.lineTo(1.7, 3.3)
    s.absarc(0, 3.3, 1.7, 0, Math.PI, false)
    s.lineTo(-1.7, 0)
    s.closePath()
    const h = new THREE.Path()
    h.absarc(0, 6.5, 0.72, 0, Math.PI * 2, true)
    s.holes.push(h)
    const M = fixa(143, 0, -0.05)
    Pa.por(guardaGeo(extruda(s, 0.24)), M)
    Ta.por(guardaGeo(new THREE.TorusGeometry(0.74, 0.09, 8, 30)), M.clone().multiply(matriz(0, 6.5, 0.14)), { angulo: 80 })
    for (const r1 of [0, Math.PI / 2]) {
      Ta.por(caixaGeo(1.44, 0.07, 0.07), M.clone().multiply(matriz(0, 6.5, 0.1, 0, 1, 0, r1)))
    }
    for (const q of [-1, 1]) {
      Ta.por(caixaGeo(8.7, 0.22, 0.6), M.clone().multiply(matriz(q * 2.36, 5.86, 0, 0, 1, 0, -q * 1.003)))
    }
  }

  const comoda = (dd: number, l: number, ry: number, abre: number[]) => {
    const b = fixa(dd, l, 0.07, ry)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Mo.por(caixaGeo(1.5, 1.7, 0.7), em(0, 0.85, 0))
    Mo.por(caixaGeo(1.66, 0.1, 0.84), em(0, 1.74, 0))
    abre.forEach((q, k) => {
      const y = 0.34 + k * 0.52
      Ta.por(caixaGeo(1.32, 0.42, 0.08 + q), em(0, y, 0.36 + q / 2))
      Ou.por(guardaGeo(new THREE.SphereGeometry(0.055, 10, 8)), em(0, y, 0.44 + q), { angulo: 90 })
      if (q > 0.2) {
        for (let i = 0; i < 4; i++) {
          env(Ca, i % 2 ? Se : null, em(-0.42 + i * 0.28, y + 0.24, 0.42 + q * 0.5, 0, 0.42, -0.25 + i * 0.12, (i - 1.5) * 0.14))
        }
      }
    })
  }

  comoda(132.2, -3.85, Math.PI / 2, [0, 0.42, 0.1])
  comoda(138.6, 3.85, -Math.PI / 2, [0.5, 0.05, 0.3])
  comoda(140.8, -3.85, Math.PI / 2, [0.12, 0.46, 0])

  for (const [dd, l, ry, ab] of [
    [136.4, -3.6, 1.2, 1],
    [130.4, 3.6, -1.9, 0],
  ]) {
    const b = fixa(dd, l, 0.07, ry, 1.15)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    const ta = guardaGeo(new THREE.CylinderGeometry(0.36, 0.36, 1.3, 18, 1, false, 0, Math.PI).rotateZ(Math.PI / 2))
    Fi.por(caixaGeo(1.3, 0.56, 0.72), em(0, 0.28, 0))
    for (const x of [-0.45, 0.45]) {
      Ou.por(caixaGeo(0.09, 0.6, 0.76), em(x, 0.29, 0))
    }
    Fi.por(ta, ab ? em(0, 0.62, -0.34, 0, 1, -1.35) : em(0, 0.56, 0, 0, 1, -Math.PI / 2 + Math.PI / 2))
    if (ab) {
      for (let i = 0; i < 9; i++) {
        env(
          Ca,
          i % 3 ? null : Se,
          em(
            (acasoPlantas() - 0.5) * 0.9,
            0.56 + i * 0.025,
            (acasoPlantas() - 0.5) * 0.4,
            acasoPlantas() * 3,
            0.42,
            -Math.PI / 2 + (acasoPlantas() - 0.5) * 0.5,
          ),
        )
      }
    }
  }

  for (let i = 0; i < 26; i++) {
    const dd = 130 + acasoPlantas() * 11.6
    const l = (i % 2 ? 1 : -1) * (1.5 + acasoPlantas() * 1.7)
    if (Math.hypot(dd - 134, l - 2.3) < 1) {
      continue
    }
    env(
      Ca,
      i % 4 ? null : Se,
      fixa(dd, l, 0.1 + i * 0.0012, acasoPlantas() * 6, 0.4).multiply(matriz(0, 0, 0, 0, 1, -Math.PI / 2)),
    )
  }
  for (const [dd, l, n] of [
    [134.4, -3.7, 6],
    [135, 3.9, 8],
    [133.2, 3.75, 4],
  ]) {
    for (let i = 0; i < n; i++) {
      env(
        Ca,
        i === n - 1 ? Se : null,
        fixa(dd, l, 0.1 + i * 0.05, 0.3 + (acasoPlantas() - 0.5) * 0.24, 0.62).multiply(matriz(0, 0, 0, 0, 1, -Math.PI / 2)),
      )
    }
  }
  for (const k of [Ta, Pa, Mo, Ca, Se, Ou, Es, Fi]) {
    k.fecha(g)
    yield
  }
}
