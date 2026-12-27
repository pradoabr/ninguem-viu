import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"

export function* montaRua(cenario: Base & Terreno & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Bichos) {
  const {
    passeio,
    outro,
    calmo,
    pedra,
    traco,
    extruda,
    arcoForma,
    matriz,
    V3,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    mole,
    moleL,
    tinge,
    guardaGeo,
    caixaGeo,
    fixa,
    noChao,
    vivos,
    acasoPlantas,
    galho,
    borboleta,
    voador,
  } = cenario
  const g = lugarNovo(-1, 112)
  const P = punhado(pedra, traco)
  const E = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  const Va = punhado(mole, moleL, true)
  const [ru, ruL] = tinge("#d8655c", "#8a2f3c", true)
  const Vr = punhado(ru, ruL, true)
  const pano = new THREE.Shape()
  pano.moveTo(-0.42, 0)
  pano.lineTo(-0.42, 1.25)
  pano.absarc(0, 1.25, 0.42, Math.PI, 0, true)
  pano.lineTo(0.42, 0)
  pano.closePath()
  const vidro = guardaGeo(new THREE.ShapeGeometry(pano, 8))
  const moldura = extruda(arcoForma(1.2, 2, 0.84, 1.67, 0.16), 0.2)
  const portaCasa = extruda(arcoForma(2, 3.3, 1.3, 2.7, 0.14), 0.4)
  const peit = caixaGeo(1.4, 0.12, 0.34)
  const cruz = caixaGeo(0.05, 1.6, 0.05)
  const folha = caixaGeo(0.42, 1.3, 0.05)
  const lajeB = caixaGeo(2.6, 0.14, 0.9)
  const barra = caixaGeo(0.05, 0.8, 0.05)
  const corr = caixaGeo(2.6, 0.06, 0.06)
  const chamine = caixaGeo(0.6, 1.8, 0.6)
  const degrau = [caixaGeo(2.6, 0.2, 1.5), caixaGeo(2.2, 0.2, 1), caixaGeo(1.8, 0.2, 0.5)]
  const Az = punhado(...tinge("#7f9fb4", "#33536b"))
  const Vm = punhado(...tinge("#c9776a", "#74303a"))
  const fp = new THREE.Shape()
  fp.moveTo(-0.64, 0)
  fp.lineTo(-0.64, 2.05)
  fp.absarc(0, 2.05, 0.64, Math.PI, 0, true)
  fp.lineTo(0.64, 0)
  fp.closePath()
  const folhaPorta = guardaGeo(new THREE.ShapeGeometry(fp, 10))
  const almofada = caixaGeo(0.86, 0.75, 0.05)

  const janela = (M: THREE.Matrix4, dd: number, varanda = false, aberta = true) => {
    const em = (x: number, y: number, zz: number, ry = 0) => M.clone().multiply(matriz(x, y, zz, ry))
    Lz.por(vidro, em(0, 0, 0.03), { d: Math.max(1, dd - 13 - acasoPlantas() * 9) })
    P.por(moldura, em(0, -0.06, 0.06))
    E.por(cruz, em(0, 0.8, 0.07))
    P.por(peit, em(0, -0.1, 0.12))
    if (aberta) {
      for (const q of [-1, 1]) {
        E.por(folha, em(q * 0.82, 0.66, 0.16, q * -0.5))
      }
    }
    if (varanda) {
      P.por(lajeB, em(0, -0.3, 0.5))
      E.por(corr, em(0, 0.5, 0.92))
      for (let i = 0; i < 9; i++) {
        E.por(barra, em(-1.25 + i * 0.3125, 0.1, 0.92))
      }
    }
  }

  for (const lado of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const dd = 60 + i * 6.1 + (lado > 0 ? 1.4 : 0)
      const larg = 5 + acasoPlantas() * 0.7
      const prof = 5.4
      const alto = 6.4 + ((i * 5 + (lado > 0 ? 3 : 0)) % 4) * 1.9
      const bico = 2 + acasoPlantas() * 1.6
      const base = fixa(dd, lado * (9.2 + acasoPlantas() * 0.8), 0)
      base.elements[13] = -0.4
      const s = new THREE.Shape()
      s.moveTo(-prof / 2, 0)
      s.lineTo(-prof / 2, alto)
      s.lineTo(0, alto + bico)
      s.lineTo(prof / 2, alto)
      s.lineTo(prof / 2, 0)
      s.closePath()
      P.por(guardaGeo(extruda(s, larg)), base)
      const tl = new THREE.Shape()
      const b = prof / 2 + 0.35
      const q = (bico * b) / (prof / 2) - bico
      tl.moveTo(-b, alto - q)
      tl.lineTo(0, alto + bico)
      tl.lineTo(b, alto - q)
      tl.lineTo(b, alto - q + 0.3)
      tl.lineTo(0, alto + bico + 0.34)
      tl.lineTo(-b, alto - q + 0.3)
      tl.closePath()
      E.por(guardaGeo(extruda(tl, larg + 0.5)), base)
      P.por(chamine, base.clone().multiply(matriz(lado * 1.2, alto + bico * 0.8, -1)))
      const frente = base.clone().multiply(matriz(0, 0, larg / 2))
      const rua = base.clone().multiply(matriz((-lado * prof) / 2, 0, 0, (-lado * Math.PI) / 2))
      const andares = Math.floor((alto - 3.2) / 2.5)
      for (let a = 0; a <= andares; a++) {
        const y = a ? 1.5 + a * 2.6 : 1.4
        for (const x of [-1.35, 1.35]) {
          janela(frente.clone().multiply(matriz(x, y, 0)), dd, a > 0 && x < 0 && i % 3 === 1, acasoPlantas() > 0.3)
        }
        for (const x of [-1.3, 1.3]) {
          if (a || x > 0) {
            janela(rua.clone().multiply(matriz(x, y, 0)), dd, a === 1 && x > 0 && i % 2 === 0, acasoPlantas() > 0.4)
          }
        }
      }
      E.por(portaCasa, rua.clone().multiply(matriz(-1.3, 0.3, 0.1)))
      ;(i % 3 ? Az : Vm).por(folhaPorta, rua.clone().multiply(matriz(-1.3, 0.3, 0.06)))
      for (const y of [0.55, 1.55]) {
        ;(i % 3 ? Az : Vm).por(almofada, rua.clone().multiply(matriz(-1.3, 0.3 + y, 0.12)))
      }
      degrau.forEach((k, j) => P.por(k, rua.clone().multiply(matriz(-1.3, 0.4 + j * 0.16, 0.7 - j * 0.24))))
    }
  }

  const poste = guardaGeo(
    new THREE.LatheGeometry(
      [
        [0.26, 0],
        [0.26, 0.2],
        [0.13, 0.36],
        [0.07, 0.6],
        [0.055, 3.5],
        [0.12, 3.6],
        [0.06, 3.7],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      12,
    ),
  )
  const bojo = guardaGeo(new THREE.CylinderGeometry(0.2, 0.13, 0.5, 6))
  const chapeu = guardaGeo(new THREE.ConeGeometry(0.3, 0.3, 6))
  for (let i = 0; i < 5; i++) {
    for (const l of [-1, 1]) {
      const M = fixa(60 + i * 7 + (l > 0 ? 3 : 0), l * 5.5, 0)
      E.por(poste, M)
      Lz.por(bojo, M.clone().multiply(matriz(0, 3.95, 0)), { d: 999 })
      E.por(chapeu, M.clone().multiply(matriz(0, 4.34, 0)))
    }
  }

  if (!outro) {
    ;[
      [74, -5.5],
      [81, -5.5],
      [84, 5.5],
    ].forEach(([dd, l], k) => {
      const c = noChao(dd, l, 3.98)
      for (let j = 0; j < 2; j++) {
        const q = borboleta("#ffe2a0", "#a86f3a", false)
        const voa1 = voador(q, 24, 7)
        const al = new V3()
        const f = k * 2.1 + j * 3.3
        q.o.scale.setScalar(0.72)
        vivos.push((t, dt) => {
          q.o.visible = Math.abs(passeio.metro - dd + 9) < 17 && !calmo.matches
          if (!q.o.visible) {
            return
          }
          const r0 = 0.42 + 0.3 * Math.sin(t * 0.83 + f)
          const a = t * (j ? -1.9 : 2.3) + f
          al.set(c.x + Math.cos(a) * r0, c.y + 0.28 * Math.sin(t * 2.7 + f) - 0.05, c.z + Math.sin(a) * r0)
          voa1(al, false, t, dt)
        })
      }
    })
  }

  for (let a = 0; a < 62; a++) {
    for (let b = -4; b <= 4; b++) {
      if (acasoPlantas() < 0.2 + Math.abs(b) * 0.1) {
        continue
      }
      const k = guardaGeo(new THREE.CircleGeometry(0.3 + acasoPlantas() * 0.1, 5 + Math.floor(acasoPlantas() * 3)))
      k.rotateX(-Math.PI / 2)
      P.por(
        k,
        fixa(
          50 + a * 0.74 + (acasoPlantas() - 0.5) * 0.16,
          (b + (a % 2) * 0.5) * 0.92 + (acasoPlantas() - 0.5) * 0.14,
          0.04,
          acasoPlantas() * 0.5,
          [1.32, 1, 1],
        ),
      )
    }
  }

  const lencol = guardaGeo(
    (() => {
      const g = new THREE.PlaneGeometry(1, 1.5, 22, 8).translate(0, -0.75, 0)
      const p = g.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i)
        const y = p.getY(i)
        const k = -y / 1.5
        p.setXYZ(
          i,
          x * (1 - 0.07 * Math.sin(k * 3)),
          y + 0.05 * Math.sin(x * 13) * k - 0.05 * Math.cos(x * 6.28) * (1 - k),
          Math.sin(x * 15 + k) * 0.075 * (0.35 + k),
        )
      }
      g.computeVertexNormals()
      return g
    })(),
  )
  const camisa = (() => {
    const c = new THREE.Shape()
    c.moveTo(-0.3, 0)
    c.lineTo(-0.62, -0.35)
    c.lineTo(-0.48, -0.55)
    c.lineTo(-0.3, -0.38)
    c.lineTo(-0.32, -1.1)
    c.lineTo(0.32, -1.1)
    c.lineTo(0.3, -0.38)
    c.lineTo(0.48, -0.55)
    c.lineTo(0.62, -0.35)
    c.lineTo(0.3, 0)
    c.quadraticCurveTo(0, -0.16, -0.3, 0)
    return guardaGeo(new THREE.ShapeGeometry(c, 4))
  })()

  for (const [dd, y] of [
    [70, 7.4],
    [80.5, 6.6],
    [90, 8.2],
  ]) {
    const cai = (x: number) => y - 1.1 * (1 - (x / 6.6) ** 2)
    let a = lugar(dd, -6.6, 0)
    a.y = y
    for (let i = 1; i <= 12; i++) {
      const x = -6.6 + i * 1.1
      const b = lugar(dd, x, 0)
      b.y = cai(x)
      galho(E, a, b, 0.018, 0.018)
      a = b
    }
    for (let i = 0; i < 8; i++) {
      const x = -5 + i * 1.42
      const p = lugar(dd, x, 0)
      const rubra = (i + Math.round(dd)) % 5 === 0
      ;(rubra ? Vr : Va).por(
        i % 3 === 1 ? camisa : lencol,
        matriz(p.x, cai(x), p.z, giro(dd) + (acasoPlantas() - 0.5) * 0.4, 0.85 + acasoPlantas() * 0.3),
        { peso: (_x, yy) => -yy * 0.34, angulo: 80 },
      )
    }
  }

  for (const k of [P, E, Lz, Va, Vr, Az, Vm]) {
    k.fecha(g)
    yield
  }
  yield
}
