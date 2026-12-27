import * as THREE from "three"
import { VOLTA_D, VOLTA_G, VOLTA_N, VOLTA_R, giro, naVolta, trilhoX } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { LivroAberto } from "../../base/livro"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function montaVolta(
  cenario: Base & Terreno & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & LivroAberto & LuzDosCreditos,
) {
  const {
    passeio,
    relevo,
    cam,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    vivos,
    tingeF,
    rubro,
    rubroL,
    papelC,
    papelCL,
    livroAoVento,
    luzB2,
  } = cenario
  const balu = new THREE.Group()
  const FAIXAS: [string, string][] = [
    ["#fbf6ea", "#a8a196"],
    ["#a9adb1", "#4d5258"],
    ["#f6cf5a", "#a8741f"],
    ["#f08a3c", "#a34a1c"],
  ]
  const CAIXA = { d: 368.4, l: 3 }

  const g = lugarNovo(286, 392)
  const fv0 = (v: number, l: number, y: number, ry = 0, e: number | [number, number, number] = 1) => {
    const p = naVolta(v, l, 0)
    return matriz(p.x, Math.max(0, relevo(p.x, p.z)) + y, p.z, giro(VOLTA_D) - v / VOLTA_R + ry, e)
  }
  const fv = (v: number, ...a: [number, number, number?, (number | [number, number, number])?]) =>
    fv0(v > 26 ? v + VOLTA_N : v, ...a)

  const azul = punhado(...tinge("#7fa8c4", "#2b5474"))
  const cla = punhado(...tinge("#f1ead8", "#a59c8e"))
  const ocre = punhado(...tinge("#e0b26e", "#91592f"))
  const Ru = punhado(rubro, rubroL)
  const Es = punhado(escuro, escuroL)
  const Ma = punhado(...tinge("#b98357", "#5f3725"))
  const Ve = punhado(...tinge("#8fb086", "#36583f"))
  const Li = punhado(...tinge("#a48fc0", "#4a3a6e"))
  const Lz = punhado(luzB2, null)
  const Pa = punhado(papelC, papelCL)
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#e58e7c", "#8f3448"), null, true)
  const C2 = punhado(tingeF("#8fc0b4", "#356a68"), null, true)
  const C3 = punhado(tingeF("#f0c877", "#a9663a"), null, true)
  const C4 = punhado(tingeF("#f3b9c4", "#b0607c"), null, true)
  const C5 = punhado(tingeF("#fbdfe0", "#c98a9c"), null, true)

  const abreLivro = (M: THREE.Matrix4) => livroAoVento(g, M, rubro, rubroL, (r) => (passeio.rajada = r))

  const mantaAoVento = (M: THREE.Matrix4) => {
    const [m, l] = tinge("#a48fc0", "#4a3a6e")
    const geo = guardaGeo(new THREE.PlaneGeometry(0.9, 0.52, 14, 10))
    const p = geo.attributes.position as THREE.BufferAttribute
    const o = new THREE.Mesh(geo, m)
    const fio = guardaGeo(new THREE.BufferGeometry())
    const fp = new THREE.BufferAttribute(new Float32Array(34 * 2 * 3), 3)
    const c0 = new V3()
    M.decompose(o.position, o.quaternion, o.scale)
    geo.boundingSphere = new THREE.Sphere(new V3(0, -0.25, 0), 0.8)
    fio.setAttribute("position", fp)
    fio.boundingSphere = geo.boundingSphere
    o.add(new THREE.LineSegments(fio, l))
    g.add(o)
    const beira = [
      ...Array.from({ length: 11 }, (_, j) => j * 15),
      ...Array.from({ length: 14 }, (_, i) => 151 + i),
      ...Array.from({ length: 10 }, (_, j) => (9 - j) * 15 + 14),
    ]
    let ja = false
    vivos.push((t2, dt) => {
      if (!g.visible || (ja && o.getWorldPosition(c0).distanceTo(cam.position) > 34)) {
        return
      }
      ja = true
      for (let j = 0; j <= 10; j++) {
        for (let i = 0; i <= 14; i++) {
          const v0 = j / 10
          const x = i / 14 - 0.5
          const f = dt ? 1 : 0
          p.setXYZ(
            j * 15 + i,
            x * 0.9 + 0.012 * v0 * f * Math.sin(t2 * 1.7 + v0 * 3),
            -v0 * 0.52 + passeio.rajada * 0.09 * v0 * v0,
            0.012 +
              v0 * 0.03 * Math.sin(x * 15 + 0.7) +
              v0 * v0 * (passeio.rajada * 0.26 + f * (0.015 + 0.05 * passeio.rajada) * Math.sin(t2 * 4.2 - v0 * 4 + x * 5)),
          )
        }
      }
      p.needsUpdate = true
      geo.computeVertexNormals()
      for (let k = 0; k < beira.length - 1; k++) {
        for (const h of [0, 1]) {
          const q = beira[k + h]
          fp.setXYZ(k * 2 + h, p.getX(q), p.getY(q), p.getZ(q) + 0.003)
        }
      }
      fp.needsUpdate = true
    })
  }

  const seixo = guardaGeo(new THREE.SphereGeometry(0.2, 10, 7).scale(1.2, 0.55, 1))
  const haste = guardaGeo(new THREE.CylinderGeometry(0.03, 0.045, 1.2, 7))

  for (let k = 0; k < 150; k++) {
    const v = 3 + k * 1.24
    if (v > VOLTA_G - 4) {
      break
    }
    for (const s of [-1, 1]) {
      if (Math.abs(VOLTA_R * (1 - Math.cos(v / VOLTA_R)) + s * 2.05) > 1.3 || (v > 25 && v < VOLTA_G - 25)) {
        const p = naVolta(v + (s > 0 ? 0.4 : 0), s * 2.05, 0)
        if (-p.z > 361 && -p.z < 392 && Math.abs(p.x - trilhoX(-p.z)) < 3) {
          continue
        }
        ;[cla, azul, ocre, cla][(k + (s > 0 ? 2 : 0)) % 4].por(seixo, fv0(v + (s > 0 ? 0.4 : 0), s * 2.05, 0.02, k), {
          angulo: 90,
        })
      }
    }
  }

  for (let k = 0; k < 11; k++) {
    const b = fv0(18.6 + k * 13.4, k ? -2.7 : 2.7, 0)
    Es.por(haste, b.clone().multiply(matriz(0, 0.6, 0)), { angulo: 60 })
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.19, 14, 11)), b.clone().multiply(matriz(0, 1.35, 0)), { angulo: 90 })
  }
  return {
    balu,
    FAIXAS,
    CAIXA,
    g,
    fv0,
    fv,
    azul,
    cla,
    ocre,
    Ru,
    Es,
    Ma,
    Ve,
    Li,
    Lz,
    Pa,
    T,
    C1,
    C2,
    C3,
    C4,
    C5,
    abreLivro,
    mantaAoVento,
  }
}

export type Volta = ReturnType<typeof montaVolta>
