import * as THREE from "three"
import { CHAO, PENSA_D, PENSA_G, VOLTA_D, VOLTA_G, lugar, raia, trilhoX } from "../../caminho/trilho"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Palavras } from "../comum/palavras"
import type { Base } from "../contexto"
import type { Caminhada } from "./caminhada"
import { faixa, limita, mix } from "../../util/conta"

export function montaCamera(cenario: Base & Terreno & Plantio & Palavras & Caminhada) {
  const {
    passeio,
    raizEl,
    calmo,
    INI,
    porta,
    ACHADOS,
    FRASES,
    cam,
    base,
    ambiente,
    relevo,
    platao,
    emCreditos,
    CAIS,
    latPasso,
    toque,
    alcance,
    deY,
    fimS,
    gP,
    aberta,
    naBeira,
    esperas,
    TORII,
    vetor2,
    recuoC,
    deS,
    pista,
    OI,
  } = cenario
  const ceuAlvo = () => limita((-raizEl.getBoundingClientRect().top - alcance()) / (innerHeight * 0.7))

  const alvo = () => {
    const q = deY(-raizEl.getBoundingClientRect().top)
    if (!calmo.matches) {
      return q
    }
    const p = [
      INI,
      ...(porta > INI ? [porta] : []),
      ...ACHADOS.filter((a) => a.p === undefined).map((a) => a.d - 5.5),
      ...calmas(),
      fimS(),
    ]
    return p.reduce((a, b) => (Math.abs(b - q) < Math.abs(a - q) ? b : a))
  }

  const noCais = () => CHAO + (passeio.volteia ? VOLTA_G : 0) + gP()

  const calmas = () => {
    return emCreditos
      ? [
          ...FRASES.filter((f) => f.d < CHAO && aberta(f)).map((f) =>
            Math.min(CHAO + (passeio.volteia ? VOLTA_G : 0) + gP(), naBeira(f) - 9),
          ),
          ...esperas(),
          ...(passeio.volteia ? [TORII + 1 + gP()] : []),
          noCais(),
        ]
      : [...esperas(), 371.8, 381]
  }

  const DESCE_PE = 0.08

  passeio.naTela = (p: THREE.Vector3) => {
    vetor2.copy(p).applyMatrix4(cam.matrixWorldInverse)
    const prof = -vetor2.z
    vetor2.applyMatrix4(cam.projectionMatrix)
    return { x: (vetor2.x * 0.5 + 0.5) * passeio.largura, y: (-vetor2.y * 0.5 + 0.5) * passeio.altura, prof }
  }

  const larg = (n: HTMLElement) => {
    let k = base.tamanhos.get(n)
    if (!k) {
      k = [n.offsetWidth, n.offsetHeight]
      if (k[0]) {
        base.tamanhos.set(n, k)
      }
    }
    return k
  }
  const palcoEl = raizEl.querySelector<HTMLElement>(".nv-palco")!

  passeio.mostra = (n: HTMLElement, o: number) => {
    if (o < 0.01 && n.style.visibility === "hidden") {
      return
    }
    n.style.opacity = o.toFixed(3)
    n.style.visibility = o < 0.01 ? "hidden" : "visible"
  }

  const pose = (d: number, olho: THREE.Vector3, alvoV: THREE.Vector3) => {
    const sc =
      (passeio.volteia || passeio.volteiaP ? (emCreditos ? Math.min(passeio.posB, noCais()) : passeio.posB) : d) + recuoC(d)
    const dc = deS(sc)
    const s0 = passeio.tiraP(sc)
    const v1 = faixa(d, 111, 126) * (1 - faixa(d, 130, 148))
    const v2v = faixa(d, 263, 278) * (1 - faixa(d, 283, 303))
    const v3 = emCreditos ? 0 : faixa(d, 401, 410)
    const cais = emCreditos ? faixa(d, 396, 408.5) : 0
    pista(
      sc,
      (passeio.emPe ? 5 : 12) * v2v + (emCreditos ? 0 : passeio.ladoV * raia(dc + 5) * (passeio.emPe ? 0.85 : 0.75)),
      0,
      olho,
    )
    const solo = ambiente.abismo && d > 276 && d < 328 ? 0 : Math.max(0, relevo(olho.x, olho.z))
    const altura =
      -0.62 * cais +
      mix(2.5, 1.9, faixa(d, 20, 56)) +
      1.6 * faixa(d, 236, 262) * (1 - faixa(d, 276, 292)) +
      0.7 * faixa(d, 292, 304) * (1 - faixa(d, 316, 330)) +
      0.5 * faixa(d, 380, 408)
    const voa = 8.5 * v1 + 11 * v2v + 5 * v3
    olho.y = solo + voa + altura
    pista(
      sc +
        15 -
        (passeio.emPe && passeio.volteia
          ? 7.5 * faixa(s0, VOLTA_D - 12, VOLTA_D + 4) * (1 - faixa(s0, VOLTA_D + VOLTA_G - 12, VOLTA_D + VOLTA_G + 2))
          : 0) -
        (passeio.emPe && passeio.volteiaP
          ? 6 * faixa(sc, PENSA_D - 12, PENSA_D + 4) * (1 - faixa(sc, PENSA_D + PENSA_G - 12, PENSA_D + PENSA_G + 2))
          : 0),
      emCreditos ? 0 : passeio.ladoV * raia(dc + (passeio.emPe ? 9 : 11)) * (passeio.emPe ? 1.05 : 0.8),
      0,
      alvoV,
    )
    alvoV.y =
      olho.y +
      mix(2.6, 0.9, faixa(d, 26, 58)) +
      1.6 * (emCreditos ? faixa(d, 106, 120) * (1 - faixa(d, 152, 166)) : faixa(d, 186, 200) * (1 - faixa(d, 232, 246))) -
      (ambiente.abismo ? 1.7 : 0) * faixa(d, 286, 298) * (1 - faixa(d, 312, 326)) +
      (emCreditos ? -0.35 : 1.45) * faixa(d, 399, 410) -
      6.2 * v1 -
      8 * v2v -
      4.4 * v3
    return {
      dc,
      sc,
      solo,
      voa,
      v1,
      v2v,
      v3,
      rola: limita((trilhoX(d + 9) - trilhoX(d - 9)) * -0.004, -0.04, 0.04) + 0.045 * v1 - 0.055 * v2v,
    }
  }

  const VAI_D = 412.6
  const rotaB = new THREE.CatmullRomCurve3(
    [
      [-0.35, VAI_D],
      [-0.7, 413.9],
      [-1.42, 415.4],
      [-1.5, 416.5],
      [-1.2, 417.15],
      [-0.46, CAIS.banco + 0.36],
    ].map(([l, dd]) => new THREE.Vector3(l, 0, dd)),
    false,
    "centripetal",
  )
  const VAI_L = rotaB.getLength()

  const guiaEm = (d: number, sc: number, voa: number, v3: number, p: THREE.Vector3) => {
    const frente =
      (platao ? 9 : 9 + (passeio.emPe ? 43 : 30) * Math.pow(1 - limita(d / (passeio.emPe ? 46 : 40)), passeio.emPe ? 1.1 : 1.3)) +
      1.2 * faixa(d, 384, 404) +
      voa * 0.9 +
      7 * v3 +
      (emCreditos ? 5.2 * faixa(d, 392, 403) : 0)
    let desvio = -0.5
    for (const a of ACHADOS) {
      if (a.p === undefined) {
        desvio = mix(
          desvio,
          a.lado > 0 ? (passeio.emPe ? -0.7 : -1.3) : passeio.emPe ? 1.2 : 1.9,
          faixa(d, a.d - 26, a.d - 15) * (1 - faixa(d, a.d + 1, a.d + 12)),
        )
      }
    }

    const s0 = passeio.tiraP(sc)
    const oi =
      emCreditos && passeio.volteia
        ? [
            [OI, 4],
            [TORII, 6.5],
          ].reduce((n, [a, q]) => n + limita(s0 - a, 0, q) * (1 - limita((s0 - a - q) / 11)), 0) -
          3.8 * faixa(s0, TORII - 11.6, TORII - 1.6) * (1 - faixa(s0, TORII + 8, TORII + 20))
        : 0
    const sg = Math.min(sc + frente - oi, (emCreditos ? VAI_D + VAI_L : 431.4) + (passeio.volteia ? VOLTA_G : 0) + gP())
    const dg = deS(sg)
    const g0 = passeio.tiraP(sg)
    if (ambiente.abismo) {
      desvio = mix(desvio, limita(desvio, -0.35, 0.35), faixa(dg, 274, 280) * (1 - faixa(dg, 327, 332)))
    }
    if (!emCreditos) {
      desvio = mix(
        mix(desvio, 0, faixa(dg, 366, 374) * (1 - faixa(dg, 396, 402))) + passeio.ladoV * raia(dg),
        latPasso(dg),
        faixa(dg, 399.5, 404.3),
      )
    }
    const cruz = deS(sc)
    desvio +=
      passeio.ladoV *
      0.95 *
      faixa(cruz, passeio.garfo.de, passeio.garfo.para) *
      (1 - faixa(cruz, passeio.garfo.trava, passeio.garfo.trava + 7))
    if (emCreditos && passeio.volteia) {
      desvio = mix(
        desvio,
        passeio.emPe ? 0.75 : 1.05,
        faixa(g0, VOLTA_D - 8, VOLTA_D - 1) * (1 - faixa(g0, VOLTA_D + 21, VOLTA_D + 31)),
      )
    }
    if (emCreditos && passeio.volteia) {
      desvio = mix(
        desvio,
        passeio.emPe ? -1.25 : -1.45,
        faixa(g0, TORII + 1.4, TORII + 7.4) * (1 - faixa(g0, TORII + 13.9, TORII + 19.4)),
      )
    }
    if (emCreditos && passeio.volteia && passeio.emPe) {
      desvio = mix(desvio, 0.95, faixa(g0, VOLTA_D + 84, VOLTA_D + 92) * (1 - faixa(g0, VOLTA_D + 102, VOLTA_D + 110)))
    }
    if (passeio.volteiaP) {
      desvio = mix(
        desvio,
        passeio.emPe ? 1.05 - 2.2 * faixa(sg - PENSA_D, 119, 127) * (1 - faixa(sg - PENSA_D, 168, 176)) : 1.1,
        faixa(sg, PENSA_D + 6, PENSA_D + 16) * (1 - faixa(sg, PENSA_D + PENSA_G - 16, PENSA_D + PENSA_G - 4)),
      )
    }
    const lat = mix(0, desvio, faixa(d, 20, 56))
    pista(sg, lat, 0, p)
    return { dg, lat, sg }
  }

  const pertinho = (p: THREE.Vector3) => {
    guiaEm(0, passeio.emPe ? -13 : 0, 0, 0, vetor2)
    return lugar(passeio.emPe ? -1.5 : 12.2, passeio.emPe ? -0.72 : toque && passeio.altura <= 520 ? 1.18 : 2.2, 0, p)
      .sub(vetor2)
      .setY(0)
  }

  const desl = new THREE.Vector3()
  const deslAlvo = new THREE.Vector3()
  const rumoDesl = { v: 0, k: 0 }
  passeio.banco = { s: 0, quer: 0, antes: 0, solta: false, u: 0, b: 0, junto: 0, olha: 0, anda: 0, lado: 1, rumo: NaN }
  return {
    ceuAlvo,
    alvo,
    noCais,
    calmas,
    DESCE_PE,
    larg,
    palcoEl,
    pose,
    VAI_D,
    rotaB,
    VAI_L,
    guiaEm,
    pertinho,
    desl,
    deslAlvo,
    rumoDesl,
  }
}

export type Camera = ReturnType<typeof montaCamera>
