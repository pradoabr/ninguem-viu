import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Placas } from "../../base/placas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import { faixa, sorteio, suave } from "../../../util/conta"

export function* montaTapecarias(
  cenario: Base & Materiais & Placas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & FerramentasMaquiavel,
) {
  const {
    passeio,
    poe,
    placa,
    V3,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    luzM,
    guardaGeo,
    fixa,
    caixaGeo,
    escuro,
    escuroL,
    vivos,
    acasoPlantas,
    ouro,
    ouroL,
    madeiraM,
    parede,
    barro,
    panosM,
    telhadoQ,
    casaQ,
  } = cenario
  const g = lugarNovo(74, 164)
  const Ma = punhado(...madeiraM)
  const Ou = punhado(ouro, ouroL)
  const Pa = parede.map(([a, b]) => punhado(...tinge(a, b)))
  const Te = punhado(...barro)
  const Lz = punhado(luzM, null)
  const Fo = punhado(...tinge("#6d8a7a", "#2f4a44"))
  const LG = 340
  const AG = 430
  const fundos = [
    ["#7f2a30", "#e9c46f", "#f4e6c4"],
    ["#24466b", "#e6b765", "#f1e2c2"],
    ["#2f5a48", "#eac879", "#f6e7c8"],
    ["#5a3260", "#e2ae62", "#f3dfc6"],
  ]

  const tece = (n: number, avesso: boolean) => {
    const c = document.createElement("canvas")
    c.width = LG
    c.height = AG
    const x = c.getContext("2d")!
    const [f0, f1, f2] = fundos[n % 4]
    const q = sorteio(40 + n)
    if (avesso) {
      x.translate(LG, 0)
      x.scale(-1, 1)
    }
    x.fillStyle = f1
    x.fillRect(0, 0, LG, AG)
    x.fillStyle = f0
    x.fillRect(14, 14, LG - 28, AG - 28)
    x.fillStyle = f2
    x.fillRect(40, 40, LG - 80, AG - 80)
    x.fillStyle = f1
    for (let k = 0; k < 11; k++) {
      for (const [a, b] of [
        [27, 27 + k * 37.6],
        [LG - 27, 27 + k * 37.6],
      ]) {
        x.beginPath()
        x.moveTo(a, b - 9)
        x.lineTo(a + 9, b)
        x.lineTo(a, b + 9)
        x.lineTo(a - 9, b)
        x.fill()
      }
    }
    for (let k = 1; k < 8; k++) {
      for (const b of [27, AG - 27]) {
        const a = 27 + k * 35.8
        x.beginPath()
        x.arc(a, b, 6, 0, 7)
        x.fill()
      }
    }
    const X = LG / 2
    x.save()
    x.beginPath()
    x.rect(40, 40, LG - 80, AG - 80)
    x.clip()
    const flor1 = (a: number, b: number, r0: number, cor: string) => {
      x.fillStyle = cor
      for (let k = 0; k < 5; k++) {
        const w = k * 1.257
        x.beginPath()
        x.ellipse(a + Math.cos(w) * r0, b + Math.sin(w) * r0, r0 * 0.75, r0 * 0.5, w, 0, 7)
        x.fill()
      }
      x.fillStyle = f1
      x.beginPath()
      x.arc(a, b, r0 * 0.45, 0, 7)
      x.fill()
    }
    if (n % 4 === 0) {
      x.fillStyle = "#b5322f"
      x.beginPath()
      x.moveTo(X, 80)
      x.bezierCurveTo(X + 52, 140, X + 40, 220, X + 14, 262)
      x.lineTo(X - 14, 262)
      x.bezierCurveTo(X - 40, 220, X - 52, 140, X, 80)
      x.fill()
      for (const s of [-1, 1]) {
        x.beginPath()
        x.moveTo(X + s * 16, 262)
        x.bezierCurveTo(X + s * 34, 170, X + s * 116, 120, X + s * 112, 200)
        x.bezierCurveTo(X + s * 110, 240, X + s * 74, 236, X + s * 78, 208)
        x.bezierCurveTo(X + s * 52, 214, X + s * 44, 244, X + s * 34, 264)
        x.fill()
        x.beginPath()
        x.moveTo(X + s * 8, 280)
        x.bezierCurveTo(X + s * 20, 330, X + s * 66, 330, X + s * 72, 352)
        x.bezierCurveTo(X + s * 34, 362, X + s * 12, 340, X, 312)
        x.fill()
      }
      x.fillRect(X - 52, 260, 104, 20)
      x.beginPath()
      x.moveTo(X - 14, 280)
      x.lineTo(X + 14, 280)
      x.lineTo(X, 376)
      x.fill()
      for (const s of [-1, 1]) {
        flor1(X + s * 92, 92, 11, "#3f6f8f")
        flor1(X + s * 92, 330, 11, "#3f6f8f")
      }
    } else if (n % 4 === 1) {
      x.fillStyle = "#e5a24a"
      x.beginPath()
      x.arc(X + 62, 112, 34, 0, 7)
      x.fill()
      x.fillStyle = "#6f9466"
      x.beginPath()
      x.ellipse(X - 40, 400, 180, 130, 0, 0, 7)
      x.fill()
      x.fillStyle = "#3f6a52"
      x.beginPath()
      x.ellipse(X + 90, 420, 130, 110, 0, 0, 7)
      x.fill()
      x.fillStyle = "#c06a48"
      x.fillRect(X - 74, 170, 46, 120)
      x.fillRect(X - 80, 156, 58, 20)
      x.fillRect(X - 14, 214, 62, 90)
      for (let k = 0; k < 4; k++) {
        x.fillRect(X - 80 + k * 16, 144, 9, 14)
      }
      x.fillStyle = "#24304a"
      for (const [a, b] of [
        [-56, 194],
        [-56, 232],
        [8, 238],
      ]) {
        x.fillRect(X + a, b, 10, 18)
      }
      x.fillStyle = "#2b4a3c"
      for (const [a, b, h] of [
        [76, 330, 86],
        [98, 340, 70],
        [-100, 336, 66],
      ]) {
        x.beginPath()
        x.ellipse(X + a, b - h / 2, 11, h / 2, 0, 0, 7)
        x.fill()
      }
    } else if (n % 4 === 2) {
      x.strokeStyle = "#7a4a30"
      x.lineCap = "round"
      x.lineWidth = 15
      x.beginPath()
      x.moveTo(X, 384)
      x.quadraticCurveTo(X - 10, 290, X, 200)
      x.stroke()
      x.lineWidth = 8
      for (const s of [-1, 1]) {
        for (const [a, b, h] of [
          [84, 226, 300],
          [70, 150, 240],
        ]) {
          x.beginPath()
          x.moveTo(X, h)
          x.quadraticCurveTo(X + s * 44, h - 16, X + s * a, b)
          x.stroke()
        }
      }
      x.fillStyle = "#5f8f58"
      for (let k = 0; k < 60; k++) {
        const a = X + (q() - 0.5) * 210
        const b = 84 + q() * 170
        x.beginPath()
        x.ellipse(a, b, 15, 7, q() * 3, 0, 7)
        x.fill()
      }
      for (let k = 0; k < 13; k++) {
        x.fillStyle = "#cf5a3a"
        x.beginPath()
        x.arc(X + (q() - 0.5) * 190, 92 + q() * 150, 9, 0, 7)
        x.fill()
      }
      for (const s of [-1, 1]) {
        x.fillStyle = "#3a6a92"
        x.beginPath()
        x.ellipse(X + s * 78, 326, 26, 15, -s * 0.4, 0, 7)
        x.fill()
        x.beginPath()
        x.arc(X + s * 58, 312, 11, 0, 7)
        x.fill()
        x.fillStyle = f1
        x.beginPath()
        x.moveTo(X + s * 48, 308)
        x.lineTo(X + s * 34, 314)
        x.lineTo(X + s * 49, 318)
        x.fill()
      }
    } else {
      x.strokeStyle = "#4d7a52"
      x.lineWidth = 9
      for (const s of [-1, 1]) {
        x.beginPath()
        x.moveTo(X, 372)
        x.bezierCurveTo(X + s * 120, 330, X + s * 120, 180, X + s * 40, 104)
        x.stroke()
        x.fillStyle = "#5f8f58"
        for (let k = 0; k < 7; k++) {
          x.beginPath()
          x.ellipse(X + s * (100 - Math.abs(k - 3) * 11), 134 + k * 32, 24, 9, s * (0.9 - k * 0.2), 0, 7)
          x.fill()
        }
      }
      x.fillStyle = "#b8433c"
      x.beginPath()
      x.arc(X, 236, 74, 0, 7)
      x.fill()
      for (const a of [-20, 0, 20]) {
        x.beginPath()
        x.moveTo(X + a - 10, 168)
        x.lineTo(X + a, 132)
        x.lineTo(X + a + 10, 168)
        x.fill()
      }
      x.fillStyle = "#f3d9a8"
      x.beginPath()
      x.ellipse(X, 240, 36, 52, 0, 0, 7)
      x.fill()
      x.fillStyle = "#c9384a"
      for (let k = 0; k < 24; k++) {
        x.beginPath()
        x.ellipse(X + ((k % 4) - 1.5) * 15, 204 + Math.floor(k / 4) * 14.5, 5.4, 6.6, 0, 0, 7)
        x.fill()
      }
    }
    x.restore()
    if (avesso) {
      x.setTransform(1, 0, 0, 1, 0, 0)
      x.globalAlpha = 0.34
      x.fillStyle = "#cdb58e"
      x.fillRect(0, 0, LG, AG)
      x.globalAlpha = 0.95
      x.lineCap = "round"
      const cs = ["#b5322f", "#3a6a92", "#d99a3c", "#4d7a52", "#7f2a30", "#f4e6c4"]
      for (let k = 0; k < 120; k++) {
        x.strokeStyle = cs[Math.floor(q() * 6)]
        x.lineWidth = 1.6 + q() * 2.4
        const a = 30 + q() * (LG - 60)
        const b = 30 + q() * (AG - 60)
        const w = (q() - 0.5) * 130
        const h = (q() - 0.5) * 70
        x.beginPath()
        x.moveTo(a, b)
        x.bezierCurveTo(a + w * 0.3, b + 26 * q(), a + w * 0.7, b + h - 22 * q(), a + w, b + h)
        x.stroke()
      }
      for (let k = 0; k < 70; k++) {
        x.fillStyle = cs[Math.floor(q() * 6)]
        x.beginPath()
        x.arc(30 + q() * (LG - 60), 30 + q() * (AG - 60), 3 + q() * 3.4, 0, 7)
        x.fill()
      }
    }
    x.globalAlpha = avesso ? 0.12 : 0.1
    x.fillStyle = "#2a1c18"
    for (let k = 0; k < AG; k += 4) {
      x.fillRect(0, k, LG, 1.4)
    }
    return new THREE.CanvasTexture(c)
  }

  const H1 = 3.5
  const L1 = (H1 * LG) / AG
  const voltas: { o: THREE.Group; d: number; s: number; base: number; i: number }[] = []
  const fioG = (k: number) => {
    const cv2 = new THREE.CatmullRomCurve3(
      [
        [0, 0, 0],
        [0.03, -0.1, 0.1],
        [-0.05 + 0.04 * (k % 3), -0.34, 0.13],
        [0.02 * (k % 4), -0.5 - 0.1 * (k % 3), 0.09],
      ].map(([a, b, c]) => new V3(a, b, c)),
    )
    return guardaGeo(new THREE.TubeGeometry(cv2, 10, 0.011, 5))
  }
  const fios = [0, 1, 2, 3, 4].map(fioG)
  const cf = panosM.map(([a, b]) => tinge(a, b))

  for (const [i, [dd, l]] of (
    [
      [111, -5.6],
      [116.5, 5.7],
      [122, -5.8],
      [127.5, 5.6],
      [133, -5.6],
      [138.5, 5.8],
      [144, -5.7],
      [149.5, 5.7],
    ] as const
  ).entries()) {
    const s = Math.sign(l)
    const ry = -s * 0.5
    const B = fixa(dd, l, 0, ry)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    for (const x of [-1.95, 1.95]) {
      Ma.por(caixaGeo(0.2, 5, 0.2), c(x, 2.4, 0))
      Ma.por(caixaGeo(0.34, 0.2, 1.3), c(x, 0.12, 0))
      Ou.por(guardaGeo(new THREE.SphereGeometry(0.17, 14, 10)), c(x, 5.02, 0), { angulo: 90 })
    }
    Ma.por(caixaGeo(4.2, 0.18, 0.18), c(0, 4.72, 0))
    const o = new THREE.Group()
    const fr = placa(tece(i, false), H1)
    const tr = placa(tece(i, true), H1)
    fr.position.set(0, -H1 - 0.2, 0.035)
    tr.position.set(0, -H1 - 0.2, -0.035)
    tr.rotation.y = Math.PI
    o.add(fr, tr)
    const vara = poe(guardaGeo(new THREE.CylinderGeometry(0.055, 0.055, L1 + 0.4, 12).rotateZ(Math.PI / 2)), ouro, ouroL, 60)
    vara.position.y = -0.18
    o.add(vara)
    const gancho = poe(guardaGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8)), escuro, escuroL, 60)
    gancho.position.y = -0.02
    o.add(gancho)

    const Fr = punhado(ouro, ouroL)
    for (let k = 0; k < 24; k++) {
      Fr.por(guardaGeo(new THREE.CylinderGeometry(0.014, 0.022, 0.24, 5)), matriz((k / 23 - 0.5) * (L1 - 0.06), -H1 - 0.3, 0), {
        angulo: 90,
      })
    }
    Fr.fecha(o)
    const Fs = cf.map((m) => punhado(...m))
    for (let k = 0; k < 26; k++) {
      Fs[k % 6].por(
        fios[k % 5],
        matriz((acasoPlantas() - 0.5) * (L1 - 0.5), -0.5 - acasoPlantas() * (H1 - 1), -0.04, Math.PI, 0.8 + acasoPlantas() * 0.5),
        { angulo: 90 },
      )
    }
    for (const x of Fs) {
      x.fecha(o)
    }
    o.position.setFromMatrixPosition(c(0, 4.62, 0))
    g.add(o)
    voltas.push({ o, d: dd, s, base: giro(dd) + ry, i })
    if (i % 2) {
      yield
    }
  }

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of voltas) {
      const u = suave(faixa(passeio.metroGuia, q.d - 11, q.d - 3.5))
      q.o.rotation.y = q.base + q.s * Math.PI * u + 0.03 * Math.sin(t * 0.7 + q.i * 1.9)
    }
  })

  const tq = [telhadoQ(5.6, 4.4, 1.5), telhadoQ(4.4, 4.4, 1.3)]

  ;[
    [108.5, -13.2, 0, 8.2],
    [114.8, 13.4, 1, 6.6],
    [115.4, -13.6, 1, 6.6],
    [121, 13.6, 0, 9.4],
    [121.8, -13.4, 0, 7.2],
    [128, 13.3, 0, 7],
    [128.6, -13.5, 0, 9.6],
    [134.6, 13.5, 1, 8.6],
    [135, -13.3, 1, 6.6],
    [141, 13.4, 0, 7.4],
    [141.4, -13.6, 0, 7.8],
  ].forEach(([dd, l, k, h], i) =>
    casaQ(Pa[i % 4], Te, Fo, Lz, fixa(dd, l, 0, (-Math.sign(l) * Math.PI) / 2), k ? 4.4 : 5.6, h, 4.4, tq[k], (n) =>
      (n + i) % 3 ? dd - 6 : dd + 10,
    ),
  )

  for (const k of [Ma, Ou, ...Pa, Te, Lz, Fo]) {
    k.fecha(g)
    yield
  }
  yield
}
