import * as THREE from "three"
import { VOLTA_D, VOLTA_N, VOLTA_R, giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Atelie } from "./atelie"
import type { Volta } from "./volta"
import type { Totens } from "../kant/totens"
import { faixa, limita, mix, sorteio, suave } from "../../../util/conta"

type Passo = { de: number; dura: number; p: number[][]; cor: string; w: number; pinga?: boolean }

export function montaPintura(
  cenario: Base &
    Terreno &
    Materiais &
    Totens &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Bichos &
    Letreiros &
    Volta &
    Atelie,
) {
  const {
    passeio,
    site,
    relevo,
    cam,
    calmo,
    uniformes,
    pinta,
    emPe0,
    V3,
    matriz,
    punhado,
    caixaGeo,
    vivos,
    guardaGeo,
    tinge,
    galho,
    roda2,
    junta,
    corda,
    lateS,
    fv,
    Ma,
    Es,
    g,
    Ru,
    azul,
    cla,
    ocre,
    Li,
    cavalete,
    quadro2,
    toca,
    flores,
  } = cenario
  const { som } = site
  if (!emPe0) {
    cavalete(29, -4.4, 0.55, quadro2(toca, 2.35, 2), 2)
  } else {
    cavalete(35, 4.6, -0.6, quadro2(toca, 2.35, 2), 2)
  }
  const [vQ, lQ, rQ, vC, lC] = emPe0 ? [29.6, -3.9, 0.45, 28.3, -5.3] : [35, 4.6, -0.6, 32, 3.3]
  let tintaQ!: CanvasRenderingContext2D
  const telaQ = quadro2(
    (x) => {
      flores("#c96a7c", 4)(x)
      tintaQ = x
    },
    1.5,
    2,
  )
  cavalete(vQ, lQ, rQ, telaQ, 2)

  {
    const a = fv(30.5, -6.2, 0)
    const b = fv(41, -5.2, 0)
    const A = new V3().setFromMatrixPosition(a)
    const Bq = new V3().setFromMatrixPosition(b)
    for (const p of [A, Bq]) {
      galho(Ma, p, p.clone().setY(p.y + 3.4), 0.08, 0.06)
    }
    const l = junta(A.clone().setY(A.y + 3.3), Bq.clone().setY(Bq.y + 3.3), 0.5, 12)
    corda(Es, A.clone().setY(A.y + 3.3), Bq.clone().setY(Bq.y + 3.3), 0.5, 0.014, 12)
    ;[2, 4, 6, 8, 10].forEach((k, i) => {
      const p = l[k]
      const o = new THREE.Group()
      const q = quadro2(flores(["#7f9fd0", "#d8896a", "#9a86c4", "#d06a7a", "#5fa39a"][i], 11 + i * 3), 1, 1.35)
      q.position.y = -1.4
      o.add(q)
      o.position.copy(p)
      o.rotation.y = giro(VOLTA_D) - (30.5 + VOLTA_N + k * 0.87) / VOLTA_R + 0.25
      g.add(o)
      Ru.por(caixaGeo(0.06, 0.16, 0.06), matriz(p.x, p.y + 0.02, p.z))
      vivos.push((t2) => {
        if (g.visible) {
          o.rotation.x = 0.07 * Math.sin(t2 * 1.1 + i) + uniformes.uVento.value * 0.07
        }
      })

      if (i === 1 || i === 3) {
        const cor = ["#d8896a", "#d06a7a"][i >> 1]
        const go = new THREE.Mesh(guardaGeo(new THREE.SphereGeometry(0.05, 12, 10)), pinta({ tinta: [cor, "#8a3f4a"] }))
        const ro = roda2(cor)
        const y1 = Math.max(0, relevo(p.x, p.z))
        go.visible = false
        passeio.palco.add(go)
        ro.o.scale.setScalar(0.42)
        ro.o.position.set(p.x, y1 + 0.05, p.z)
        vivos.push((t2) => {
          const perto = g.visible && go.position.set(p.x, p.y - 1.4, p.z).distanceTo(cam.position) < 26 && !calmo.matches
          if (!perto) {
            go.visible = false
            ro.o.visible = false
            return
          }
          const u = (t2 + i * 1.3) % 4.6
          const cai1 = u - 1.8
          const alt = p.y - 1.43 - y1
          const q = 4.9 * Math.max(0, cai1) ** 2
          go.visible = q < alt
          go.position.y = p.y - 1.43 - q
          go.scale.setScalar(suave(limita(u / 1.7)))
          go.scale.y *= cai1 > 0 ? 1.5 : 1 + 0.5 * faixa(u, 1, 1.8)
          ro.k((cai1 - Math.sqrt(alt / 4.9)) / 1.7)
        })
      }
    })
  }

  for (const [v, l, n] of [
    [vC, lC, 5],
    [38.5, -3.6, 4],
  ]) {
    const b = fv(v, l, 0)
    ;[azul, Ru][n % 2].por(
      lateS(
        [
          [0, 0],
          [0.3, 0],
          [0.36, 0.3],
          [0.3, 0.62],
          [0.33, 0.7],
          [0.29, 0.7],
          [0, 0.5],
        ],
        22,
      ),
      b,
      { angulo: 70 },
    )
    for (let k = 0; k < n; k++) {
      if (n === 5 && k === 3) {
        continue
      }
      const a = k * 2.1
      const p0 = new V3(Math.cos(a) * 0.08, 0.5, Math.sin(a) * 0.08).applyMatrix4(b)
      const p1 = new V3(Math.cos(a) * 0.36, 1.5 + (k % 3) * 0.16, Math.sin(a) * 0.36).applyMatrix4(b)
      galho(Ma, p0, p1, 0.028, 0.034)
      const d1 = p1.clone().sub(p0).normalize()
      galho(cla, p1, p1.clone().addScaledVector(d1, 0.12), 0.05, 0.05)
      galho([Ru, ocre, Li, azul][k % 4], p1.clone().addScaledVector(d1, 0.12), p1.clone().addScaledVector(d1, 0.42), 0.055, 0.006)
    }
  }

  const COMP = 1.62
  const b = fv(vC, lC, 0)
  const a0 = 3 * 2.1
  const p0 = new V3(Math.cos(a0) * 0.08, 0.5, Math.sin(a0) * 0.08).applyMatrix4(b)
  const p1 = new V3(Math.cos(a0) * 0.36, 1.5, Math.sin(a0) * 0.36).applyMatrix4(b)
  const d1 = p1.clone().sub(p0).normalize()
  const ponta0 = p0.clone().addScaledVector(d1, COMP)
  const pin = new THREE.Group()
  const Ma2 = punhado(...tinge("#b98a5e", "#6b4128"))
  const Cl2 = punhado(...tinge("#f1ead8", "#a59c8e"))
  const Az2 = punhado(...tinge("#7fa8c4", "#2b5474"))
  const y = (h: number) => new V3(0, h - COMP, 0)
  galho(Ma2, y(0), y(1.2), 0.028, 0.034)
  galho(Cl2, y(1.2), y(1.32), 0.05, 0.05)
  galho(Az2, y(1.32), y(COMP), 0.055, 0.006)
  for (const k of [Ma2, Cl2, Az2]) {
    k.fecha(pin)
  }
  g.add(pin)
  const passos: Passo[] = []
  let fimP = 0

  const poe1 = (p: number[][], dura: number, cor: string, w: number, vai: number, pinga = false) => {
    passos.push({ de: fimP + vai, dura, p, cor, w, pinga })
    fimP += vai + dura
  }

  const curva2 = (l: number[][]) =>
    new THREE.CatmullRomCurve3(l.map(([x, z1]) => new V3(x, z1, 0))).getPoints(26).map((p) => [p.x, p.y])
  const flor2 = (x: number, z1: number, r: number) => {
    for (let k = 0; k < 5; k++) {
      const a = -1.57 + k * 1.2566
      poe1([[x + Math.cos(a) * r, z1 + Math.sin(a) * r]], 0.26, "#4f86b8", r * 0.92, 0.17, true)
    }
    poe1([[x, z1]], 0.24, "#23456b", r * 0.36, 0.2, true)
  }

  poe1(
    curva2([
      [158, 480],
      [92, 442],
      [52, 372],
      [48, 296],
    ]),
    1.05,
    "#5a87a0",
    6,
    0,
  )
  flor2(50, 262, 25)
  poe1(
    curva2([
      [232, 484],
      [296, 462],
      [334, 420],
      [340, 366],
    ]),
    0.9,
    "#5a87a0",
    6,
    0.45,
  )
  flor2(334, 330, 23)
  poe1(
    curva2([
      [334, 448],
      [331, 470],
      [328, 494],
    ]),
    0.3,
    "#23456b",
    4,
    0.6,
  )
  poe1(
    curva2([
      [333, 449],
      [352, 452],
      [350, 467],
      [332, 470],
      [356, 474],
      [354, 491],
      [329, 494],
    ]),
    0.75,
    "#23456b",
    4,
    0.12,
  )
  const SAI = 1
  const VOA = 2.5
  const FIMQ = VOA + fimP
  const W2 = tintaQ.canvas.width
  const H2 = tintaQ.canvas.height
  const limpo = tintaQ.getImageData(0, 0, W2, H2)
  const tex = (telaQ.material as THREE.ShaderMaterial).uniforms.uTex.value as THREE.CanvasTexture
  const feito = passos.map(() => 0)
  const alturaQ = 2
  const noQuadro = (px: number[], sobe: number, p: THREE.Vector3) =>
    telaQ.localToWorld(p.set((px[0] / W2 - 0.5) * alturaQ * (W2 / H2), (1 - px[1] / H2) * alturaQ, 0.015 + sobe))

  const risca2 = (i: number, u: number) => {
    const q = passos[i]
    const x = tintaQ
    const u0 = feito[i]
    if (u <= u0) {
      return false
    }
    feito[i] = u
    x.save()
    x.lineCap = x.lineJoin = "round"
    if (q.pinga) {
      for (let k = Math.floor(u0 * 8); k < Math.floor(u * 8); k++) {
        const s = sorteio(i * 31 + k)
        x.globalAlpha = 0.2
        x.fillStyle = q.cor
        x.beginPath()
        for (let j = 0; j <= 14; j++) {
          const a = (j / 14) * 6.283
          const e = q.w * (0.55 + 0.42 * (k / 7)) * (0.9 + 0.12 * Math.sin(a * 3 + i) + 0.12 * s())
          x.lineTo(q.p[0][0] + Math.cos(a) * e, q.p[0][1] + Math.sin(a) * e)
        }
        x.fill()
      }
    } else {
      const n = q.p.length - 1
      const a = Math.floor(u0 * n)
      const z1 = Math.ceil(u * n)
      x.globalAlpha = 0.9
      x.strokeStyle = q.cor
      x.lineWidth = q.w
      x.beginPath()
      for (let k = a; k <= z1; k++) {
        x.lineTo(q.p[k][0], q.p[k][1])
      }
      x.stroke()
    }
    x.restore()
    return true
  }

  const naMao = new THREE.Quaternion()
  const noCopo = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d1)
  const fora = ponta0.clone().addScaledVector(d1, 1.05)
  const pega = new V3()
  const larga = new V3()
  const aux = new V3()
  let c = -1
  let pronto2 = false
  const guardado = () => {
    pin.position.copy(ponta0)
    pin.quaternion.copy(noCopo)
  }
  guardado()

  vivos.push((_t, dt) => {
    if (!g.visible) {
      if (c >= 0) {
        c = -1
        feito.fill(0)
        tintaQ.putImageData(limpo, 0, 0)
        tex.needsUpdate = true
        guardado()
      }
      return
    }
    const q = passeio.volteia ? passeio.andadoGuia - VOLTA_D : 0
    if (c < 0 && q > (emPe0 ? 50 : 55)) {
      c = 0
      if (dt && !calmo.matches && q < 90) {
        som.current?.brota(2, limita((passeio.naTela(aux.copy(ponta0)).x / passeio.largura) * 2 - 1, -1, 1) * 0.6)
      }
    }
    if (c < 0 || c > FIMQ + 3) {
      return
    }
    if (!pronto2) {
      pronto2 = true
      telaQ.updateWorldMatrix(true, false)
      naMao.setFromUnitVectors(new V3(0, 1, 0), new V3(-0.5, 0.42, -0.76).normalize().transformDirection(telaQ.matrixWorld))
      noQuadro(passos[0].p[0], 0.12, pega)
      noQuadro(passos[passos.length - 1].p.at(-1)!, 0.12, larga)
    }
    if (calmo.matches) {
      c = FIMQ + 9
      passos.forEach((_, i) => risca2(i, 1))
      tex.needsUpdate = true
      return guardado()
    }
    c += Math.min(dt, 0.05)
    const arco2 = (a: THREE.Vector3, z1: THREE.Vector3, u: number) =>
      pin.position.lerpVectors(a, z1, u).addScaledVector(aux.set(0, 1, 0), 0.34 * Math.sin(Math.PI * u))
    if (c < SAI) {
      pin.position.lerpVectors(ponta0, fora, suave(c / SAI))
      pin.quaternion.copy(noCopo)
      return
    }
    if (c < VOA) {
      const u = suave((c - SAI) / (VOA - SAI))
      arco2(fora, pega, u)
      pin.quaternion.slerpQuaternions(noCopo, naMao, u)
      return
    }
    if (c >= FIMQ) {
      passos.forEach((_, i) => risca2(i, 1) && (tex.needsUpdate = true))
      const u = suave(faixa(c - FIMQ, 0, 1.6))
      const w = suave(faixa(c - FIMQ, 1.6, 2.7))
      arco2(larga, fora, u)
      if (w > 0) {
        pin.position.lerpVectors(fora, ponta0, w)
      }
      pin.quaternion.slerpQuaternions(naMao, noCopo, u)
      return
    }
    const r = c - VOA
    let i = passos.findIndex((x) => r < x.de + x.dura)
    if (i < 0) {
      i = passos.length - 1
    }
    for (let k = 0; k < i; k++) {
      if (risca2(k, 1)) {
        tex.needsUpdate = true
      }
    }
    const s = passos[i]
    const u = limita((r - s.de) / s.dura)
    if (r < s.de) {
      const an = i ? passos[i - 1].p.at(-1)! : s.p[0]
      const de = i ? passos[i - 1].de + passos[i - 1].dura : 0
      const w = suave(limita((r - de) / Math.max(0.01, s.de - de)))
      noQuadro([mix(an[0], s.p[0][0], w), mix(an[1], s.p[0][1], w)], 0.02 + 0.1 * Math.sin(Math.PI * w), pin.position)
    } else {
      if (!feito[i] && !s.pinga) {
        som.current?.pincelada(s.dura, limita((passeio.naTela(aux.copy(pin.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.5)
      }
      if (risca2(i, Math.max(0.01, u))) {
        tex.needsUpdate = true
      }
      const x = u * (s.p.length - 1)
      const k = Math.min(s.p.length - 1, Math.floor(x))
      const z1 = s.p[Math.min(s.p.length - 1, k + 1)]
      noQuadro([mix(s.p[k][0], z1[0], x - k), mix(s.p[k][1], z1[1], x - k)], 0, pin.position)
    }
    pin.quaternion.copy(naMao)
  })

  {
    const b = fv(39, 3.9, 0, -0.9, 1.5)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.7, 0.8, 0.5, 26)), em(0, 0.25, 0), { angulo: 50 })
    cla.por(
      lateS(
        [
          [0, 0.5],
          [0.36, 0.5],
          [0.4, 0.62],
          [0.33, 0.95],
          [0.2, 1.14],
          [0, 1.16],
        ],
        24,
      ),
      b,
      { angulo: 80 },
    )
    cla.por(guardaGeo(new THREE.SphereGeometry(0.3, 22, 16).scale(1, 0.92, 0.96)), em(0, 1.34, 0.06), { angulo: 90 })
    cla.por(guardaGeo(new THREE.SphereGeometry(0.13, 16, 12).scale(1.1, 0.8, 1)), em(0, 1.26, 0.33), { angulo: 90 })
    Es.por(guardaGeo(new THREE.SphereGeometry(0.045, 10, 8)), em(0, 1.32, 0.45), { angulo: 90 })
    for (const s of [-1, 1]) {
      cla.por(
        guardaGeo(new THREE.SphereGeometry(0.12, 14, 10).scale(0.5, 1.4, 0.8)),
        em(s * 0.29, 1.3, 0.02, 0, 1, 0, s * 0.25),
        { angulo: 90 },
      )
      cla.por(guardaGeo(new THREE.SphereGeometry(0.1, 12, 9).scale(0.9, 0.7, 1.3)), em(s * 0.17, 0.56, 0.32), { angulo: 90 })
      Es.por(guardaGeo(new THREE.TorusGeometry(0.105, 0.016, 7, 22)), em(s * 0.125, 1.42, 0.36), { angulo: 80 })
    }
    Es.por(caixaGeo(0.06, 0.02, 0.02), em(0, 1.42, 0.38))
  }
}
