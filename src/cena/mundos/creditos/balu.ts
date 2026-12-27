import * as THREE from "three"
import { VOLTA_D, VOLTA_G, VOLTA_N, lugar } from "../../../caminho/trilho"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Ovelhas } from "../../base/ovelhas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Volta } from "./volta"
import { ASSENTO } from "../../../figuras/menina"
import { faixa, limita, mix, suave } from "../../../util/conta"

export function* montaBalu(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Esculturas & Ovelhas & Volta) {
  const {
    passeio,
    site,
    cena,
    calmo,
    relevo,
    pinta,
    V3,
    CAIS,
    AGUA,
    DECK,
    passarela,
    guardaGeo,
    saltador,
    vivos,
    voltaCurta,
    bola,
    loft,
    sombraOv,
    sombraOvM,
    balu,
    CAIXA,
  } = cenario
  const { som } = site
  const pelo = pinta({ bicho: true, tinta: ["#f0913f", "#a24a1f"] })
  const claroB = pinta({ bicho: true, tinta: ["#fbd6a0", "#cc8648"] })
  const pretoB = pinta({ tinta: ["#3a2a2c", "#1a1114"] })
  const lingua = pinta({ tinta: ["#ef8f8f", "#b9505c"] })

  const fofo = (rx: number, ry: number, rz: number, pontas = 1) =>
    bola(52, 36, (v) => {
      const a = Math.atan2(v.z, v.x)
      const k =
        1 +
        pontas * (0.05 * Math.sin(a * 9 + v.y * 7) + 0.045 * Math.sin(a * 15 - v.y * 11 + 1) + 0.03 * Math.sin(v.y * 19 + a * 4))
      return v.multiplyScalar(k).set(v.x * rx, v.y * ry, v.z * rz)
    })

  const corpoB = new THREE.Group()
  const cabB = new THREE.Group()
  const raboB = new THREE.Group()
  const mB = (pai: THREE.Object3D, q: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, zz: number) => {
    const o = new THREE.Mesh(q, m)
    o.position.set(x, y, zz)
    pai.add(o)
    return o
  }

  mB(corpoB, fofo(0.25, 0.185, 0.175), pelo, -0.03, 0, 0)
  mB(corpoB, fofo(0.165, 0.2, 0.17, 1.2), claroB, 0.14, 0.0, 0)
  mB(corpoB, fofo(0.17, 0.17, 0.16, 1.2), pelo, 0.12, 0.09, 0)
  mB(cabB, fofo(0.125, 0.115, 0.13, 0.9), pelo, 0, 0, 0)

  for (const s of [-1, 1]) {
    mB(cabB, fofo(0.07, 0.075, 0.06, 1), claroB, 0.035, -0.045, s * 0.07)
    const o = mB(
      cabB,
      loft(
        [
          [0, 0, 0.034, 0.03],
          [0.012, 0.04, 0.026, 0.022],
          [0.02, 0.082, 0.004],
        ],
        9,
      ),
      pelo,
      0.005,
      0.085,
      s * 0.068,
    )
    o.rotation.x = s * 0.22
    mB(cabB, guardaGeo(new THREE.SphereGeometry(0.0165, 12, 10)), pretoB, 0.108, 0.018, s * 0.047)
    mB(cabB, guardaGeo(new THREE.SphereGeometry(0.005, 8, 6)), claroB, 0.122, 0.026, s * 0.05)
  }

  mB(
    cabB,
    loft(
      [
        [0.06, -0.03, 0.055, 0.055],
        [0.12, -0.035, 0.038, 0.036],
        [0.165, -0.035, 0.022, 0.022],
        [0.175, -0.035, 0.006],
      ],
      12,
    ),
    claroB,
    0,
    0,
    0,
  )
  mB(cabB, guardaGeo(new THREE.SphereGeometry(0.0155, 12, 9).scale(0.8, 0.8, 1.1)), pretoB, 0.176, -0.022, 0)
  mB(cabB, guardaGeo(new THREE.SphereGeometry(0.02, 12, 8).scale(1.3, 0.3, 0.75)), lingua, 0.142, -0.066, 0).rotation.z = -0.35
  mB(raboB, fofo(0.115, 0.13, 0.1, 1.7), pelo, -0.02, 0.09, 0)
  mB(raboB, fofo(0.09, 0.085, 0.085, 1.7), claroB, 0.045, 0.19, 0)

  const patas = [
    [0.13, 0.07, 0],
    [0.13, -0.07, 0],
    [-0.15, 0.075, 1],
    [-0.15, -0.075, 1],
  ].map(([x, zz, k]) => {
    const o = new THREE.Group()
    mB(
      o,
      loft(
        [
          [0, 0.05, 0.05, 0.045],
          [k ? -0.015 : 0, -0.04, 0.036, 0.032],
          [0, -0.1, 0.026, 0.024],
          [0.012, -0.135, 0.032, 0.028],
          [0.014, -0.148, 0.01],
        ],
        9,
      ),
      k ? pelo : claroB,
      0,
      0,
      0,
    )
    o.position.set(x, 0.15, zz)
    balu.add(o)
    return o
  })

  corpoB.add(cabB, raboB)
  balu.add(corpoB)
  const somB = new THREE.Mesh(sombraOv, sombraOvM)
  somB.position.y = 0.02
  somB.scale.set(0.4, 1, 0.24)
  balu.add(somB)
  balu.scale.setScalar(1.05)
  balu.userData.quem = "Balu"
  cena.add(balu)
  const esperaEm = () => (passeio.volteia ? VOLTA_D + VOLTA_N + 133 : 400.8)
  const onde = new V3()
  let voltaB = 0
  let sB = 0
  let faseB = 0
  let andaB = 0
  let sentaB = 1
  let abanaB = 0
  let rumoB = 0
  let posto = false
  let latiu = 0
  let sac = 0
  let proxB = 0
  let noArB = 0
  let inclinaB = 0
  let esperaB = false
  const SALTOS = [
    [362.1, 363.6, 0.32],
    [366.7, CAIXA.d - 0.1, 0.62],
    [CAIXA.d + 0.2, 370.4, 0.34],
    [389, 390.7, 0.3],
  ] as const
  const pulaB = saltador(SALTOS.map((x) => [x[0], x[1]] as const))
  balu.rotation.order = "YXZ"
  const LADO_B = -1

  vivos.push((t2, dt) => {
    const ESPERA = esperaEm()
    const naPonta = CAIS.banco - 1.35 + (passeio.volteia ? VOLTA_G : 0)
    balu.visible = passeio.metro > (passeio.volteia ? 320 : 366)
    if (!balu.visible) {
      posto = false
      latiu = 0
      return
    }

    {
      const falta = ESPERA - passeio.tiraP(passeio.posB)
      const quer = falta < 19 ? (falta < 6.5 ? 2 : 1) : 0
      const lado = limita((passeio.naTela(passeio.vetor.copy(balu.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.5
      if (quer > latiu && dt) {
        latiu = quer
        som.current?.late(quer === 1 ? 2 : 3, quer === 1 ? 0.75 : 1, lado)
        sac = 1
        proxB = t2 + 16
      } else if (quer < latiu) {
        latiu = quer
      } else if (latiu === 2 && dt && t2 > proxB && passeio.metro < 400) {
        proxB = t2 + 17 + 9 * Math.abs(Math.sin(t2))
        som.current?.late(1, 0.5, lado)
        sac = 0.5
      }
      sac = Math.max(0, sac - dt * 1.7)
    }
    const q = Math.max(ESPERA, Math.min(passeio.andadoGuia - 0.35, naPonta))
    const v0 = posto && dt ? (q - sB) / Math.max(dt, 0.004) : 0
    sB = q
    posto = true
    const vB = esperaB ? 0 : v0
    faseB += Math.min(Math.abs(vB), 6) * dt
    const kk = 1 - Math.exp(-dt * 6)
    const andando = faixa(Math.abs(vB), 0.12, 1)
    const junto = faixa(q, ESPERA, ESPERA + 5)
    const chegaP = 1 - faixa(ESPERA - passeio.andadoGuia, 3, 9)
    andaB += (andando - andaB) * kk
    sentaB +=
      ((passeio.banco.b === 1 || q <= ESPERA + 0.02 || (andando < 0.05 && passeio.parado > 2.6 && q < naPonta - 0.1) ? 1 : 0) -
        sentaB) *
      (1 - Math.exp(-dt * 3.4))
    abanaB += (Math.max(chegaP, junto * 0.6) - abanaB) * kk
    const dB = passeio.deS0(q)
    const solto = !passeio.noArco0(q) && junto > 0.9
    if (!solto) {
      pulaB.zera()
    }
    const pB = solto ? pulaB.anda(dB, Math.abs(v0), dt) : null
    const pousaB = pB?.desvio ?? 0
    esperaB = !!pB?.espera

    {
      const pode = q > naPonta - 0.05 && passeio.banco.u > 0.92 && andaB < 0.2
      passeio.banco.b = calmo.matches
        ? +(passeio.banco.u > 0.92)
        : limita(passeio.banco.b + (pode || (passeio.banco.b > 0 && passeio.banco.u > 0.92) ? dt : -dt) / 0.62)
      passeio.banco.junto = passeio.banco.b === 1 ? passeio.banco.junto + dt : 0
    }

    let latB = mix(1.1, passeio.desvioGuia + 1.05, junto)
    let yB: number | null = null
    let sobeB = 0
    noArB = 0
    if (solto && dB > 359 && dB < 394) {
      const xB = dB + pousaB
      const perto = faixa(xB, 359, 362) * (1 - faixa(xB, 391, 394))
      const naCaixa = faixa(xB, 366.7, CAIXA.d - 0.2) * (1 - faixa(xB, CAIXA.d + 0.2, 370.4))
      latB = mix(mix(latB, 1.75, perto), CAIXA.l, naCaixa)
      const p0 = lugar(xB, latB, 0, passeio.vetor)
      const chaoB = Math.max(AGUA, relevo(p0.x, p0.z) + 0.02)
      const c0 = lugar(CAIXA.d, CAIXA.l, 0, passeio.vetor)
      const topoC = relevo(c0.x, c0.z) + 0.87
      const piso = (x: number) =>
        Math.abs(x - CAIXA.d) < 0.4
          ? topoC
          : (passeio.teclado?.topo(x, x > 366.6 && x < 367.4 ? 2.2 : limita(latB, -2, 2.2)) ?? chaoB)
      yB = piso(xB)
      if (pB && pB.i >= 0) {
        const w = pB.w
        const [a, b, h] = SALTOS[pB.i]
        yB = mix(piso(a), piso(b), suave(w)) + 4 * h * w * (1 - w)
        noArB = Math.sin(Math.PI * w)
        sobeB = Math.cos(Math.PI * w)
      } else {
        passeio.teclado?.topo(xB, limita(latB, -2, 2.2), 0.4)
      }
    }
    let xBanco = 0
    if (dB > 408) {
      latB = mix(latB, 0.5, faixa(dB, 410.5, 414.6))
      if (passeio.banco.b > 0) {
        const w = passeio.banco.b
        xBanco = 1.3 * suave(w)
        yB = mix(DECK, DECK + ASSENTO * 1.64, suave(w)) + 4 * 0.36 * w * (1 - w)
        if (w < 1) {
          noArB = Math.sin(Math.PI * w)
          sobeB = Math.cos(Math.PI * w)
        }
      }
    }
    passeio.pista0(q + pousaB + xBanco, latB, 0, onde)
    balu.position.set(onde.x, yB ?? Math.max(AGUA, passarela(dB), relevo(onde.x, onde.z) + 0.02), onde.z)
    inclinaB += (0.5 * sobeB * noArB - inclinaB) * (1 - Math.exp(-dt * 14))
    voltaB = v0 < -0.4 ? 1 : v0 > 0.4 || junto < 0.02 || q > naPonta - 0.1 ? 0 : voltaB
    const alvoR = passeio.giroS0(q) + Math.PI / 2 + (junto < 0.02 ? 1.9 * (1 - 0.35 * chegaP) : voltaB * Math.PI)
    rumoB += voltaCurta(alvoR - rumoB) * (dt ? 1 - Math.exp(-dt * 5) : 1)
    balu.rotation.y = rumoB
    balu.rotation.z = inclinaB
    somB.visible = noArB < 0.1
    const w = faseB * 7.4
    patas.forEach((p, i) => {
      const f = w + [0, Math.PI, Math.PI, 0][i]
      p.rotation.z = mix(0.62 * Math.sin(f) * andaB + (i > 1 ? 1.15 * sentaB : 0.06 * sentaB), i > 1 ? -0.85 : 0.8, noArB)
      p.position.y = 0.15 + 0.03 * Math.max(0, Math.cos(f)) * andaB - (i > 1 ? 0.055 * sentaB : 0)
    })
    corpoB.position.set(-0.02 * sentaB, 0.27 + 0.016 * Math.abs(Math.sin(w)) * andaB - 0.01 * sentaB, 0)
    corpoB.rotation.set(0, 0, 0.42 * sentaB + 0.03 * Math.sin(w * 2) * andaB)
    cabB.position.set(0.25 - 0.07 * sentaB, 0.2 + 0.035 * sentaB, 0)
    cabB.rotation.set(
      0.07 * Math.sin(t2 * 0.8) * sentaB,
      0.18 * Math.sin(t2 * 0.55) * (1 - andaB),
      -0.4 * sentaB + 0.05 * Math.sin(w * 2 + 1) * andaB + 0.34 * Math.abs(Math.sin(sac * 10)) * suave(sac * 1.6),
    )
    {
      const e1 = suave(faixa(passeio.banco.junto, 2.6, 4.8))
      if (e1) {
        corpoB.rotation.x = LADO_B * 0.2 * e1
        cabB.rotation.x += LADO_B * 0.42 * e1
        cabB.rotation.y *= 1 - e1
        cabB.rotation.z += 0.12 * e1
        corpoB.position.z = LADO_B * 0.05 * e1
      }
    }
    raboB.position.set(-0.24, 0.07, 0)
    raboB.rotation.set(0.34 * abanaB * Math.sin(t2 * 13), 0, -0.28 - 0.42 * sentaB)
  })

  yield
}
