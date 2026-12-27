import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Placas } from "../../base/placas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import { faixa, sorteio, suave } from "../../../util/conta"

export function* montaMontanha(
  cenario: Base &
    Placas &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Moldes &
    Letreiros &
    Gente &
    FerramentasMaquiavel,
) {
  const {
    passeio,
    placa,
    matriz,
    V3,
    reserva,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    luzM,
    guardaGeo,
    caixaGeo,
    fixa,
    vivos,
    noChao,
    tingeF,
    galho,
    acasoPlantas,
    ouro,
    ouroL,
    loft,
    cipreste,
    lateS,
    criaGente,
    madeiraM,
    parede,
    barro,
    panosM,
    telhadoQ,
    casaQ,
  } = cenario
  const g = lugarNovo(152, 288)
  const Ma = punhado(...madeiraM)
  const Pp = punhado(...tinge("#fbf4e2", "#b5a688"))
  const Pa = parede.map(([a, b]) => punhado(...tinge(a, b)))
  const Te = punhado(...barro)
  const Es = punhado(escuro, escuroL)
  const Tc = punhado(escuro, escuroL)
  const Cc = punhado(tingeF("#6f8a5c", "#2b4434"), null, true)
  const Lz = punhado(luzM, null)
  const Fo = punhado(...tinge("#6d8a7a", "#2f4a44"))

  const paisagem = (n: number) => {
    const c = document.createElement("canvas")
    c.width = 360
    c.height = 270
    const x = c.getContext("2d")!
    const q = sorteio(90 + n)
    x.fillStyle = "#f6eeda"
    x.fillRect(0, 0, 360, 270)
    const ma = (cor: string, a: number, b: number, w: number, h: number) => {
      for (let k = 0; k < 7; k++) {
        x.globalAlpha = 0.2
        x.fillStyle = cor
        x.beginPath()
        for (let i = 0; i <= 24; i++) {
          const u = (i / 24) * 6.283
          const e = 0.82 + 0.2 * Math.sin(u * 3 + n + k) + q() * 0.14
          x.lineTo(a + Math.cos(u) * w * e, b + Math.sin(u) * h * e)
        }
        x.fill()
      }
      x.globalAlpha = 1
    }
    ma("#8fbcd2", 120, 60, 130, 50)
    ma("#f0b878", 280, 70, 40, 36)
    if (n % 2) {
      ma("#d8c27a", 180, 200, 190, 70)
      ma("#8fa866", 90, 220, 110, 40)
      ma("#7a9a5a", 290, 190, 80, 30)
      x.strokeStyle = "#b78b5a"
      x.lineWidth = 9
      x.beginPath()
      x.moveTo(60, 270)
      x.bezierCurveTo(180, 220, 120, 180, 250, 146)
      x.stroke()
    } else {
      x.globalAlpha = 0.85
      x.fillStyle = "#6f8f78"
      x.beginPath()
      x.moveTo(10, 240)
      x.quadraticCurveTo(120, 90, 185, 82)
      x.quadraticCurveTo(260, 90, 350, 240)
      x.fill()
      x.globalAlpha = 1
      ma("#a8bd7a", 180, 250, 190, 34)
      x.fillStyle = "#c2734e"
      for (const [a, h] of [
        [150, 50],
        [172, 70],
        [194, 42],
        [212, 58],
      ]) {
        x.fillRect(a, 96 - h, 12, h + 6)
      }
      x.fillStyle = "#2f4a3a"
      for (const a of [110, 126, 244, 262]) {
        x.beginPath()
        x.ellipse(a, 132 + Math.abs(a - 185) * 0.16, 6, 24, 0, 0, 7)
        x.fill()
      }
    }
    return new THREE.CanvasTexture(c)
  }

  const telas: { m: THREE.ShaderMaterial; q: THREE.Mesh; d: number }[] = []
  const pinta1 = (B: THREE.Matrix4, dd: number, n: number, sempre = false) => {
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    for (const x of [-0.62, 0.62]) {
      Ma.por(guardaGeo(new THREE.CylinderGeometry(0.045, 0.055, 3, 7)), c(x, 1.45, -0.05, 0, 1, -0.12, -Math.sign(x) * 0.12), {
        angulo: 60,
      })
    }
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.045, 0.055, 2.9, 7)), c(0, 1.38, -0.62, 0, 1, 0.28), { angulo: 60 })
    Ma.por(caixaGeo(1.9, 0.08, 0.22), c(0, 1.0, 0.1))
    Pp.por(caixaGeo(1.94, 1.48, 0.05), c(0, 1.8, 0, 0, 1, -0.12))
    const o = new THREE.Group()
    const q = placa(paisagem(n), 1.4)
    q.position.set(0, 1.1, 0.12)
    q.rotation.x = -0.12
    o.add(q)
    o.applyMatrix4(B)
    g.add(o)
    telas.push({ m: q.material as THREE.ShaderMaterial, q, d: sempre ? -99 : dd })
    const o2 = new THREE.Group()
    const gt = criaGente()
    const R1 = punhado(...tinge(...panosM[(n * 2 + 1) % 6]))
    const Bo = punhado(...tinge(...panosM[(n + 4) % 6]))
    gt.por(R1, matriz(0, 0, 0, 0, 1.06), n, 1)
    Bo.por(
      lateS(
        [
          [0, 0.1],
          [0.2, 0.09],
          [0.25, 0.0],
          [0.2, -0.05],
          [0, -0.03],
        ],
        18,
      ),
      matriz(0, 1.88, -0.03, 0, 1, -0.16),
      { angulo: 90 },
    )
    galho(Ma, new V3(0.22, 1.25, 0.5), new V3(0.12, 1.56, 0.92), 0.014, 0.012)
    for (const k of [R1, gt.pele, gt.fio, Bo]) {
      k.fecha(o2)
    }
    o2.applyMatrix4(c(1.35, 0, 1.0, Math.PI + 0.75))
    g.add(o2)
  }

  ;[
    [208, -6.2],
    [214.5, 6.4],
    [225, -6.6],
    [231, 6.2],
    [240, -6.4],
  ].forEach(([dd, l], i) => {
    const s = Math.sign(l)
    pinta1(fixa(dd, l, 0, -s * 0.55), dd, i * 2)
    const p = lugar(dd, l, 0)
    reserva(p.x, p.z, 1.6)
  })

  yield

  vivos.push(() => {
    if (g.visible) {
      for (const q of telas) {
        const a = q.d < 0 ? 1 : suave(faixa(passeio.metroGuia, q.d - 14, q.d - 4))
        q.m.uniforms.uAlfa.value = a
        q.q.visible = a > 0.02
      }
    }
  })

  const tCasa = telhadoQ(3.2, 3, 1.1)

  for (const [d0, l0, n] of [
    [222, -27.5, 0],
    [238, 27.5, 1],
  ] as const) {
    ;[
      [-3.5, -2.5, 9.5],
      [1.5, -4, 12],
      [4.5, 0.5, 8],
      [-1, 3.5, 10.5],
      [-5.5, 2, 7],
    ].forEach(([a, b, h], i) => {
      const B = fixa(d0 + a, l0 + b, -0.6, 0.2 * i)
      const c = (...q: Parameters<typeof matriz>) => B.clone().multiply(matriz(...q))
      const Q = Pa[(i + n) % 4]
      Q.por(caixaGeo(1.9, h, 1.9), c(0, h / 2, 0))
      Q.por(caixaGeo(2.3, 0.4, 2.3), c(0, h, 0))
      for (let k = 0; k < 3; k++) {
        for (const s of [-1, 1]) {
          Q.por(caixaGeo(0.42, 0.5, 0.2), c((k - 1) * 0.86, h + 0.42, s * 1.02))
          Q.por(caixaGeo(0.2, 0.5, 0.42), c(s * 1.02, h + 0.42, (k - 1) * 0.86))
        }
      }
      for (let y = 2.4; y < h - 1; y += 2.3) {
        for (const s of [-1, 1]) {
          Es.por(caixaGeo(0.34, 0.8, 0.06), c(0.3 * s, y, 0.96))
          Es.por(caixaGeo(0.06, 0.8, 0.34), c(s * 0.96, y + 0.6, 0.2))
        }
      }
    })
    ;[
      [-7.5, -3, 0.5],
      [6.5, -4, -0.4],
      [7, 3.5, 0.3],
      [2.5, 6, 0],
      [-3, 7, 0.6],
    ].forEach(([a, b, r1], i) =>
      casaQ(
        Pa[(i + 2 + n) % 4],
        Te,
        Fo,
        Lz,
        fixa(d0 + a, l0 + b, -0.4, ((n ? -1 : 1) * Math.PI) / 2 + r1),
        3.2,
        3.4,
        3,
        tCasa,
        (k) => (k % 2 ? 9999 : d0 + 4),
        false,
      ),
    )
    pinta1(fixa(d0 - 1.5, l0 + (n ? -10.2 : 10.2), 0, n ? 0.9 : -0.9), d0, n * 2 + 1, true)
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + 0.3
      cipreste(Tc, Cc, d0 + Math.cos(a) * 11.5, l0 + Math.sin(a) * 9.2, 4.6 + acasoPlantas() * 1.8)
    }
    yield
  }

  for (const [dd, l] of [
    [202, -8.6],
    [203, 8.8],
    [219, 9.4],
    [235.5, -9.4],
    [246.5, 9.2],
    [252, -9.6],
    [259, 9.4],
    [266, -9],
    [270, 9.2],
  ]) {
    cipreste(Tc, Cc, dd, l, 5.4 + acasoPlantas() * 2)
  }
  const corte: { o: THREE.Group; d: number; r: number }[] = []

  for (let i = 0; i < 8; i++) {
    const s = i % 2 ? 1 : -1
    const dd = 247.5 + i * 2.5
    const l = s * (4.7 + (i % 3) * 0.35)
    const q = new THREE.Group()
    const gt = criaGente()
    const R1 = punhado(...tinge(...panosM[(i * 5 + 2) % 6]))
    const Go = punhado(...tinge("#fbf4e4", "#b3a792"))
    const Ch = punhado(...tinge(...panosM[(i + 3) % 6]))
    const Pl = punhado(ouro, ouroL)
    gt.por(R1, matriz(0, 0, 0, 0, 1.1), i, 0)
    Go.por(guardaGeo(new THREE.TorusGeometry(0.14, 0.05, 8, 22).rotateX(Math.PI / 2)), matriz(0, 1.58, 0), { angulo: 90 })
    Ch.por(
      lateS(
        [
          [0, 0.12],
          [0.22, 0.1],
          [0.27, 0.0],
          [0.21, -0.05],
          [0, -0.03],
        ],
        18,
      ),
      matriz(0.02, 1.95, -0.03, 0, 1, -0.12, -0.1),
      { angulo: 90 },
    )
    Pl.por(
      loft(
        [
          [0, 0, 0.02],
          [-0.1, 0.16, 0.05, 0.02],
          [-0.28, 0.24, 0.045, 0.02],
          [-0.42, 0.2, 0.008],
        ],
        7,
      ),
      matriz(0.16, 1.98, -0.04, 0.5),
      { angulo: 90 },
    )
    for (const k of [R1, gt.pele, gt.fio, Go, Ch, Pl]) {
      k.fecha(q)
    }
    q.position.copy(noChao(dd, l))
    q.rotation.order = "YXZ"
    q.rotation.y = giro(dd) - (s * Math.PI) / 2 + s * 0.35
    g.add(q)
    corte.push({ o: q, d: dd, r: i })
    const p = lugar(dd, l, 0)
    reserva(p.x, p.z, 0.8)
  }

  vivos.push(() => {
    if (g.visible) {
      for (const c of corte) {
        c.o.rotation.x =
          0.52 *
          suave(faixa(passeio.metroGuia, c.d - 7, c.d - 2.5)) *
          (1 - 0.75 * suave(faixa(passeio.metroGuia, c.d + 4, c.d + 9)))
      }
    }
  })

  for (const k of [Ma, Pp, ...Pa, Te, Es, Lz, Fo, Tc, Cc]) {
    k.fecha(g)
    yield
  }
  yield
}
