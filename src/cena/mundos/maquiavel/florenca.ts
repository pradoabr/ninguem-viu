import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import { mix } from "../../../util/conta"

export function* montaFlorenca(
  cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Agua & Moldes & FerramentasMaquiavel,
) {
  const {
    matriz,
    V3,
    AGUA,
    punhado,
    lugarNovo,
    luzM,
    tinge,
    caixaGeo,
    guardaGeo,
    galho,
    acasoPlantas,
    espelho,
    punhadoPedra,
    rocha,
    telhadoQ,
  } = cenario
  const g = lugarNovo(330, 460)
  const Lz = punhado(luzM, null)
  const Es = punhado(...tinge("#5b5680", "#1d1c3e"))
  const Cl = punhado(...tinge("#8a7f9c", "#2f2b4e"))
  const Pl = punhado(...tinge("#7d4a5c", "#2c1830"))
  const Cu = punhado(...tinge("#a85f58", "#3f1f33"))
  const P = punhadoPedra()
  espelho(g, 472, 0, 230, 134)

  const em = (dd: number, l: number, y: number, e: number | [number, number, number] = 1, ry = 0) => {
    const p = lugar(dd, l, y)
    return matriz(p.x, p.y, p.z, giro(410) + ry, e)
  }
  const jn = caixaGeo(0.32, 0.5, 0.08)
  const rf = guardaGeo(new THREE.PlaneGeometry(0.34, 2.8).rotateX(-Math.PI / 2))
  const acesa = (b: THREE.Matrix4, l: number, dd: number, x: number, y: number, zz: number, n: number, e = 1) => {
    const lz = n % 2 ? -(394 + ((n * 7) % 15)) : 397 + ((n * 5) % 12)
    Lz.por(jn, b.clone().multiply(matriz(x, y, zz, 0, e)), { d: lz })
  }

  {
    const b = em(470, -9, 0.1)
    const c = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    const perf = Array.from({ length: 13 }, (_, k) => {
      const u = k / 12
      return [5.7 * Math.pow(Math.cos((u * Math.PI) / 2), 0.62) + 0.7 * u, 7.4 * Math.sin((u * Math.PI) / 2)]
    })
    const cup = guardaGeo(
      new THREE.LatheGeometry(
        perf.map(([x, y]) => new THREE.Vector2(x, y)),
        8,
      ).rotateY(Math.PI / 8),
    )
    Es.por(guardaGeo(new THREE.CylinderGeometry(6, 6.3, 7.2, 8).rotateY(Math.PI / 8)), c(0, 3.6, 0))
    Cl.por(guardaGeo(new THREE.CylinderGeometry(6.3, 6.1, 0.5, 8).rotateY(Math.PI / 8)), c(0, 7.3, 0))
    Cu.por(cup, c(0, 7.5, 0), { angulo: 20 })
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8
      perf
        .slice(1)
        .forEach(([x, y], i) =>
          galho(
            Cl,
            new V3(Math.sin(a) * perf[i][0], 7.52 + perf[i][1], Math.cos(a) * perf[i][0]).applyMatrix4(b),
            new V3(Math.sin(a) * x, 7.52 + y, Math.cos(a) * x).applyMatrix4(b),
            0.16,
            0.16,
          ),
        )
    }
    Cl.por(guardaGeo(new THREE.CylinderGeometry(0.62, 0.8, 1.9, 8)), c(0, 15.7, 0))
    Cl.por(guardaGeo(new THREE.ConeGeometry(0.8, 1.7, 8)), c(0, 17.4, 0))
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.24, 12, 10)), c(0, 18.4, 0), { d: -399, angulo: 90 })
    Es.por(caixaGeo(13, 7, 6), c(-9, 3.5, 0.4))
    Pl.por(telhadoQ(13, 6, 1.7), c(-9, 7, 0.4))
    for (const x of [-3.6, 3.6]) {
      Es.por(guardaGeo(new THREE.CylinderGeometry(2.4, 2.6, 4.6, 8)), c(x, 2.3, 4.2))
      Cu.por(guardaGeo(new THREE.SphereGeometry(2.35, 8, 6, 0, 7, 0, Math.PI / 2)), c(x, 4.6, 4.2))
    }
    for (let k = 0; k < 3; k++) {
      const a = (k - 1) * 0.785
      Lz.por(
        guardaGeo(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 22).rotateX(Math.PI / 2)),
        c(Math.sin(a) * 5.75, 5.6, Math.cos(a) * 5.75, a),
        { d: -(396 + k * 4), angulo: 60 },
      )
    }
    for (let k = 0; k < 5; k++) {
      acesa(b, 0, 0, -13.6 + k * 2.3, 4.4, 3.45, k * 3 + 1, 1.5)
    }

    const q = em(472, -27, 0.1)
    const e1 = (...a: Parameters<typeof matriz>) => q.clone().multiply(matriz(...a))
    for (let k = 0; k < 4; k++) {
      Es.por(caixaGeo(3.2, 4.3, 3.2), e1(0, 2.15 + k * 4.4, 0))
      Cl.por(caixaGeo(3.6, 0.3, 3.6), e1(0, 4.4 + k * 4.4, 0))
      if (k) {
        for (const x of k === 3 ? [0] : [-0.6, 0.6]) {
          acesa(q, 0, 0, x, 2.1 + k * 4.4, 1.63, k * 4 + (x > 0 ? 1 : 3), 1.9)
        }
      }
    }
  }

  {
    const b = em(466, 15.5, 0.1)
    const c = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Es.por(caixaGeo(8.4, 8.4, 6), c(0, 4.2, 0))
    Es.por(caixaGeo(9.3, 1.3, 6.9), c(0, 8.9, 0))
    for (let k = 0; k < 8; k++) {
      for (const s of [-1, 1]) {
        Es.por(caixaGeo(0.72, 0.9, 0.3), c((k - 3.5) * 1.18, 10, s * 3.3))
      }
    }
    Es.por(caixaGeo(2.2, 9.4, 2.2), c(1.2, 14, 1.2))
    Es.por(caixaGeo(2.9, 1.1, 2.9), c(1.2, 19, 1.2))
    for (let k = 0; k < 4; k++) {
      for (const s of [-1, 1]) {
        Es.por(caixaGeo(0.44, 0.6, 0.22), c(1.2 + (k - 1.5) * 0.78, 19.85, 1.2 + s * 1.35))
      }
    }
    Pl.por(guardaGeo(new THREE.ConeGeometry(1.4, 2, 4).rotateY(Math.PI / 4)), c(1.2, 21.3, 1.2))
    Cl.por(guardaGeo(new THREE.CylinderGeometry(0.75, 0.75, 0.1, 26).rotateX(Math.PI / 2)), c(1.2, 15.6, 2.34), { angulo: 60 })
    for (let k = 0; k < 5; k++) {
      for (const y of [3.4, 6]) {
        acesa(b, 0, 0, (k - 2) * 1.55, y, 3.05, k * 3 + Math.round(y), 1.5)
      }
    }
    acesa(b, 0, 0, 1.2, 12.4, 2.35, 3, 1.4)
  }

  const c1 = caixaGeo(2.4, 1, 2)
  const t1 = telhadoQ(2.4, 2, 0.8)

  for (let i = 0; i < 34; i++) {
    const u = i / 33
    const l = mix(-52, 50, u) + (acasoPlantas() - 0.5) * 2
    const dd = 454 + acasoPlantas() * 5 - 8 * Math.pow(Math.abs(u - 0.5) * 2, 2)
    const e = 1.35 + acasoPlantas() * 0.8
    const h = 1.5 + acasoPlantas() * 1.7
    const b = em(dd, l, 0.1, e, (acasoPlantas() - 0.5) * 0.4)
    Es.por(c1, b.clone().multiply(matriz(0, h / 2, 0, 0, [1, h, 1])))
    Pl.por(t1, b.clone().multiply(matriz(0, h, 0)))
    for (const x of i % 3 ? [0.3] : [-0.6, 0.55]) {
      acesa(b, l, dd, x, h * 0.62, 1.02, i + (x < 0 ? 4 : 0))
    }
    const lz = i % 2 ? -(394 + ((i * 7) % 15)) : 397 + ((i * 5) % 12)
    const q = lugar(dd - 5.8, l, AGUA + 0.04)
    Lz.por(rf, matriz(q.x, q.y, q.z, giro(410), [e, 1, e]), { d: lz })
  }

  for (const [dd, l, e] of [
    [488, -48, 10],
    [494, -16, 8],
    [496, 24, 9],
    [486, 52, 11],
  ]) {
    const p = lugar(dd, l, -1.6)
    P.por(rocha[Math.round(e) % 3], matriz(p.x, p.y, p.z, e, [e * 2.8, e * 0.5, e]), { angulo: 48 })
  }
  for (const k of [Lz, Es, Cl, Pl, Cu, P]) {
    k.fecha(g)
    yield
  }
}
