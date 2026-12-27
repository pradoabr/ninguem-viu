import { CHAO } from "../../caminho/trilho"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { QuemAnda } from "../comum/quemAnda"
import type { Base } from "../contexto"
import type { Ext } from "../motor"
import type { Camera } from "../passeio/camera"
import type { Caminhada } from "../passeio/caminhada"
import type { Fios } from "../passeio/fios"
import type { Medidas } from "../passeio/medidas"
import { faixa, limita, suave } from "../../util/conta"

export function preparaMoveMenina(
  cenario: Base & Terreno & Materiais & Plantio & Ferramentas & QuemAnda & Medidas & Caminhada & Fios & Camera,
) {
  const {
    passeio,
    site,
    calmo,
    outro,
    cam,
    relevo,
    uniformes,
    emCreditos,
    voltaCurta,
    curiosos,
    menina,
    sombra,
    sombraM,
    livros,
    giroS,
    TORII,
    OI,
    vetor2,
    deS,
    fiosM,
    fiosO,
    rumoDesl,
  } = cenario
  const { maoRef } = site

  const moveMenina = ({
    dt,
    t,
    correAntes,
    latAgora,
    ext,
    sg,
    rumoB2,
    sc,
    pe,
    dg,
  }: {
    dt: number
    t: number
    correAntes: number
    latAgora: number
    ext?: Ext
    sg: number
    rumoB2: number | null
    sc: number
    pe: { q: number; l: number; y: number; ar: number } | null
    dg: number
  }) => {
    const giroAgora = passeio.euler.y
    const voltaBruta = calmo.matches ? 0 : limita(voltaCurta(giroAgora - passeio.giroAntes) / Math.max(dt, 0.004), -2, 2)
    passeio.giroAntes = giroAgora
    passeio.volta += (voltaBruta - passeio.volta) * (1 - Math.exp(-dt * 6))
    passeio.sopro *= Math.exp(-dt * 1.7)
    const vento = limita(
      -0.5 -
        0.16 * Math.sin(t * 0.7) -
        0.1 * Math.sin(t * 1.9) +
        passeio.sopro +
        passeio.volta * 1.5 -
        passeio.ritmo * 0.45 * Math.sign(passeio.velocidade || 1),
      -1.9,
      1.9,
    )
    const forca = limita(
      0.18 + passeio.ritmo * 0.6 + Math.abs(passeio.sopro) * 0.45 + Math.abs(passeio.volta) * 0.5 + passeio.voando * 0.03,
    )
    const veloz = Math.abs(passeio.velocidade)
    passeio.corre += (Math.max(faixa(veloz, 9, 20), correAntes * 0.5) - passeio.corre) * (1 - Math.exp(-dt * 3.2))
    if (veloz > 0.7) {
      passeio.sentido = passeio.velocidade < 0 && passeio.metro < CHAO - 1 ? -1 : 1
    }
    passeio.olhaPara += (passeio.sentido - passeio.olhaPara) * (1 - Math.exp(-dt * 5))
    const latVel = limita((latAgora - passeio.latAntes) / Math.max(dt, 0.004), -3, 3)
    passeio.latAntes = latAgora
    passeio.pende += (latVel * 0.035 - passeio.pende) * (1 - Math.exp(-dt * 4))
    passeio.andante.position.y += passeio.planar * (1.1 + 0.16 * Math.sin(t * 1.3))
    uniformes.uVento.value +=
      ((calmo.matches ? -0.3 : vento + passeio.rajada * 0.35 * (passeio.volteia ? 1 : 0)) - uniformes.uVento.value) *
      (1 - Math.exp(-dt * 2.2))
    const vira = calmo.matches ? 1 : passeio.olhaPara
    let rumo = ext ? ext.rumo : giroS(sg) + ((vira + 1) / 2) * Math.PI - latVel * 0.22 * vira
    if (!outro && !ext?.mov) {
      rumo += voltaCurta(rumoDesl.v - rumo) * rumoDesl.k
    }
    if (rumoB2 !== null) {
      rumo = rumoB2
    }
    {
      const s0 = passeio.tiraP(sc)
      const reve = s0 > TORII - 6
      const aq =
        emCreditos && passeio.volteia && !ext && (reve ? s0 > TORII - 0.4 && s0 < TORII + 6.9 : s0 > OI - 0.6 && s0 < OI + 4.4)
      const aqui = aq && !(reve && passeio.tempoOi > 3.7)
      passeio.vira2 = calmo.matches
        ? +aqui
        : passeio.vira2 + ((aqui ? 1 : 0) - passeio.vira2) * (1 - Math.exp(-dt * (aqui ? 3.4 : 4.5)))
      if (!aq && passeio.vira2 < 0.002) {
        passeio.vira2 = passeio.difOi = passeio.tempoOi = passeio.acena = passeio.curva = 0
      } else {
        let q = voltaCurta(
          (reve
            ? giroS(sg)
            : Math.atan2(cam.position.x - passeio.andante.position.x, cam.position.z - passeio.andante.position.z)) - rumo,
        )
        if (passeio.difOi && q * passeio.difOi < 0 && Math.abs(q) > 1.8) {
          q += Math.sign(passeio.difOi) * Math.PI * 2
        }
        passeio.difOi = q
        rumo += q * suave(passeio.vira2)
        if (passeio.vira2 > 0.7 || passeio.tempoOi > 0) {
          passeio.tempoOi += dt
        }
        const alto = reve ? 0 : calmo.matches ? +aqui : aqui && passeio.vira2 > 0.7 && passeio.tempoOi < 4.6 ? 1 : 0
        passeio.acena = calmo.matches ? alto : passeio.acena + (alto - passeio.acena) * (1 - Math.exp(-dt * 5))
        passeio.curva = !reve
          ? 0
          : calmo.matches
            ? +aqui
            : faixa(passeio.tempoOi, 0.35, 1.35) * (1 - faixa(passeio.tempoOi, 2.3, 3.3)) * faixa(passeio.vira2, 0.3, 0.9)
        passeio.passo += dt * 22 * passeio.vira2 * (1 - passeio.vira2)
      }
    }
    const rt2 =
      rumoB2 !== null
        ? 0.42 * passeio.banco.anda
        : Math.max(passeio.ritmo * (1 - passeio.quietaP), passeio.ritmoDesl * 0.9) * (1 - passeio.vira2) +
          1.1 * passeio.vira2 * (1 - passeio.vira2)
    if (rumoB2 !== null && passeio.ritmo < 0.2) {
      passeio.passo += dt * 5.2 * passeio.banco.anda
    }
    {
      let quer = 0
      let perto1 = 9
      const p1 = passeio.andante.position
      if (!passeio.foco && !passeio.curva && !passeio.banco.u && passeio.vira2 < 0.05) {
        for (const q of curiosos) {
          const dx = q.p.x - p1.x
          const dz = q.p.z - p1.z
          const longe = Math.hypot(dx, dz)
          if (longe > perto1 || longe < 0.6 || !q.vale()) {
            continue
          }
          const a = voltaCurta(Math.atan2(dx, dz) - rumo)
          if (Math.abs(a) < 1.55) {
            perto1 = longe
            quer = limita(-a / 0.62, -1.25, 1.25) * (1 - faixa(longe, 7, 9))
          }
        }
      }
      passeio.reparo = calmo.matches ? 0 : passeio.reparo + (quer - passeio.reparo) * (1 - Math.exp(-dt * 2.6))
      if (Math.abs(passeio.reparo) < 0.004) {
        passeio.reparo = 0
      }
    }
    const atras = (0.32 * passeio.ritmo + 0.22 * passeio.corre) * vira
    const cy = Math.cos(passeio.euler.y)
    const sy = Math.sin(passeio.euler.y)
    passeio.movAntes = ext?.mov ?? {
      passo: passeio.passo,
      anda: calmo.matches ? 0 : faixa(rt2, 0.02, 0.4) * (1 + 0.42 * passeio.corre),
      plana: calmo.matches ? 0 : Math.max(passeio.planar, 0.34 * passeio.noPulo),
      rumo,
      inclina: -passeio.pende + passeio.planar * 0.05 * Math.sin(t * 0.9),
      t,
      dt: calmo.matches ? 0 : dt,
      wx: vento * cy + atras * sy,
      wz: -vento * sy + atras * cy + 0.12,
      forca,
      aceno: passeio.acena,
      curva: passeio.curva,
      senta: rumoB2 !== null ? suave(passeio.banco.u) : 0,
      olha: passeio.banco.olha || passeio.reparo,
    }
    const lupa =
      location.search.includes("depura") &&
      (window as never as { lupa?: { giro: number; zoom: number; y: number; corre?: number } }).lupa
    if (lupa) {
      passeio.movAntes = {
        ...passeio.movAntes,
        rumo: passeio.movAntes.rumo + lupa.giro,
        ...(lupa.corre !== undefined
          ? { anda: 1.42, forca: lupa.corre, wx: passeio.movAntes.wx * 2.2, wz: passeio.movAntes.wz * 2.2 }
          : {}),
      }
    }
    const ela = passeio.sobeCeu > 0.45 && !ext ? livros.querySelector<HTMLElement>(".nv-ela") : null
    const seg = ela ? +(ela.closest<HTMLElement>("li")!.style.getPropertyValue("--v") || 0) : 0
    maoRef.current.vale = seg > 0.02
    if (ela && seg > 0.02) {
      const b = ela.getBoundingClientRect()
      const tg = Math.tan((cam.fov * Math.PI) / 360)
      const D = (1.75 * passeio.altura) / (b.height * 2 * tg)
      const px = (2 * D * tg) / passeio.altura
      const brisa = calmo.matches ? 0 : 0.12 * Math.sin(t * 0.7) + 0.08 * Math.sin(t * 1.7)
      passeio.vetor
        .set((b.left + b.width / 2 - passeio.largura / 2) * px + 0.2, -(b.bottom - passeio.altura / 2) * px, -D)
        .applyQuaternion(cam.quaternion)
      passeio.andante.position.copy(cam.position).add(passeio.vetor)
      passeio.andante.quaternion.copy(cam.quaternion)
      passeio.andante.visible = true
      menina.alfa.value = seg
      menina.some.value = 0
      menina.move({
        passo: 0.6,
        anda: 0,
        plana: 0,
        rumo: Math.PI - 0.34,
        inclina: 0,
        t,
        dt: calmo.matches ? (passeio.assenta-- > 0 ? 0.03 : 0) : dt,
        wx: 0.55 + brisa,
        wz: 0.1,
        forca: 0.34,
        aceno: 0.7,
      })
      menina.mao.getWorldPosition(vetor2).project(cam)
      maoRef.current.x = (vetor2.x * 0.5 + 0.5) * passeio.largura
      maoRef.current.y = (0.5 - vetor2.y * 0.5) * passeio.altura
      const u = fiosM.uniforms
      const f = maoRef.current.fios
      fiosO.visible = f.length > 0
      u.uM.value.copy(vetor2)
      u.uT.value.set(passeio.largura, passeio.altura)
      f.forEach((q, i) => {
        u.uF.value[i].set(q[0], q[1], q[2], q[3])
        u.uO.value[i] = q[4] * seg
      })
    } else {
      passeio.andante.quaternion.identity()
      passeio.assenta = 90
      fiosO.visible = false
      maoRef.current.fios.length = 0

      if (calmo.matches && !ext) {
        const k = passeio.movAntes.rumo + (passeio.movAntes.senta ?? 0) * 9
        if (Math.abs(k - passeio.poseCalma) > 0.02) {
          passeio.poseCalma = k
          for (let i = 0; i < 70; i++) {
            menina.move({ ...passeio.movAntes, dt: 0.03 })
          }
        }
      }
      menina.move(passeio.movAntes)
    }
    if (lupa) {
      const q = passeio.vetor.copy(passeio.andante.position)
      q.y += lupa.y * passeio.andante.scale.y
      cam.clearViewOffset()
      cam.updateMatrixWorld()
      q.project(cam)
      const w = passeio.largura / lupa.zoom
      const h = passeio.altura / lupa.zoom
      cam.setViewOffset(
        passeio.largura,
        passeio.altura,
        (q.x * 0.5 + 0.5) * passeio.largura - w / 2,
        (0.5 - q.y * 0.5) * passeio.altura - h / 2,
        w,
        h,
      )
    }
    sombra.position.set(
      passeio.andante.position.x + 0.12,
      passeio.andante.position.y - passeio.planar * (1.1 + 0.16 * Math.sin(t * 1.3)) + 0.03,
      passeio.andante.position.z,
    )
    if (pe) {
      sombra.position.y =
        Math.max(passeio.teclado!.topo(deS(pe.q), pe.l) ?? -9, relevo(passeio.andante.position.x, passeio.andante.position.z)) +
        0.03
    }
    sombra.scale.setScalar(1 - 0.35 * Math.max(passeio.planar, passeio.noPulo))
    sombraM.uniforms.uF.value =
      (seg > 0.02 ? 0 : 1) *
      (1 - passeio.foco) *
      (1 - 0.8 * passeio.sumindo) *
      (1 - 0.55 * passeio.planar) *
      (emCreditos ? 1 : 1 - faixa(dg, 408, 412))
  }

  return { moveMenina }
}

export type MoveMenina = ReturnType<typeof preparaMoveMenina>
