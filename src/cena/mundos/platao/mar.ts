import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "../kant/totens"
import { faixa, limita, mix, suave } from "../../../util/conta"

export function* montaMar(
  cenario: Base &
    Terreno &
    Materiais &
    Pecas &
    Totens &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Agua &
    Moldes,
) {
  const {
    passeio,
    calmo,
    pinta,
    colunas,
    emPe0,
    matriz,
    V3,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    tinge,
    caixaGeo,
    guardaGeo,
    criaVolta,
    vivos,
    acasoPlantas,
    loft,
    pegaso,
    espelho,
    punhadoPedra,
    rocha,
  } = cenario
  const g = lugarNovo(226, 350)
  espelho(g, 297, 0, 220, 60)
  const P = punhadoPedra()
  const Es = punhado(escuro, escuroL)
  const Ve = punhado(...tinge("#f7ecd2", "#c08a62"))
  const Vr = punhado(...tinge("#dd6a55", "#7a2233"))
  const laje = [caixaGeo(3.6, 0.42, 1.75), caixaGeo(3.3, 0.42, 1.6), caixaGeo(3.8, 0.42, 1.9)]
  for (let dd = 263, i = 0; dd < 332; dd += 1.95, i++) {
    const p = lugar(dd, (acasoPlantas() - 0.5) * 0.2, -0.14)
    P.por(laje[i % 3], matriz(p.x, p.y, p.z, giro(dd) + (acasoPlantas() - 0.5) * 0.05))
  }
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1
    const e = 0.5 + acasoPlantas() * 1.3
    const p = lugar(265 + i * 2.4, s * (5 + acasoPlantas() * acasoPlantas() * 26), -0.6)
    P.por(rocha[i % 3], matriz(p.x, p.y, p.z, acasoPlantas() * 6, [e, e * (0.6 + acasoPlantas()), e]), { angulo: 48 })
  }
  for (const [dd, l, h, inc] of [
    [276, -15, 1, 0.1],
    [290, 17, 1, -0.12],
    [300, -20, 0.8, 0.04],
    [309, 12, 0.7, 0.2],
  ]) {
    const m = lugar(dd, l, -1.4)
    P.por(colunas[2], matriz(m.x, m.y, m.z, 0, h * 0.62, 0, inc), { angulo: 24 })
  }
  const casco = loft(
    [
      [-1.7, 0.75, 0.05],
      [-1.3, 0.35, 0.34, 0.42],
      [-0.4, 0.2, 0.42, 0.62],
      [0.6, 0.22, 0.4, 0.56],
      [1.4, 0.42, 0.26, 0.3],
      [1.9, 0.95, 0.04],
    ],
    12,
  )
  const mastro = guardaGeo(new THREE.CylinderGeometry(0.05, 0.06, 4.4, 7))

  const velaG = (() => {
    const q = new THREE.PlaneGeometry(2.6, 2.7, 8, 8)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      a.setZ(i, 0.5 * Math.cos((a.getX(i) / 2.6) * Math.PI) * Math.cos((a.getY(i) / 2.7) * 2.6))
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })()

  for (const [dd, l, ry, e, c] of [
    [282, 24, 0.5, 1.3, 0],
    [294, -28, -0.4, 1.5, 1],
    [312, 30, 0.2, 1.7, 1],
    [318, -20, 0.9, 1.1, 0],
  ]) {
    const p = lugar(dd, l, -0.45)
    const b = matriz(p.x, p.y, p.z, giro(dd) + ry, e)
    const v = { b, p: 3, k: 0.075 }
    Es.por(casco, b, { angulo: 50, v })
    Es.por(mastro, b.clone().multiply(matriz(0, 2.5, 0)), { angulo: 60, v })
    ;(c ? Vr : Ve).por(velaG, b.clone().multiply(matriz(0.1, 3, 0, Math.PI / 2 - 0.3)), { angulo: 60, v })
  }

  P.fecha(g)
  yield
  Es.fecha(g)
  yield
  Ve.fecha(g)
  yield
  Vr.fecha(g)
  const claro = pegaso(
    tinge("#fffaf0", "#87739b"),
    tinge("#fbe6d4", "#96749c"),
    tinge("#fffaf0", "#a489aa"),
    tinge("#f4cda2", "#a5657a"),
  )
  yield
  const escurinho = pegaso(
    tinge("#6f5c8e", "#251b3c"),
    tinge("#5b4980", "#1f1634"),
    tinge("#8a78ad", "#35285a"),
    tinge("#33264f", "#140e24"),
  )
  g.add(claro.o, escurinho.o)
  const redeaM = pinta({ tinta: ["#d8504c", "#7d1a2c"] })
  const N2 = 26

  const redeas = [0, 1].map(() => {
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.BufferAttribute(new Float32Array((N2 + 1) * 6), 3))
    q.setAttribute("normal", new THREE.Float32BufferAttribute(new Array((N2 + 1) * 2).fill([0, 0.6, 0.8]).flat(), 3))
    const ix: number[] = []
    for (let i = 0; i < N2; i++) {
      ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
    }
    q.setIndex(ix)
    const m = new THREE.Mesh(q, redeaM)
    m.frustumCulled = false
    g.add(m)
    return m
  })

  const boca = new V3()
  const mao = new V3()
  const pt = new V3()
  const voltaP = criaVolta(2.4)
  let antesP = NaN

  vivos.push((t, dt) => {
    if (passeio.metro < 236 || passeio.metro > 350) {
      return void (antesP = NaN)
    }
    const vP = suave(
      limita(voltaP(dt && Math.abs(passeio.metroGuia - antesP) < 6 ? (passeio.metroGuia - antesP) / Math.max(dt, 0.004) : 0, dt)),
    )
    antesP = passeio.metroGuia
    const briga = 1 - faixa(passeio.metro, 292, 306)
    const chega = faixa(passeio.metro, 250, 266)
    const vai = faixa(passeio.metro, 318, 338)
    ;[claro, escurinho].forEach((q, k) => {
      const s = k ? 1 : -1
      const solto = k ? briga : briga * 0.25
      const dd = passeio.metroGuia + mix(30, mix(4.6, 0.9, vP), chega) + vai * 34 + solto * 1.1 * Math.sin(t * 1.1 + k)
      const l = s * (mix(2.9, 4.4, solto) + 0.35 * solto * Math.sin(t * 0.8)) * (emPe0 ? 0.72 : 1)
      const bate = q.voa(calmo.matches ? 0.4 : t, k * 0.9)
      lugar(
        dd,
        l,
        1.5 + (1 - chega) * 9 + vai * 13 - 0.13 * bate + (k ? -0.4 * briga + solto * 0.5 * Math.sin(t * 1.35) : 0.2 * briga),
        q.o.position,
      )
      q.o.rotation.set(
        0,
        giro(dd) + Math.PI / 2 - s * (0.34 + 0.36 * solto) * (1 - vai) * (1 - 2 * vP) - s * vP * Math.PI,
        0.12 + solto * 0.22 * Math.sin(t * 1.35 + 0.8),
      )
      q.o.scale.setScalar(emPe0 ? 1.05 : 1.45)
      q.o.visible = chega > 0 && vai < 1
      q.o.updateMatrixWorld()
      const r = redeas[k]
      const a = r.geometry.attributes.position as THREE.BufferAttribute
      r.visible = chega > 0.98 && vai === 0
      if (!r.visible) {
        return
      }
      boca.set(1.62, 1.74, 0).applyMatrix4(q.o.matrixWorld)
      mao.copy(passeio.andante.position)
      mao.y += 1.05
      lugar(passeio.metroGuia + 0.35, 0, 0, pt)
      mao.lerp(new V3(boca.x, mao.y, boca.z), 0.06)
      for (let i = 0; i <= N2; i++) {
        const u = i / N2
        pt.lerpVectors(mao, boca, u)
        pt.y -= Math.sin(u * Math.PI) * mix(0.5, 0.12, solto) + 0.03 * Math.sin(u * 9 - t * 5)
        a.setXYZ(i * 2, pt.x, pt.y - 0.035, pt.z)
        a.setXYZ(i * 2 + 1, pt.x, pt.y + 0.035, pt.z)
      }
      a.needsUpdate = true
    })
  })

  yield
}
