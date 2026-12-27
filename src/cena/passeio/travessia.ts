import * as THREE from "three"
import { giro } from "../../caminho/trilho"
import type { Ferramentas } from "../base/ferramentas"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Acabamento } from "../comum/acabamento"
import type { Portal } from "../comum/portal"
import type { Base } from "../contexto"
import type { Ext, Inst } from "../motor"
import type { Totens } from "../mundos/kant/totens"
import type { Camera } from "./camera"
import type { Caminhada } from "./caminhada"
import type { Passagem } from "./passagem"
import type { Quadro } from "../quadro/quadro"
import type { Passa } from "../tipos"
import { faixa, limita, mix, suave } from "../../util/conta"

export function montaTravessia(
  cenario: Base & Terreno & Totens & Plantio & Ferramentas & Portal & Acabamento & Caminhada & Camera & Quadro & Passagem,
) {
  const {
    passeio,
    site,
    relevo,
    cam,
    outro,
    ambiente,
    base,
    calmo,
    cv,
    totens,
    AGUA,
    voltaCurta,
    portalC,
    noArco2,
    ARCO,
    janela,
    pista,
    alvoV,
    olho,
    vetor2,
    balancoMouse,
    deslAlvo,
    desl,
    quadro,
    xo,
    xa,
    xg,
    tg,
    cantos,
  } = cenario
  const { som, setMundo } = site
  const chaoAqui = (x: number, zz: number) => Math.max(AGUA - (passeio.metro > 400 ? 0.56 : 0), relevo(x, zz) + 0.03)

  const abrePortal = () => {
    const B = new THREE.Vector3()
    const n = new THREE.Vector3()
    const p0 = passeio.andante.position.clone()
    const frente = passeio.vetor.set(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize().clone()
    const naBalsa = (passeio.balsa as { y: (dg: number) => number | null } | null)?.y(passeio.metroGuia) != null
    const longe = naBalsa ? 4.4 : 6.6
    const latP = Math.abs(passeio.desvioGuia) > 2.4 ? passeio.desvioGuia : passeio.desvioGuia * 0.35
    if (!outro && passeio.pos < 16) {
      B.copy(p0).addScaledVector(frente, longe)
    } else {
      pista(passeio.andadoGuia + longe, latP, 0, B)
    }

    n.copy(p0)
      .sub(B)
      .setY(0)
      .normalize()
      .lerp(frente.clone().negate(), Math.abs(passeio.desvioGuia) > 2.4 ? 0.1 : 0.5)
      .normalize()
    const db = passeio.metroGuia + longe
    const chaoB =
      ambiente.abismo && db > 279 && db < 327
        ? 0.16
        : naBalsa
          ? AGUA + 0.02
          : (passeio.teclado?.topo(db, latP) ?? chaoAqui(B.x, B.z))
    B.y = chaoB
    const { g, bocaM, fitaM } = portalC!
    g.position.copy(B)
    g.rotation.y = Math.atan2(n.x, n.z)
    g.visible = true
    bocaM.uniforms.uF.value = 0
    bocaM.blending = THREE.NormalBlending
    fitaM.uniforms.uK.value = 0
    const a0 = alvoV.clone().sub(olho).normalize().multiplyScalar(30).add(cam.position)

    const atras = longe + (passeio.emPe ? 5.6 : 4.9)
    const oB = B.clone().addScaledVector(n, atras)
    oB.y = Math.max(chaoB, p0.y, ambiente.abismo ? -9 : relevo(oB.x, oB.z)) + 2.3
    passeio.passa = {
      oA: cam.position.clone(),
      aA: a0,
      T: new THREE.Matrix4(),
      Ti: new THREE.Matrix4(),
      M: null,
      t: 0,
      B,
      n,
      p0,
      o0: oB,
      a0: B.clone().setY(chaoB + (passeio.emPe ? 2.9 : 2.75)),
      rumo0: passeio.movAntes?.rumo ?? 0,
      z0: passeio.euler.z,
      chaoB,
      gira: 0,
      us: 0.5,
      uc: 0.5,
      o1: new THREE.Vector3(),
      a1: new THREE.Vector3(),
      z1: 0,
      olhar: 0,
      som: 0,
    }
    passeio.voo = passeio.viagem = null
    passeio.pediu = 0
    deslAlvo.copy(desl)
  }

  const tracaPortal = (q: Passa, M: Inst) => {
    const e = M.entrada()
    const E = q.B.clone().addScaledVector(q.n, 0.45)
    const giraP = portalC!.g.rotation.y
    q.M = M
    q.gira = Math.atan2(-(e.a.x - e.o.x), -(e.a.z - e.o.z)) - giraP
    q.T.makeTranslation(e.o.x, e.solo, e.o.z)
      .multiply(new THREE.Matrix4().makeRotationY(q.gira))
      .multiply(new THREE.Matrix4().makeTranslation(-E.x, -(q.chaoB - 0.03), -E.z))

    {
      let sobra = 0
      const dir = new THREE.Vector3(q.n.z, 0, -q.n.x)
      for (const x of [-2.3, -1.2, 0, 1.2, 2.3]) {
        for (const w of [0, -0.8]) {
          passeio.vetor.copy(q.B).addScaledVector(dir, x).addScaledVector(q.n, w)
          passeio.vetor.y =
            ambiente.abismo || passeio.teclado ? q.chaoB : Math.min(q.chaoB, chaoAqui(passeio.vetor.x, passeio.vetor.z))
          passeio.vetor.applyMatrix4(q.T)
          sobra = Math.max(sobra, M.piso(passeio.vetor.x, passeio.vetor.z) - passeio.vetor.y + 0.14)
        }
      }
      q.T.multiply(new THREE.Matrix4().makeTranslation(0, Math.min(sobra, 1.2), 0))
    }
    q.Ti.copy(q.T).invert()
    q.o1.copy(e.o).applyMatrix4(q.Ti)
    q.a1.copy(e.a).applyMatrix4(q.Ti)
    q.z1 = e.z
    const g1 = e.g.clone().applyMatrix4(q.Ti).setY(0)
    const chao = (x: THREE.Vector3) => x.clone().setY(0)
    const P = (w: number) => chao(q.B).addScaledVector(q.n, w)
    q.ela = new THREE.CatmullRomCurve3([chao(q.p0), P(1.4), P(-2.5), g1], false, "centripetal")
    const longe = chao(q.o0).distanceTo(chao(q.B))
    q.cam = new THREE.CatmullRomCurve3(
      [chao(q.o0), P(Math.max(2, longe * 0.5)).lerp(chao(q.o0), 0.12), P(Math.min(3, longe * 0.25)), chao(q.o1)],
      false,
      "centripetal",
    )
    for (let i = 0; i <= 200; i++) {
      if (
        q.ela
          .getPointAt(i / 200, vetor2)
          .sub(q.B)
          .setY(0)
          .dot(q.n) < 0
      ) {
        q.uc = i / 200
        break
      }
    }
    q.us = limita(1 - 8 / Math.max(1, longe), 0.32, 0.7)
    q.olhar =
      -voltaCurta(q.gira - e.giro + giro(passeio.metro)) *
        (1 / (2 * Math.tan(((passeio.emPe ? 66 : 54) * Math.PI) / 360))) *
        0.8 +
      (e.d - passeio.metro) * 0.0035
  }

  const ANDA = 3.8
  const SAI = 1.95
  const ponta = new THREE.Vector3()
  const pontaD = new THREE.Vector3()

  const passaPortal = (t: number, dt: number) => {
    const q = passeio.passa!
    const { g, boca, bocaM, fitaM, pincel } = portalC!
    if (!q.M) {
      const M = base.prontos.get("creditos")
      if (M) {
        tracaPortal(q, M)
      } else {
        passeio.constroi("creditos", 14)
      }
    }
    q.t = q.M ? q.t + dt : Math.min(1.35, q.t + dt * (q.t > 1 ? 0.25 : 1))
    const T = q.t
    const k = suave(limita((T - 0.5) / 1.2))
    const abre2 = limita((T - 1.35) / 1.15)
    const tau = limita((T - SAI) / ANDA)
    const s1 = 0.75
    const u = (3 - s1) * tau * tau + (s1 - 2) * tau * tau * tau
    fitaM.uniforms.uK.value = k
    const lado = limita((passeio.naTela(noArco2(k, ponta).applyMatrix4(g.matrixWorld)).x / passeio.largura) * 2 - 1, -1, 1)
    som.current?.entrada("creditos", k, dt, lado)
    if (abre2 > 0 && q.som < 1) {
      q.som = 1
      som.current?.portal()
    }

    {
      const chega = suave(limita(T / 0.5))
      const some2 = limita((T - 1.72) / 0.75)
      const v0 = noArco2(k, ponta)
      noArco2(Math.min(1, k + 0.02), pontaD).sub(noArco2(Math.max(0, k - 0.02), vetor2))
      pincel.visible = some2 < 1 && T > 0.01
      const w = suave(some2)
      v0.y = Math.max(v0.y, 0.8)
      pincel.position.set(v0.x + (1 - chega) * 1.5, v0.y + (1 - chega) * 7.5, 0.16 + (1 - chega) * 3)
      if (some2 > 0) {
        pincel.position.set(
          mix(v0.x, 0.2, w),
          v0.y + 7.2 * w * (1 - 0.62 * w),
          0.16 + 1.9 * Math.sin(Math.PI * Math.min(1, w * 1.25)) * (w < 0.8 ? 1 : 0) - 6 * faixa(w, 0.72, 1),
        )
      }
      pincel.rotation.set(0.62 - 2.1 * w, 0, -0.5 + 0.3 * (pontaD.x > 0 ? 1 : 0) * k + 0.3 * (1 - chega))
    }
    const f = bocaM.uniforms.uF
    f.value = calmo.matches ? 1 : abre2
    bocaM.blending = f.value === 1 ? THREE.NoBlending : THREE.NormalBlending
    boca.visible = abre2 > 0 && !!q.M

    if (q.cam && q.ela) {
      q.cam.getPointAt(u, xo)
      xo.y = mix(q.o0.y, q.o1.y, suave(u))
      if (!ambiente.abismo) {
        xo.y = Math.max(xo.y, relevo(xo.x, xo.z) + 1.3 * Math.min(1, u * 9) * (1 - faixa(u, 0.85, 1)))
      }
      xa.lerpVectors(q.a0, q.a1, suave(faixa(u, 0, 0.85)))
      const ue = u < q.us ? q.uc * Math.pow(u / q.us, 1.05) : q.uc + ((u - q.us) / (1 - q.us)) * (1 - q.uc)
      q.ela.getPointAt(ue, xg)
      q.ela.getTangentAt(ue, tg)
    } else {
      xo.copy(q.o0)
      xa.copy(q.a0)
      xg.copy(q.p0)
      tg.copy(q.n).negate()
    }
    {
      const w = suave(limita(T / 1.5))
      if (w < 1) {
        xo.lerpVectors(q.oA, xo, w)
        xa.lerpVectors(q.aA, xa, w)
      }
    }
    const vaiK = limita(1 - Math.hypot(xg.x - q.B.x, xg.z - q.B.z) / Math.max(0.1, Math.hypot(q.p0.x - q.B.x, q.p0.z - q.B.z)))
    const lado2 = passeio.vetor.copy(xg).sub(q.B).setY(0).dot(q.n)
    const aqui =
      u <= 0
        ? q.p0.y
        : Math.max(
            mix(q.p0.y, q.chaoB, vaiK),
            ambiente.abismo && passeio.metroGuia > 270 && passeio.metroGuia < 332
              ? -9
              : passeio.teclado
                ? -9
                : chaoAqui(xg.x, xg.z),
          )
    let la = aqui
    if (q.M) {
      passeio.vetor.set(xg.x, 0, xg.z).applyMatrix4(q.T)
      la = passeio.vetor.set(passeio.vetor.x, q.M.piso(passeio.vetor.x, passeio.vetor.z), passeio.vetor.z).applyMatrix4(q.Ti).y
    }
    xg.y = mix(la, aqui, faixa(lado2, -1.4, 1.4))
    if (!outro) {
      xg.sub(desl)
    }
    const anda = u > 0 && u < 1 ? faixa(u, 0, 0.05) : 0
    passeio.ritmo += (anda * 0.95 - passeio.ritmo) * (1 - Math.exp(-dt * 6))
    passeio.passo += dt * (3 + 2.7 * passeio.ritmo) * faixa(passeio.ritmo, 0.02, 0.25)
    passeio.velocidade = 0
    passeio.corre *= Math.exp(-dt * 3)
    passeio.olhaPara = passeio.sentido = 1
    const rumoT = Math.atan2(-tg.x, -tg.z) + Math.PI
    const x: Ext = {
      o: xo,
      a: xa,
      z: mix(mix(q.z0, 0, suave(limita(T / 1.5))), q.z1, suave(u)),
      g: xg,
      rumo: q.rumo0 + voltaCurta(rumoT - q.rumo0) * suave(limita((T - 0.25) / 1.1)),
      m: outro ? 0 : passeio.metro,
      dono: true,
      olhar: q.olhar * faixa(u, 0.1, 1),
    }
    const mv0 = passeio.movAntes
    if (q.M && mv0 && boca.visible) {
      let area = [0, 0, cv.width, cv.height]
      if (u < 0.7) {
        g.updateMatrixWorld(true)
        const s2 = cantos.map((c, i) =>
          passeio.naTela(c.set(i % 2 ? ARCO.r : -ARCO.r, i > 1 ? ARCO.reto + ARCO.r : -0.4, 0).applyMatrix4(g.matrixWorld)),
        )
        const pr = cv.width / passeio.largura
        const fg = 24
        if (s2.every((c) => c.prof > 0.5)) {
          const x0 = Math.max(0, Math.floor(Math.min(...s2.map((c) => c.x)) * pr - fg))
          const x1 = Math.min(cv.width, Math.ceil(Math.max(...s2.map((c) => c.x)) * pr + fg))
          const y0 = Math.max(0, Math.floor(cv.height - Math.max(...s2.map((c) => c.y)) * pr - fg))
          const y1 = Math.min(cv.height, Math.ceil(cv.height - Math.min(...s2.map((c) => c.y)) * pr + fg))
          area = [x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0)]
        }
      }
      const c = Math.cos(q.gira)
      const z2 = Math.sin(q.gira)
      const gl = xg.clone()
      if (!outro) {
        gl.add(desl)
      }
      const y: Ext = {
        ...x,
        mv: balancoMouse,
        o: xo.clone().applyMatrix4(q.T),
        a: xa.clone().applyMatrix4(q.T),
        g: gl.applyMatrix4(q.T),
        rumo: mv0.rumo + q.gira,
        mov: { ...mv0, rumo: mv0.rumo + q.gira, wx: mv0.wx * c + mv0.wz * z2, wz: -mv0.wx * z2 + mv0.wz * c, dt },
      }
      cam.updateMatrixWorld()
      q.M.espia(y, t, dt, q.B.clone().applyMatrix4(q.T), q.n.clone().transformDirection(q.T), area)
      bocaM.uniforms.uJan.value = janela.texture
    }
    if (q.M && u > 0.93) {
      x.tinta = q.M.tinta()
    }
    quadro(t, dt, x)
    if (tau >= 1) {
      passeio.partiu = true
      passeio.passa = null
      g.visible = false
      passeio.clicou = true
      base.passagem = { ...passeio.estado(), m: 0, vel: 0, auto: "anda", portal: true }
      passeio.endereco("creditos")
      setMundo("creditos")
    }
  }

  const fechaTotens = (dt: number) =>
    totens.forEach((q) => {
      if (!q || !q.boca.visible) {
        return
      }
      const f = q.m.uniforms.uF
      q.m.blending = THREE.NormalBlending
      f.value *= Math.exp(-dt * 5)
      if (f.value < 0.02) {
        f.value = 0
        q.boca.visible = false
      }
    })

  return { abrePortal, passaPortal, fechaTotens }
}

export type Travessia = ReturnType<typeof montaTravessia>
