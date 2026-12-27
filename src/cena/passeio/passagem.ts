import * as THREE from "three"
import { giro } from "../../caminho/trilho"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Acabamento } from "../comum/acabamento"
import type { Aguada } from "../comum/aguada"
import type { Base } from "../contexto"
import { type Estado, type Ext, type Inst, TRAJETO } from "../motor"
import type { Bolha } from "../mundos/kant/bolha"
import type { Totens } from "../mundos/kant/totens"
import type { Camera } from "./camera"
import type { Caminhada } from "./caminhada"
import type { Quadro } from "../quadro/quadro"
import { CHEGA, PORTAIS } from "../../pensadores/portais"
import { faixa, limita, mix, suave } from "../../util/conta"

type Rota = {
  perto: boolean
  oP: THREE.Vector3
  aP: THREE.Vector3
  j: number
  emPe: boolean
  m: Inst
  cam: THREE.CatmullRomCurve3
  alto: (u: number) => number
  ela: THREE.CatmullRomCurve3
  cruza: (u: number) => number
  T: THREE.Matrix4
  Ti: THREE.Matrix4
  gira: number
  B: THREE.Vector3
  n: THREE.Vector3
  y0: number
  y1: number
  a0: THREE.Vector3
  a1: THREE.Vector3
  z: number
  olhar: number
}

