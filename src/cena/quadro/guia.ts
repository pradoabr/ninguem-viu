import { giro, lugar } from "../../caminho/trilho"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { QuemAnda } from "../comum/quemAnda"
import type { Base } from "../contexto"
import type { Ext } from "../motor"
import type { Camera } from "../passeio/camera"
import type { Caminhada } from "../passeio/caminhada"
import type { Teclado } from "../tipos"
import { COXA } from "../../figuras/menina"
import { faixa, limita, mix, suave } from "../../util/conta"

export function preparaLevaMenina(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & QuemAnda & Caminhada & Camera) {
  const {
    passeio,
    calmo,
    outro,
    platao,
    ambiente,
    relevo,
    degrau,
    uniformes,
    emCreditos,
    AGUA,
    passarela,
    voltaCurta,
    menina,
    deS,
    pista,
    vetor2,
    zero,
    guiaEm,
    VAI_D,
    VAI_L,
    rotaB,
    deslAlvo,
    desl,
    rumoDesl,
  } = cenario

  const levaMenina = ({ sc, v3, ext, dt }: { sc: number; v3: number; ext?: Ext; dt: number }) => {
    const guia = guiaEm(passeio.metro, sc, passeio.voando, v3, passeio.andante.position)
    const pe =
      !ext && passeio.teclado
        ? (passeio.teclado as Teclado).passo(dt, guia.sg, guia.dg, guia.lat, Math.abs(passeio.velocidade))
        : null
    if (pe) {
      guia.sg = pe.q
      guia.dg = deS(pe.q)
      guia.lat = pe.l
      pista(pe.q, pe.l, 0, passeio.andante.position)
    } else {
      passeio.noPulo = passeio.quietaP = 0
    }
    let rumoB2: number | null = null
    if (emCreditos && !ext) {
      const quer = Math.min(guia.dg - VAI_D, VAI_L)
      const fim = quer > VAI_L - 0.2
      if (calmo.matches || !dt || Math.abs(quer - passeio.banco.quer) > 7 || (!passeio.banco.solta && quer <= 0)) {
        passeio.banco.s = quer
        passeio.banco.solta = quer > 0
      } else {
        if (!passeio.banco.solta) {
          passeio.banco.solta = true
          passeio.banco.s = Math.min(quer, passeio.banco.s)
        }
        if (passeio.banco.u < 0.03) {
          const teto = mix(4.8, 8.5, faixa(Math.abs(quer - passeio.banco.s), 0.8, 5)) * dt
          passeio.banco.s += limita(quer - passeio.banco.s, -teto, teto)
        }
        if (passeio.banco.s <= 0 && Math.abs(quer - passeio.banco.s) < 0.02) {
          passeio.banco.solta = false
        }
      }
      const s0 = passeio.banco.antes
      passeio.banco.antes = passeio.banco.s
      passeio.banco.quer = quer
      if (passeio.banco.solta && passeio.banco.s <= 0 && !passeio.noArco(guia.sg + passeio.banco.s - quer)) {
        guia.sg += passeio.banco.s - quer
        guia.dg = deS(guia.sg)
        pista(guia.sg, guia.lat, 0, passeio.andante.position)
      }
      const anda = passeio.banco.s - s0
      if (Math.abs(anda) > 1e-4) {
        passeio.banco.lado = Math.sign(anda)
      }
      passeio.banco.anda += ((dt ? limita(Math.abs(anda) / dt / 3) : 0) - passeio.banco.anda) * (1 - Math.exp(-dt * 9))
      if (passeio.banco.s > 0.001) {
        const w = limita(passeio.banco.s / VAI_L)
        const chegou1 = fim && w > 0.985
        rotaB.getPointAt(w, passeio.vetor)
        const l = passeio.vetor.x
        const dd = passeio.vetor.z
        rotaB.getTangentAt(w, vetor2)
        const frente1 = giro(dd) + Math.PI
        const volta1 = -Math.atan2(vetor2.x, vetor2.z) + (passeio.banco.lado < 0 && !chegou1 ? Math.PI : 0)
        const alvo1 = chegou1 || w > 0.985 ? frente1 : frente1 + volta1
        if (Number.isNaN(passeio.banco.rumo)) {
          passeio.banco.rumo = frente1 + (passeio.sentido < 0 ? Math.PI : 0)
        }
        passeio.banco.rumo += voltaCurta(alvo1 - passeio.banco.rumo) * (calmo.matches ? 1 : 1 - Math.exp(-dt * 6))
        const pronta = chegou1 && Math.abs(voltaCurta(alvo1 - passeio.banco.rumo)) < 0.22
        passeio.banco.u = calmo.matches ? +chegou1 : limita(passeio.banco.u + (pronta ? dt : -dt * 1.5) / 1.35)
        const recuo = COXA * 1.64 * suave(passeio.banco.u)
        guia.dg = dd - recuo
        guia.lat = l
        guia.sg += passeio.banco.s - quer
        lugar(guia.dg, l, 0, passeio.andante.position)
        rumoB2 = passeio.banco.rumo
      } else {
        passeio.banco.u = 0
        passeio.banco.rumo = NaN
      }
    }
    const { dg, lat: latAgora, sg } = guia
    passeio.metroGuia = dg
    passeio.andadoGuia = passeio.tiraP(sg)
    passeio.desvioGuia = latAgora
    const correAntes = passeio.correDesl
    if (dt) {
      passeio.banco.olha +=
        ((passeio.banco.b > 0.98 && passeio.banco.junto > 0.5 && passeio.banco.junto < 2.9 ? 1 : 0) - passeio.banco.olha) *
        (1 - Math.exp(-dt * 2.6))
    }
    passeio.ritmoDesl = passeio.correDesl = 0
    if (!outro && !ext?.mov) {
      const q = vetor2.copy(deslAlvo).sub(desl)
      const longe = q.length()
      const teto = 46 * (1 - faixa(ext ? ext.m : passeio.metro, 1, 15))
      passeio.correDesl = faixa(longe, 4, 14)
      if (longe > 0.02) {
        const anda = calmo.matches
          ? longe
          : Math.min(
              longe,
              Math.max(
                longe - teto,
                mix(3.4, passeio.emPe && passeio.apontou ? 22 : 7.4, passeio.correDesl) * limita(longe / 1.2, 0.25, 1) * dt,
              ),
            )
        desl.addScaledVector(q, anda / longe)
        passeio.ritmoDesl = limita(longe * 1.4)
        rumoDesl.v = Math.atan2(-q.x, -q.z) + Math.PI
      }
      rumoDesl.k += (faixa(longe, 0.05, 0.6) - rumoDesl.k) * (1 - Math.exp(-dt * 5))
      passeio.andante.position.add(desl)
    }
    if (ext) {
      passeio.andante.position.copy(ext.g).add(ext.mov ? zero : desl)
    }
    passeio.sumindo = platao ? faixa(dg, 171.4, 173.4) * (1 - faixa(dg, 238, 246)) : 0
    menina.alfa.value = 1 - passeio.foco
    menina.some.value = passeio.sumindo
    passeio.andante.visible = passeio.foco < 0.97
    if (!ext) {
      passeio.andante.position.y = pe
        ? pe.y
        : ambiente.abismo && dg > 279 && dg < 327
          ? 0.16
          : Math.max(
              AGUA,
              passarela(dg),
              relevo(passeio.andante.position.x, passeio.andante.position.z) + 0.03,
              degrau(passeio.andante.position.x, passeio.andante.position.z),
              (passeio.balsa as { y: (dg: number) => number | null } | null)?.y(dg) ?? -9,
            )
    }
    uniformes.uPe.value.set(passeio.andante.position.x, passeio.andante.position.z, passeio.andante.position.y, 0)
    return { correAntes, latAgora, sg, rumoB2, pe, dg }
  }

  return { levaMenina }
}

export type LevaMenina = ReturnType<typeof preparaLevaMenina>
