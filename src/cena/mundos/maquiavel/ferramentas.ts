import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base, Entrega } from "../../contexto"
import type { Punhado } from "../../tipos"

export function* montaFerramentasMaquiavel(cenario: Base & Materiais & Pecas & Plantio & Ferramentas & Esculturas) {
  const { poe, extruda, matriz, tinge, guardaGeo, caixaGeo, escuro, escuroL, funde, loft } = cenario

  const parede: (readonly [string, string])[] = [
    ["#efd9b4", "#9a774f"],
    ["#e8b98a", "#8a5233"],
    ["#e3c7a4", "#8c6a4d"],
    ["#d99c78", "#7a3f2c"],
  ]
  const barro = tinge("#cf6f4a", "#6b2a20")
  const serena = tinge("#a9b0a6", "#4d5653")
  const madeiraM = tinge("#9a6a48", "#462a22")
  const panosM: [string, string][] = [
    ["#b8433c", "#561623"],
    ["#3f6f8f", "#1b3350"],
    ["#d8a548", "#7f501f"],
    ["#5f8a5e", "#274434"],
    ["#8a5a94", "#3c2450"],
    ["#efe2c6", "#9c8464"],
  ]

  const naVia = (dd: number, l: number, y: number, ry = 0, e: number | [number, number, number] = 1) => {
    const p = lugar(dd, l, y)
    return matriz(p.x, p.y, p.z, giro(dd) + ry, e)
  }

  const vaoG = (larg: number, alto: number, r0: number, sobe: number, esp: number) => {
    const f = new THREE.Shape()
    f.moveTo(-larg / 2, 0)
    f.lineTo(-larg / 2, alto)
    f.lineTo(larg / 2, alto)
    f.lineTo(larg / 2, 0)
    f.lineTo(r0, 0)
    for (let k = 0; k <= 18; k++) {
      const a = (k / 18) * Math.PI
      f.lineTo(Math.cos(a) * r0, Math.sin(a) * sobe)
    }
    f.lineTo(-larg / 2, 0)
    f.closePath()
    return guardaGeo(extruda(f, esp))
  }

  const telhadoQ = (w: number, p: number, h: number) => {
    const l: [THREE.BufferGeometry, THREE.Matrix4?][] = []
    const c = Math.hypot(p / 2 + 0.35, h)
    const a = Math.atan2(h, p / 2 + 0.35)
    for (const s of [-1, 1]) {
      l.push([caixaGeo(w + 0.5, 0.12, c), matriz(0, h / 2, s * (p / 4 + 0.17), 0, 1, s * a)])
      for (let x = -w / 2; x <= w / 2 + 0.01; x += 0.55) {
        l.push([
          guardaGeo(new THREE.CylinderGeometry(0.07, 0.07, c, 5, 1, true).rotateX(Math.PI / 2)),
          matriz(x, h / 2 + 0.07, s * (p / 4 + 0.17), 0, 1, s * a),
        ])
      }
    }
    const t3 = new THREE.Shape()
    t3.moveTo(-p / 2, 0)
    t3.lineTo(p / 2, 0)
    t3.lineTo(0, h)
    t3.closePath()
    for (const s of [-1, 1]) {
      l.push([guardaGeo(extruda(t3, 0.12).rotateY(Math.PI / 2)), matriz(s * (w / 2 - 0.06), 0, 0)])
    }
    return funde(l)
  }

  const janG = caixaGeo(0.62, 1.05, 0.08)
  const folhaJ = caixaGeo(0.32, 1.1, 0.07)
  const peitoril = caixaGeo(0.95, 0.12, 0.24)

  const casaQ = (
    Pa: Punhado,
    Te: Punhado,
    Ma: Punhado,
    Lz: Punhado,
    B: THREE.Matrix4,
    w: number,
    h: number,
    p: number,
    teto: THREE.BufferGeometry,
    acende: (k: number) => number,
    porta1 = true,
  ) => {
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    Pa.por(caixaGeo(w, h, p), c(0, h / 2 - 0.2, 0))
    Pa.por(caixaGeo(w + 0.24, 0.16, p + 0.24), c(0, h - 0.24, 0))
    Te.por(teto, c(0, h - 0.18, 0))
    let k = 0
    for (let y = porta1 ? 3.4 : 1.4; y < h - 0.8; y += 1.9) {
      for (let x = -w / 2 + 0.95; x < w / 2 - 0.5; x += 1.45, k++) {
        Lz.por(janG, c(x, y, p / 2 + 0.02), { d: acende(k) })
        Pa.por(peitoril, c(x, y - 0.6, p / 2 + 0.08))
        for (const s of [-1, 1]) {
          Ma.por(folhaJ, c(x + s * 0.5, y, p / 2 + 0.05))
        }
      }
    }
    if (porta1) {
      Ma.por(caixaGeo(1.05, 2.1, 0.1), c(-w / 5, 0.95, p / 2 + 0.04))
      Pa.por(caixaGeo(1.4, 0.18, 0.2), c(-w / 5, 2.1, p / 2 + 0.08))
    }
  }

  const canideo = (
    g: THREE.Group,
    pelo: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial],
    claro2: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial],
    bota: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial],
    e: number,
    quem: string,
  ) => {
    const o = new THREE.Group()
    const corpo = new THREE.Group()
    const vira1 = (q: THREE.BufferGeometry) => guardaGeo(q.clone().rotateY(Math.PI / 2))
    const bota1 = (
      q: THREE.BufferGeometry,
      [m, l]: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial],
      pai: THREE.Object3D = corpo,
    ) => {
      const x = poe(vira1(q), m, l, 85)
      pai.add(x)
      return x
    }
    bota1(
      loft(
        [
          [-0.46, 0.56, 0.05],
          [-0.38, 0.57, 0.135, 0.115],
          [-0.1, 0.55, 0.15, 0.12],
          [0.2, 0.57, 0.165, 0.125],
          [0.36, 0.64, 0.13, 0.1],
          [0.44, 0.72, 0.05],
        ],
        12,
      ),
      pelo,
    )
    bota1(
      loft(
        [
          [0.28, 0.64, 0.1],
          [0.44, 0.8, 0.1, 0.09],
          [0.56, 0.86, 0.12, 0.115],
          [0.67, 0.83, 0.085, 0.08],
          [0.84, 0.77, 0.036, 0.034],
          [0.89, 0.76, 0.01],
        ],
        12,
      ),
      pelo,
    )
    bota1(
      loft(
        [
          [0.3, 0.53, 0.06],
          [0.42, 0.64, 0.085, 0.075],
          [0.55, 0.76, 0.07],
          [0.76, 0.755, 0.026],
        ],
        10,
      ),
      claro2,
    )
    for (const s of [-1, 1]) {
      const or = poe(guardaGeo(new THREE.ConeGeometry(0.06, 0.19, 8).scale(1, 1, 0.5)), ...pelo, 85)
      or.position.set(s * 0.075, 1.03, -0.53)
      or.rotation.z = -s * 0.16
      corpo.add(or)
      const ol = poe(guardaGeo(new THREE.SphereGeometry(0.017, 8, 6)), escuro, escuroL, 90)
      ol.position.set(s * 0.066, 0.885, -0.665)
      corpo.add(ol)
    }
    const nz = poe(guardaGeo(new THREE.SphereGeometry(0.026, 9, 7)), escuro, escuroL, 90)
    nz.position.set(0, 0.772, -0.89)
    corpo.add(nz)
    const rabo = new THREE.Group()
    rabo.position.set(0, 0.6, 0.42)
    bota1(
      loft(
        [
          [0, 0, 0.045],
          [-0.2, 0.02, 0.095],
          [-0.48, -0.06, 0.13],
          [-0.68, -0.1, 0.1],
        ],
        10,
      ),
      pelo,
      rabo,
    )
    bota1(
      loft(
        [
          [-0.64, -0.095, 0.105],
          [-0.78, -0.12, 0.075],
          [-0.92, -0.13, 0.008],
        ],
        10,
      ),
      claro2,
      rabo,
    )
    corpo.add(rabo)
    const pernas = [
      [-0.09, -0.27],
      [0.09, -0.27],
      [-0.09, 0.33],
      [0.09, 0.33],
    ].map(([x, zz]) => {
      const q = new THREE.Group()
      q.position.set(x, 0.53, zz)
      bota1(
        loft(
          [
            [0, 0.04, 0.075],
            [-0.01, -0.14, 0.05],
            [0.01, -0.3, 0.034],
          ],
          8,
        ),
        pelo,
        q,
      )
      bota1(
        loft(
          [
            [0.005, -0.27, 0.037],
            [0.0, -0.42, 0.028],
            [0.03, -0.505, 0.034],
            [0.08, -0.515, 0.01],
          ],
          8,
        ),
        bota,
        q,
      )
      corpo.add(q)
      return q
    })
    o.add(corpo)
    o.scale.setScalar(e)
    o.userData.quem = quem
    g.add(o)
    return {
      o,
      corpo,
      move: (fase: number, k: number, t: number) => {
        pernas.forEach((q, i) => (q.rotation.x = 0.6 * k * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI))))
        rabo.rotation.set(0.12 * Math.sin(fase * 2) * k + 0.1, 0.28 * Math.sin(t * 1.3), 0)
        corpo.position.y = 0.025 * k * Math.abs(Math.sin(fase))
      },
    }
  }

  yield
  return { parede, barro, serena, madeiraM, panosM, naVia, vaoG, telhadoQ, casaQ, canideo }
}

export type FerramentasMaquiavel = Entrega<typeof montaFerramentasMaquiavel>