export function montaPassagem(
  cenario: Base &
    Terreno &
    Materiais &
    Totens &
    Bolha &
    Plantio &
    Ferramentas &
    Aguada &
    Acabamento &
    Caminhada &
    Camera &
    Quadro,
) {
  const {
    mundo,
    passeio,
    site,
    porta,
    INI,
    base,
    cam,
    renderizador,
    cena,
    noEscuro,
    relevo,
    subidas,
    calmo,
    degrau,
    cv,
    uniformes,
    branco,
    totens,
    HALO,
    AGUA,
    voltaCurta,
    lava,
    lavaM,
    janela,
    balancoMouse,
    vetor2,
    mouse,
    pose,
    guiaEm,
    deslAlvo,
    desl,
    quadro,
  } = cenario
  const { prologo, som } = site
  const plano = new THREE.Vector4()
  const qv = new THREE.Vector4()
  const np = new THREE.Vector3()

  const zera = () => {
    passeio.tom = -1
    passeio.metro = porta
    passeio.pos = passeio.posB = INI
    passeio.volteia = passeio.volteiaP = passeio.confirmou = false
    passeio.recua = passeio.vFoco = passeio.foco = passeio.sobeCeu = passeio.abrindo = 0
  }

  const espia = (x: Ext, t: number, dt: number, p: THREE.Vector3, n: THREE.Vector3, area: number[]) => {
    if (x.mv) {
      balancoMouse.copy(x.mv)
    }
    passeio.metro = porta
    passeio.sobeCeu = passeio.foco = passeio.abrindo = 0
    if (base.ativo !== mundo) {
      passeio.recomeco = null
    }
    lava.visible = false
    quadro(t, dt, x)
    np.copy(n).transformDirection(cam.matrixWorldInverse)
    passeio.vetor.copy(p).applyMatrix4(cam.matrixWorldInverse)
    const e = cam.projectionMatrix.elements
    plano.set(np.x, np.y, np.z, -passeio.vetor.dot(np))
    if (plano.w > 0) {
      plano.negate()
    }
    const guarda = cam.projectionMatrix.clone()
    if (plano.w < -0.12) {
      qv.set((Math.sign(plano.x) + e[8]) / e[0], (Math.sign(plano.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14])
      plano.multiplyScalar(2 / plano.dot(qv))
      e[2] = plano.x
      e[6] = plano.y
      e[10] = plano.z + 1
      e[14] = plano.w
    }
    const [x0, y0, w, h] = area
    janela.scissor.set(x0, y0, w, h)
    janela.scissorTest = true
    renderizador.setRenderTarget(janela)
    renderizador.render(cena, cam)
    renderizador.setRenderTarget(null)
    cam.projectionMatrix.copy(guarda)
  }

  const tinta = (): [string, string] => [
    noEscuro(porta) ? "#f3f1e6" : "#" + passeio.v3cor.copy(uniformes.uTraco.value).lerp(passeio.preto, 0.25).getHexString(),
    "#" +
      passeio.v3cor
        .copy(noEscuro(porta) ? uniformes.uA.value : uniformes.uB.value)
        .lerp(noEscuro(porta) ? passeio.preto : branco, 0.25)
        .getHexString(),
  ]

  const entrada = () => {
    const o = new THREE.Vector3()
    const a = new THREE.Vector3()
    const g = new THREE.Vector3()
    const q = pose(porta, o, a)
    guiaEm(porta, q.sc, q.voa, q.v3, g)
    return { o, a, g, solo: q.solo, z: q.rola, giro: giro(q.dc), d: porta }
  }

  let rota: Rota | null = null
  const recuoDe = (j: number) =>
    (1.12 * HALO[j][1] * (totens[j]?.g ?? passeio.kantG!).scale.x) / (Math.tan((33 * Math.PI) / 180) * Math.max(0.5, cam.aspect))

  const descanso = (j: number, p: THREE.Vector3) => {
    const g = totens[j]?.g ?? passeio.kantG!
    p.set(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y))
      .multiplyScalar(passeio.emPe ? limita(recuoDe(j) - 13, j === 6 ? 1.4 : 3.2, 22) : 7)
      .add(g.position)
    guiaEm(0, passeio.emPe ? -13 : 0, 0, 0, vetor2)
    p.sub(vetor2).multiplyScalar(passeio.emPe ? 1 : 0.72)
    p.y = 0
    return p
  }

  const traca = (j: number, M: Inst): Rota => {
    const { g, z } = totens[j]!
    const n = new THREE.Vector3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y))
    const q = M.entrada()
    const B = g.position.clone().addScaledVector(n, z * g.scale.x)
    const E = B.clone().addScaledVector(n, 0.45)
    const hE = Math.max(0, relevo(E.x, E.z))
    const gira = Math.atan2(-(q.a.x - q.o.x), -(q.a.z - q.o.z)) - g.rotation.y
    const T = new THREE.Matrix4()
      .makeTranslation(q.o.x, q.solo, q.o.z)
      .multiply(new THREE.Matrix4().makeRotationY(gira))
      .multiply(new THREE.Matrix4().makeTranslation(-E.x, -hE, -E.z))
    const Ti = T.clone().invert()
    const o0 = new THREE.Vector3()
    const a0 = new THREE.Vector3()
    const p0 = new THREE.Vector3()
    const k = pose(0, o0, a0)
    guiaEm(0, k.sc, k.voa, k.v3, p0)
    p0.add(descanso(j, new THREE.Vector3()))
    p0.y = 0
    const o1 = q.o.clone().applyMatrix4(Ti)
    const a1 = q.a.clone().applyMatrix4(Ti)
    const g1 = q.g.clone().applyMatrix4(Ti).setY(0)
    const y1 = o1.y
    const chao = (v: THREE.Vector3) => v.clone().setY(0)
    const P = (w: number) => chao(B).addScaledVector(n, w)
    a0.sub(o0).multiplyScalar(4).add(o0)

    const perto = passeio.emPe && passeio.apontou
    const oP = o0.clone()
    const aP = a0.clone()
    if (perto) {
      miraTotem(j)
      o0.copy(olhoQ)
      a0.copy(alvoQ1)
    }
    const esc = 1 / (2 * Math.tan(((passeio.emPe ? 66 : 54) * Math.PI) / 360))
    const es = subidas.find((x) => x.id === PORTAIS[j].id)
    const deP = vetor2.copy(p0).sub(B).setY(0).dot(n)
    const ela = new THREE.CatmullRomCurve3(
      [p0, ...(es ? [es.pe + 1.6, es.pe, es.pe * 0.5, 1, -2.5] : [5, 1, -2.5]).filter((w) => w < deP - 0.4).map(P), g1],
      false,
      "centripetal",
    )
    let uc = 0.5
    for (let i = 0; i <= 200; i++) {
      if (
        ela
          .getPointAt(i / 200, vetor2)
          .sub(B)
          .dot(n) < 0
      ) {
        uc = i / 200
        break
      }
    }
    const us = Math.max(0.34, 1 - 12.5 / chao(o0).distanceTo(chao(o1)))
    const pot = Math.max(1, ((1 - uc) / (1 - us)) * (us / uc))
    const y0 = o0.y

    const cruza = (u: number) => (u < us ? uc * Math.pow(u / us, pot) : uc + ((u - us) / (1 - us)) * (1 - uc))
    const cam = new THREE.CatmullRomCurve3(
      [chao(o0), perto ? P(distP * 0.66) : P(17).lerp(chao(o0), 0.12), P(perto ? Math.min(6, distP * 0.34) : 6), chao(o1)],
      false,
      "centripetal",
    )

    const N = 60
    const base1 = (u: number) => mix(y0, y1, suave(u))
    const alvo1 = B.clone().setY(relevo(B.x, B.z) + 0.4)
    const pe = new THREE.Vector3()
    const oc = new THREE.Vector3()
    const falta1 = Array.from({ length: N + 1 }, (_, i) => {
      const u = i / N
      if (u > us) {
        return 0
      }
      cam.getPointAt(u, oc)
      ela.getPointAt(cruza(u), pe)
      pe.y = relevo(pe.x, pe.z) + 0.3
      let y = relevo(oc.x, oc.z) + 1.9
      for (const q1 of [pe, alvo1]) {
        for (let k = 1; k < 48; k++) {
          const w = (k / 48) * 0.93
          y = Math.max(y, (relevo(mix(oc.x, q1.x, w), mix(oc.z, q1.z, w)) + 0.12 - q1.y * w) / (1 - w))
        }
      }
      return limita(y - base1(u), 0, 7)
    })

    let sobe1 = falta1.map((_, i) => Math.max(...falta1.slice(Math.max(0, i - 5), i + 6)))
    for (let r = 0; r < 26; r++) {
      sobe1 = sobe1.map((x, i) => (i === 0 || i === N ? 0 : (sobe1[i - 1] + 2 * x + sobe1[i + 1]) / 4))
    }
    const alto = (u: number) => {
      const x = limita(u) * N
      const i = Math.min(N - 1, Math.floor(x))
      return base1(u) + mix(sobe1[i], sobe1[i + 1], x - i)
    }
    return {
      perto,
      oP,
      aP,
      j,
      emPe: passeio.emPe,
      m: M,
      T,
      Ti,
      gira,
      B,
      n,
      y0,
      y1,
      a0,
      a1,
      z: q.z,
      cam,
      alto,
      ela,
      cruza,
      olhar: (g.rotation.y - giro(0) - (g.rotation.y + gira - q.giro)) * esc * 0.8 + q.d * 0.0035,
    }
  }

  const recebe = (e: Estado) => {
    if (e.m >= 0) {
      passeio.passo = e.passo
      passeio.ritmo = e.ritmo
      passeio.corre = e.corre
      passeio.olhaPara = e.olhaPara
      passeio.sentido = e.sentido
      passeio.velocidade = e.vel
      passeio.parado = e.parado
      balancoMouse.set(e.mx, e.my)
      mouse.set(e.tx, e.ty)
    }
  }

  const xo = new THREE.Vector3()
  const xa = new THREE.Vector3()
  const xg = new THREE.Vector3()
  const tg = new THREE.Vector3()
  const cantos = Array.from({ length: 4 }, () => new THREE.Vector3())
  const olhoP = new THREE.Vector3()
  const alvoP = new THREE.Vector3()
  const olhoQ = new THREE.Vector3()
  const alvoQ1 = new THREE.Vector3()
  let distP = 1

  const miraTotem = (j: number) => {
    const g = totens[j]?.g ?? passeio.kantG!
    const y = HALO[j][0]
    const e = g.scale.x
    const meio = Math.tan((33 * Math.PI) / 180)
    const dist = (distP = recuoDe(j))
    olhoQ.set(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y)).multiplyScalar(dist).add(g.position)
    olhoQ.y = Math.max(relevo(olhoQ.x, olhoQ.z), 0) + 2.7
    alvoQ1.copy(g.position)
    alvoQ1.y = olhoQ.y + (g.position.y + y * e * 0.8 - olhoQ.y) - 0.06 * dist * meio
  }

  passeio.chegaPerto = (o: THREE.Vector3, a: THREE.Vector3, dt: number, m: number, de = 0, ate = 30) => {
    const quer = passeio.emPe && passeio.apontou && !prologo.current ? 1 : 0
    if (m < 0.4) {
      if (quer) {
        miraTotem(base.escolha)
        if (passeio.pertoK < 0.002 || calmo.matches) {
          olhoP.copy(olhoQ)
          alvoP.copy(alvoQ1)
        }
        const k = 1 - Math.exp(-dt * 2.6)
        olhoP.lerp(olhoQ, k)
        alvoP.lerp(alvoQ1, k)
      }
    }
    if (m < 0.4 || (quer && m < ate)) {
      passeio.pertoK = calmo.matches ? quer : passeio.pertoK + limita(quer - passeio.pertoK, -dt / 1.4, dt / 1.4)
    }
    const w = suave(passeio.pertoK) * (1 - suave(faixa(m, de, ate)))
    if (w > 0.0005) {
      olhoQ.copy(a).sub(o).normalize().multiplyScalar(alvoP.distanceTo(olhoP)).add(o)
      o.lerp(olhoP, w)
      a.copy(olhoQ).lerp(alvoP, w)
    }
  }

  const conduz = (t: number, dt: number, e: Estado, j: number, M: Inst) => {
    if (
      !rota ||
      rota.j !== j ||
      rota.emPe !== passeio.emPe ||
      rota.m !== M ||
      (e.m < 0.4 && rota.perto !== (passeio.emPe && passeio.apontou))
    ) {
      rota = traca(j, M)
    }
    const q = rota
    const u = limita(e.m / TRAJETO)
    const tt = totens[j]!
    const dono = base.ativo === "kant"
    if (!dono) {
      recebe(e)
    }
    passeio.metro = passeio.pos = dono ? passeio.pos : 0
    if (!dono) {
      passeio.metro = 0
    }
    passeio.sobeCeu = 0
    passeio.recomeco = dono ? passeio.recomeco : null
    if (!dono && e.lava! > 0.001) {
      lava.visible = true
      lavaM.uniforms.uK.value = e.lava
      lavaM.uniforms.uPonto.value.set(0.5, 1.1)
      lavaM.uniforms.uPara.value.set(CHEGA.kant)
    } else if (!passeio.recomeco) {
      lava.visible = false
    }
    descanso(j, deslAlvo)
    const quanto = suave(faixa(e.m, 6, 27))
    tt.abre(quanto)
    if (!calmo.matches) {
      som.current?.entrada(
        PORTAIS[j].id,
        quanto,
        dt,
        limita((passeio.naTela(xo.setFromMatrixPosition(tt.boca.matrixWorld)).x / passeio.largura) * 2 - 1, -1, 1),
      )
    }

    q.cam.getPointAt(u, xo)
    xo.y = u > 0 && u < 1 ? Math.max(q.alto(u), relevo(xo.x, xo.z) + 1.5 * Math.min(1, u * 9)) : mix(q.y0, q.y1, u)
    xa.lerpVectors(q.a0, q.a1, suave(faixa(u, 0, 0.8)))
    if (q.perto) {
      const w = 1 - suave(faixa(e.m, 0, 1.2))
      xo.lerp(q.oP, w)
      xa.lerp(q.aP, w)
    }
    passeio.chegaPerto(xo, xa, dt, e.m, 1.2, 15)
    const ue = q.cruza(u)
    q.ela.getPointAt(ue, xg)
    q.ela.getTangentAt(ue, tg)
    const lado = xg.clone().sub(q.B).dot(q.n)
    const aqui = Math.max(
      AGUA,
      relevo(xg.x + desl.x - deslAlvo.x, xg.z + desl.z - deslAlvo.z) + 0.03,
      degrau(xg.x + desl.x - deslAlvo.x, xg.z + desl.z - deslAlvo.z),
    )
    passeio.vetor.copy(xg).applyMatrix4(q.T)
    const la = passeio.vetor.set(passeio.vetor.x, M.piso(passeio.vetor.x, passeio.vetor.z), passeio.vetor.z).applyMatrix4(q.Ti).y
    xg.y = mix(la, aqui, faixa(lado, -1.4, 1.4))
    const vira = calmo.matches ? 1 : passeio.olhaPara
    const rumoC = giro(39) + ((vira + 1) / 2) * Math.PI
    const rumoT = Math.atan2(-tg.x, -tg.z) + ((vira + 1) / 2) * Math.PI
    const x: Ext = {
      o: xo,
      a: xa,
      z: q.z * suave(u),
      g: xg.sub(deslAlvo),
      rumo: rumoC + voltaCurta(rumoT - rumoC) * Math.max(faixa(u, 0, 0.06), 0.999 * faixa(desl.length(), 0.3, 1)),
      m: e.m,
      j,
      dono,
      olhar: q.olhar * faixa(u, 0.1, 1),
    }

    const f = tt.m.uniforms.uF
    f.value = calmo.matches ? 1 : Math.max(f.value + (1 - f.value) * (1 - Math.exp(-dt * 2.2)), faixa(e.m, 4, 12))
    if (f.value > 0.997) {
      f.value = 1
    }
    if (u > 0.9) {
      tt.m.uniforms.uTopo.value = 0
    } else if (tt.topo) {
      tt.m.uniforms.uTopo.value = tt.topo
    }
    tt.m.blending = f.value === 1 && !tt.m.uniforms.uTopo.value ? THREE.NoBlending : THREE.NormalBlending
    tt.boca.visible = true
    const mv0 = passeio.movAntes
    const bb = tt.boca.geometry.boundingBox ?? (tt.boca.geometry.computeBoundingBox(), tt.boca.geometry.boundingBox!)
    let area = [0, 0, cv.width, cv.height]
    if (u < 0.75) {
      tt.g.updateMatrixWorld(true)
      const s2 = cantos.map((c, i) =>
        passeio.naTela(c.set(i % 2 ? bb.max.x : bb.min.x, i > 1 ? bb.max.y : bb.min.y, 0).applyMatrix4(tt.boca.matrixWorld)),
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
    if (mv0) {
      const c = Math.cos(q.gira)
      const z = Math.sin(q.gira)
      const gl = xg.clone().add(desl)
      const y: Ext = {
        ...x,
        mv: balancoMouse,
        o: xo.clone().applyMatrix4(q.T),
        a: xa.clone().applyMatrix4(q.T),
        g: gl.applyMatrix4(q.T),
        rumo: mv0.rumo + q.gira,
        mov: { ...mv0, rumo: mv0.rumo + q.gira, wx: mv0.wx * c + mv0.wz * z, wz: -mv0.wx * z + mv0.wz * c, dt },
      }
      cam.updateMatrixWorld()
      M.espia(y, t, dt, q.B.clone().applyMatrix4(q.T), q.n.clone().transformDirection(q.T), area)
      tt.m.uniforms.uJan.value = janela.texture
    }
    if (u > 0.93) {
      x.tinta = M.tinta()
    }
    quadro(t, dt, x)
  }

  return { zera, espia, tinta, entrada, descanso, recebe, xo, xa, xg, tg, cantos, conduz }
}

export type Passagem = ReturnType<typeof montaPassagem>
