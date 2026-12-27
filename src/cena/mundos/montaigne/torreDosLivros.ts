import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMontaigne } from "./ferramentas"

export function* montaTorreDosLivros(
  cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Letreiros & FerramentasMontaigne,
) {
  const {
    passeio,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    luzM,
    escuro,
    escuroL,
    caixaGeo,
    fixa,
    guardaGeo,
    noChao,
    vivos,
    acasoPlantas,
    galho,
    escrito,
    tons6,
    novaGata,
  } = cenario
  const g = lugarNovo(30, 128)
  const Ma = punhado(...tinge("#a9774f", "#4d2c22"))
  const Li = tons6.map(([a, b]) => punhado(...tinge(a, b)))
  const Pg = punhado(...tinge("#f6ead0", "#b89a70"))
  const Lz = punhado(luzM, null)
  const Es = punhado(escuro, escuroL)
  const livro = [0.15, 0.2, 0.27].flatMap((w) => [0.72, 0.86].map((h) => caixaGeo(w, h, 0.5)))
  const deitado = caixaGeo(0.5, 0.17, 0.72)
  const mont = caixaGeo(0.2, 8.6, 0.8)
  const tab = caixaGeo(3.9, 0.12, 0.8)
  const fundo = caixaGeo(3.9, 8.6, 0.1)

  for (const s of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const dd = 56.5 + i * 4.05
      const B = fixa(dd, s * 5.3, 0, (-s * Math.PI) / 2)
      const em = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
      B.elements[13] = -0.05
      Ma.por(mont, em(-1.98, 4.3, 0))
      Ma.por(fundo, em(0, 4.3, -0.42))
      Ma.por(caixaGeo(4.2, 0.34, 1), em(0, 8.7, 0))
      for (let a = 0; a < 7; a++) {
        Ma.por(tab, em(0, 0.12 + a * 1.24, 0))
        for (let x = -1.72; x < 1.75;) {
          const k = Math.floor(acasoPlantas() * 6)
          const w = [0.15, 0.2, 0.27][k >> 1]
          if (acasoPlantas() < 0.1) {
            x += 0.34
            continue
          }
          if (acasoPlantas() < 0.05 && x < 1.2) {
            for (let q = 0; q < 3; q++) {
              Li[(k + q) % 6].por(
                deitado,
                em(x + 0.35, 0.28 + a * 1.24 + q * 0.18, 0.05, Math.PI / 2 + (acasoPlantas() - 0.5) * 0.3),
              )
            }
            x += 0.82
            continue
          }
          const h = k % 2 ? 0.86 : 0.72
          Li[Math.floor(acasoPlantas() * 6)].por(
            livro[k],
            em(x + w / 2, 0.19 + a * 1.24 + h / 2, 0.06 + acasoPlantas() * 0.1, 0, 1, 0, acasoPlantas() < 0.12 ? -0.13 : 0),
          )
          x += w + 0.015
        }
      }
      if (i % 4 === 3) {
        yield
      }
    }
  }

  ;[
    "que sei eu?",
    "escrevo como falo",
    "que sei eu?",
    "escrevo como falo",
    "que sei eu?",
    "escrevo como falo",
    "que sei eu?",
  ].forEach((texto, i) => {
    const B = fixa(60 + i * 6.6, 0, 0)
    B.elements[13] = 0
    Ma.por(caixaGeo(11.4, 0.62, 0.5), B.clone().multiply(matriz(0, 8.2, 0)))
    for (const x of [-4.4, 4.4]) {
      Ma.por(caixaGeo(0.24, 1.7, 0.3), B.clone().multiply(matriz(x, 7.35, 0, 0, 1, 0, Math.sign(x) * 0.75)))
    }
    const f = escrito(texto, 0.5, "#f2dcae")
    f.applyMatrix4(B.clone().multiply(matriz(0, 7.95, 0.27)))
    g.add(f)
  })

  const vela = guardaGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.26, 7))
  const chama = guardaGeo(new THREE.SphereGeometry(0.075, 8, 8).scale(1, 1.8, 1))
  const aro = guardaGeo(new THREE.TorusGeometry(0.85, 0.05, 7, 30).rotateX(Math.PI / 2))

  for (const dd of [63.3, 76.5, 89.7]) {
    const B = fixa(dd, 0, 0)
    B.elements[13] = 5.6
    Es.por(aro, B, { angulo: 80 })
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2
      const M = B.clone().multiply(matriz(Math.cos(a) * 0.85, 0.16, Math.sin(a) * 0.85))
      Pg.por(vela, M, { angulo: 90 })
      Lz.por(chama, M.clone().multiply(matriz(0, 0.24, 0)), { d: -(dd - 9 - k * 0.5) })
    }
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2
      galho(
        Es,
        new V3(Math.cos(a) * 0.85, 0, Math.sin(a) * 0.85).applyMatrix4(B),
        new V3(0, 2.4, 0).applyMatrix4(B),
        0.018,
        0.018,
      )
    }
  }

  for (const [dd, s] of [
    [70, 1],
    [86, -1],
  ]) {
    const B = fixa(dd, s * 4.2, 0, (-s * Math.PI) / 2)
    for (const x of [-0.34, 0.34]) {
      Ma.por(caixaGeo(0.09, 6, 0.09), B.clone().multiply(matriz(x, 2.9, 0, 0, 1, -0.15)))
    }
    for (let k = 0; k < 9; k++) {
      Ma.por(caixaGeo(0.7, 0.07, 0.09), B.clone().multiply(matriz(0, 0.45 + k * 0.6, 0.37 - k * 0.09)))
    }
  }
  const folhaL = guardaGeo(new THREE.PlaneGeometry(0.42, 0.56, 6, 1).rotateX(-Math.PI / 2))
  {
    const p = folhaL.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      p.setY(i, 0.07 * Math.sin((p.getX(i) / 0.42 + 0.5) * Math.PI))
    }
    folhaL.computeVertexNormals()
  }

  for (const [dd, l] of [
    [66, -3.7],
    [93, 3.7],
  ]) {
    const B = fixa(dd, l, 0, l > 0 ? -0.35 : 0.35)
    Ma.por(caixaGeo(1.5, 0.1, 0.9), B.clone().multiply(matriz(0, 0.95, 0)))
    for (const x of [-0.65, 0.65]) {
      for (const zz of [-0.36, 0.36]) {
        Ma.por(caixaGeo(0.09, 0.95, 0.09), B.clone().multiply(matriz(x, 0.47, zz)))
      }
    }
    Li[0].por(caixaGeo(0.94, 0.05, 0.62), B.clone().multiply(matriz(0, 1.03, 0.05)))
    for (const s of [-1, 1]) {
      Pg.por(folhaL, B.clone().multiply(matriz(s * 0.21, 1.06, 0.05)), { angulo: 60 })
    }
    Pg.por(vela, B.clone().multiply(matriz(0.58, 1.13, -0.22)), { angulo: 90 })
    Lz.por(chama, B.clone().multiply(matriz(0.58, 1.36, -0.22)), { d: 9999 })
  }

  for (const [dd, l, n] of [
    [61.5, 3.6, 5],
    [73, -3.5, 7],
    [82, 3.5, 6],
    [96, -3.6, 8],
    [99.5, 3.6, 4],
  ]) {
    const B = fixa(dd, l, 0)
    for (let k = 0; k < n; k++) {
      Li[(k + Math.round(dd)) % 6].por(
        caixaGeo(0.72, 0.19, 0.95),
        B.clone().multiply(matriz((acasoPlantas() - 0.5) * 0.14, 0.1 + k * 0.195, 0, (acasoPlantas() - 0.5) * 0.7)),
      )
    }
  }
  Ma.fecha(g)
  yield
  for (const k of Li) {
    k.fecha(g)
  }
  yield
  Pg.fecha(g)
  Lz.fecha(g)
  Es.fecha(g)
  const gata = novaGata(1.05)
  const p0 = noChao(82, 3.5)
  gata.o.position.set(p0.x, p0.y + 1.18, p0.z)
  gata.o.rotation.y = giro(82) + 2.4
  gata.o.userData.quem = "gata"
  g.add(gata.o)
  vivos.push((t, dt) => {
    if (g.visible) {
      gata.olha(passeio.andante.position, t, dt)
    }
  })
  yield
}
