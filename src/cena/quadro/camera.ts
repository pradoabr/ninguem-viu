import { CHAO, FIM, giro, nosPensa, trilho } from "../../caminho/trilho"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Abertura } from "../comum/abertura"
import type { Achados } from "../comum/achados"
import type { Olhar } from "../comum/olhar"
import type { Base } from "../contexto"
import type { Ext } from "../motor"
import type { Ponte } from "../mundos/kant/ponte"
import type { Camera } from "../passeio/camera"
import type { Caminhada } from "../passeio/caminhada"
import type { Medidas } from "../passeio/medidas"
import type { FolhasDoResumo } from "../passeio/resumo"
import { DESCE } from "../../pensadores/conto"
import { faixa, limita, mix, suave } from "../../util/conta"

export function preparaPosicionaCamera(
  cenario: Base &
    Terreno &
    Materiais &
    Ponte &
    Plantio &
    Ferramentas &
    Achados &
    Abertura &
    Olhar &
    Medidas &
    FolhasDoResumo &
    Caminhada &
    Camera,
) {
  const {
    passeio,
    site,
    calmo,
    ambiente,
    ACHADOS,
    noEscuro,
    outro,
    cam,
    uniformes,
    branco,
    nuvens,
    emCreditos,
    voltaCurta,
    objetos,
    veu,
    veuM,
    olhao,
    olhoM,
    painel,
    papeis,
    dobrar,
    olho,
    alvoV,
    vetor2,
    balancoMouse,
    giroS,
    pose,
    ceuAlvo,
    DESCE_PE,
  } = cenario
  const { abertoRef, prologo } = site

  const posicionaCamera = ({ ext, dt, t }: { ext?: Ext; dt: number; t: number }) => {
    if (!ext) {
      passeio.ladoV +=
        ((passeio.escolhido === null ? 0 : passeio.escolhido ? 1 : -1) - passeio.ladoV) *
        (calmo.matches ? 1 : 1 - Math.exp(-dt * 2.4))
    }
    const { dc, sc, voa: vooAgora, v3, rola } = pose(passeio.metro, olho, alvoV)
    passeio.voando = vooAgora
    nuvens.forEach((q) => (q.visible = ambiente.abismo && passeio.metro > 236 && passeio.metro < 330))
    const balanco = Math.sin(passeio.passo) * 0.01 * passeio.ritmo
    olho.y += balanco
    alvoV.y += balanco
    passeio.sobeCeu = calmo.matches ? ceuAlvo() : mix(passeio.sobeCeu, ceuAlvo(), 1 - Math.exp(-dt * 3))
    alvoV.y += suave(passeio.sobeCeu) * 11
    passeio.recua = faixa(passeio.pos, CHAO + (emCreditos ? 7 : 1), FIM - 4) * (1 - faixa(passeio.sobeCeu, 0.02, 0.5))
    olhao.visible = passeio.recua > 0.002
    if (emCreditos) {
      alvoV.y -= 7 * passeio.recua
    }
    olhoM.uniforms.uFim.value = passeio.recua
    olhoM.uniforms.uEsc.value = Math.min(1, passeio.largura / Math.min(passeio.altura, passeio.largura * 1.5) / 1.72)
    olhoM.uniforms.uRf.value = passeio.emPe ? 0.165 : 0.13
    olhoM.uniforms.uR.value = olhoM.uniforms.uRf.value * Math.pow(passeio.emPe ? 34 : 15, 1 - passeio.recua)
    const ia = ext ? -1 : abertoRef.current
    const perto = ia
    {
      const w = 3.7
      const n = Math.max(1, Math.round(dt / 0.008))
      for (let j = 0; j < n; j++) {
        passeio.vFoco += (((perto >= 0 ? 1 : 0) - passeio.foco) * w * w - 2 * w * passeio.vFoco) * (dt / n)
        passeio.foco = limita(passeio.foco + passeio.vFoco * (dt / n))
      }
    }
    if (perto >= 0 || passeio.foco > 0.003) {
      const o = objetos[perto >= 0 ? perto : passeio.ultimo].position
      if (perto >= 0) {
        passeio.ultimo = perto
      }

      passeio.vetor.copy(o)
      const s = passeio.emPe ? 0 : Math.sign(ACHADOS[passeio.ultimo].lado) * -1.25
      const tr = trilho(ACHADOS[passeio.ultimo].d)
      if (ACHADOS[passeio.ultimo].p === undefined) {
        passeio.vetor.x += -tr.tz * s
        passeio.vetor.z += tr.tx * s
      } else if (!passeio.emPe) {
        passeio.vetor
          .add(nosPensa(ACHADOS[passeio.ultimo].p!, 3.6, 0, vetor2))
          .sub(nosPensa(ACHADOS[passeio.ultimo].p!, 0, 0, vetor2))
      }
      const no = painel?.firstElementChild
      if (no && no !== passeio.noAntes) {
        passeio.noAntes = no
        passeio.altPainel = painel!.offsetHeight / passeio.altura
      }

      const puxa = passeio.emPe ? mix(0.2, -0.02, faixa(passeio.altPainel, 0.4, 0.62)) : 0.2
      if (passeio.emPe) {
        const r = o.distanceTo(olho)
        const dx = (o.x - olho.x) / r
        const dy = (o.y - olho.y) / r
        const dz = (o.z - olho.z) / r
        const h = Math.hypot(dx, dz) || 1
        const q = (r * (1 - puxa) * (0.03 + passeio.altPainel) * 0.566) / 0.65
        passeio.vetor.x += (dx / h) * dy * q
        passeio.vetor.y -= h * q
        passeio.vetor.z += (dz / h) * dy * q
      }
      if (passeio.emPe && ACHADOS[passeio.ultimo].p !== undefined) {
        passeio.vetor.y += 1.9 + 4 * Math.max(0, passeio.altPainel - 0.68)
      }
      alvoV.lerp(passeio.vetor, passeio.foco * 0.88)
      passeio.vetor.copy(o).sub(olho)
      olho.addScaledVector(passeio.vetor, passeio.foco * puxa)
    }
    passeio.abrindo += ((ia >= 0 ? 1 : 0) - passeio.abrindo) * (1 - Math.exp(-dt * (ia >= 0 ? 2 : 2.6)))
    veu.visible = passeio.abrindo > 0.004
    veuM.uniforms.uVeu.value = passeio.abrindo
    if (passeio.tom < 0 || ext || passeio.abrindo < 0.03) {
      passeio.tomQuer = noEscuro(passeio.metro) ? 1 : 0
    }
    if (passeio.tom < 0 || ext || calmo.matches || (passeio.abrindo < 0.03 && ia >= 0)) {
      passeio.tom = passeio.tomQuer
    } else {
      passeio.tom =
        passeio.tomQuer > passeio.tom ? Math.min(passeio.tomQuer, passeio.tom + dt) : Math.max(passeio.tomQuer, passeio.tom - dt)
    }
    veuM.uniforms.uCor.value
      .copy(uniformes.uB.value)
      .lerp(branco, 0.3)
      .lerp(passeio.v3cor.copy(uniformes.uA.value).lerp(passeio.preto, 0.3), suave(passeio.tom))
    if (passeio.emPe) {
      veuM.uniforms.uC.value.set(0.5, 0.09 + passeio.altPainel / 2, 1.1, passeio.altPainel * 0.78)
    } else {
      veuM.uniforms.uC.value.set((ACHADOS[passeio.ultimo]?.lado ?? 1) > 0 ? 0.23 : 0.77, 0.5, 0.36, 0.62)
    }
    if (ext) {
      olho.copy(ext.o)
      alvoV.copy(ext.a)
      olho.y += balanco
      alvoV.y += balanco
    } else if (!outro) {
      passeio.chegaPerto(olho, alvoV, dt, passeio.pos)
    }
    cam.position.copy(olho)
    cam.up.set(0, 1, 0)
    cam.lookAt(alvoV)
    passeio.euler.setFromQuaternion(cam.quaternion)
    const sm = 1 - passeio.foco * 0.75
    passeio.euler.y -= balancoMouse.x * 0.075 * sm
    passeio.euler.x -= balancoMouse.y * 0.03 * sm
    passeio.euler.z = ext ? ext.z : rola
    if (!ext && !outro && prologo.current) {
      passeio.euler.x += 0.9 * (1 - faixa(prologo.current.T, DESCE[0], DESCE[1] - 0.4))
    }
    cam.quaternion.setFromEuler(passeio.euler)
    const fov = mix((passeio.emPe ? 66 : 54) - passeio.foco * 7, 132, passeio.recua)
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov
      cam.updateProjectionMatrix()
    }
    {
      const b =
        passeio.emPe && !ext
          ? DESCE_PE *
            (outro ? faixa(passeio.metro, 56, 76) : faixa(passeio.metro, 10, 44)) *
            (1 - passeio.foco) *
            (1 - faixa(passeio.recua, 0, 0.3))
          : 0
      const novo = Math.abs(b - passeio.baixa) < 4e-4 ? b : mix(passeio.baixa, b, 1 - Math.exp(-dt * 7))
      if (Math.abs(novo - passeio.baixa) > 1e-6 || (novo && cam.view?.fullHeight !== passeio.altura)) {
        passeio.baixa = novo
        if (novo) {
          cam.setViewOffset(passeio.largura, passeio.altura, 0, -novo * passeio.altura, passeio.largura, passeio.altura)
        } else {
          cam.clearViewOffset()
        }
      }
    }
    cam.updateMatrixWorld()
    const esc = 1 / (2 * Math.tan((cam.fov * Math.PI) / 360))
    uniformes.uOlhar.value.set(
      -(voltaCurta(passeio.euler.y - giroS(sc)) + giroS(sc) - giro(dc)) * esc * 0.8 + passeio.metro * 0.0035,
      passeio.euler.x * esc,
    )
    if (ext) {
      for (const x of papeis) {
        x.o.visible = false
      }
    } else {
      dobrar(t, dt)
    }
    return { dc, sc, v3, ia }
  }

  return { posicionaCamera }
}

export type PosicionaCamera = ReturnType<typeof preparaPosicionaCamera>
