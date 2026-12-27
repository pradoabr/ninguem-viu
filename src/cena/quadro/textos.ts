import * as creditos from "../../pensadores/creditos"
import { CHAO, FIM, PENSA_D } from "../../caminho/trilho"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Achados } from "../comum/achados"
import type { Palavras } from "../comum/palavras"
import type { Base } from "../contexto"
import type { Ext } from "../motor"
import type { Camera } from "../passeio/camera"
import type { Caminhada } from "../passeio/caminhada"
import type { Medidas } from "../passeio/medidas"
import { GARFO_C, GARFO_P } from "../../pensadores/garfos"
import { faixa, limita } from "../../util/conta"

export function preparaPoeTextos(cenario: Base & Terreno & Plantio & Achados & Palavras & Medidas & Caminhada & Camera) {
  const {
    mundo,
    passeio,
    site,
    FRASES,
    porta,
    INI,
    outro,
    ACHADOS,
    cam,
    base,
    calmo,
    emCreditos,
    objetos,
    toque,
    mira,
    naBeira,
    aberta,
    pista,
    olho,
    noMetro,
    noArcoP,
    bifurca2,
    mouse,
    ondeA,
    recuoA,
    larg,
  } = cenario
  const { frases, pontos, setQualG, setLado, garfoRef, setTrilhas, depoisRef, setAberto } = site

  const poeTextos = ({ ext, sc, dc, ia }: { ext?: Ext; sc: number; dc: number; ia: number }) => {
    if (ext && !ext.dono) {
      for (const n of [...frases.current, ...pontos.current]) {
        if (n && n.style.visibility !== "hidden") {
          passeio.mostra(n, 0)
        }
      }
    } else {
      const firme = passeio.emPe || (toque && passeio.altura <= 520 && !emCreditos)
      const nitidez = FRASES.map((f) => {
        const fs = naBeira(f)
        const curta = f.v !== undefined || f.p !== undefined
        const falta = fs - sc
        const sai1 = f.p !== undefined && f.p > 20 && f.p < 222 && f.p % 25 < 10 ? (passeio.emPe ? 2.7 : 0.7) : 0
        return !aberta(f)
          ? 0
          : f.d > CHAO
            ? faixa(passeio.pos, FIM - 14, FIM - 5)
            : (1 - faixa(passeio.pos, CHAO + 1, CHAO + 5)) *
              (1 - faixa(falta, curta ? 12.5 : emCreditos ? 17 : 14, curta ? 15.5 : emCreditos ? 22 : 20)) *
              faixa(falta, (emCreditos ? 2.5 : 4) + (f.cedo ?? 0) + sai1, (emCreditos ? 5 : 6.5) + (f.cedo ?? 0) + sai1) *
              (1 - passeio.foco)
      })
      frases.current.forEach((n, j) => {
        if (!n) {
          return
        }
        const f = FRASES[j]
        const fs = naBeira(f)
        let o = nitidez[j]
        if (firme && o > 0 && !f.mini) {
          o = Math.max(0, o - nitidez.reduce((m, x, i) => (i !== j && !FRASES[i].mini && x > m ? x : m), 0))
        }
        passeio.mostra(
          n,
          o *
            (1 - faixa(passeio.sobeCeu, 0, 0.35)) *
            (porta > INI ? faixa(passeio.pos, porta, porta + 4) : 1) *
            (outro && passeio.recomeco?.la ? faixa(performance.now() - passeio.recomeco.t0, 900, 1600) : 1),
        )
        if (o < 0.01) {
          return
        }
        pista(fs, f.lado * (passeio.emPe ? (f.mini ? 0.55 : 0) : 1), 0, passeio.vetor)
        passeio.vetor.y = f.mini ? 5.2 : olho.y + (passeio.emPe ? 2.6 : 1.7) + (f.d > 380 ? 1.6 : 0)
        const q = passeio.naTela(passeio.vetor)
        if (f.mini) {
          passeio.mostra(n, o * faixa(q.x, 60, 110) * (1 - faixa(q.x, passeio.largura - 110, passeio.largura - 60)))
        }
        if (passeio.emPe && f.d <= CHAO) {
          if (f.mini) {
            const m2 = larg(n)[0] / 2 + 10
            n.style.transform = `translate3d(${limita(q.x, m2, passeio.largura - m2).toFixed(1)}px,${Math.max(q.y, passeio.altura * 0.34).toFixed(1)}px,0) translate(-50%,-50%)`
          } else {
            n.style.transform = `translate3d(${(passeio.largura / 2).toFixed(1)}px,${Math.max(66, passeio.altura * 0.1).toFixed(1)}px,0) translate(-50%,0)`
          }
          return
        }
        if (toque && passeio.altura <= 520 && f.d <= CHAO && !f.mini && !emCreditos) {
          n.style.transform = `translate3d(${(passeio.largura / 2).toFixed(1)}px,54px,0) translate(-50%,0)`
          return
        }
        const esc =
          f.d > CHAO
            ? 1
            : emCreditos
              ? limita(12 / q.prof, 0.86, passeio.emPe ? 1 : 1.12)
              : limita(12 / q.prof, 0.8, passeio.emPe ? 1.02 : 1.3)
        const meia = (larg(n)[0] * esc) / 2 + passeio.largura * 0.04
        n.style.transform = `translate3d(${(f.mini ? q.x : passeio.emPe || f.d > CHAO ? passeio.largura / 2 : limita(q.x, meia, passeio.largura - meia)).toFixed(1)}px,${(f.d > CHAO ? passeio.altura * (passeio.emPe ? 0.7 : 0.81) : (emCreditos ? passeio.altura * (f.d < 130 ? 0.17 : passeio.emPe ? 0.27 : 0.27) : limita(q.y, Math.max(passeio.altura * 0.2, (larg(n)[1] * esc) / 2 + (passeio.emPe ? 64 : 84)), passeio.altura * 0.6)) + (passeio.emPe && f.d === 175 ? passeio.altura * 0.1 : 0)).toFixed(1)}px,0) translate(-50%,-50%) scale(${esc.toFixed(3)})`
      })
      pontos.current.forEach((n, j) => {
        if (!n) {
          return
        }
        const rosto = ACHADOS[j].p !== undefined
        const falta = rosto ? noMetro(ACHADOS[j]) - sc : ACHADOS[j].d - dc
        const o = rosto
          ? (1 - faixa(falta, 19, 23)) * faixa(falta, 7.5, 9) * (1 - passeio.foco)
          : (1 - faixa(falta, 11, 17)) * faixa(falta, 3.2, 4.8)
        const some = ia === j ? 0 : 1
        const q = passeio.naTela(passeio.vetor.copy(objetos[j].position))
        mira[j] = {
          x: q.x,
          y: q.y,
          vale: some > 0 && falta > (rosto ? 6 : 2.5) && falta < (rosto ? 25 : 30) && q.prof > 0,
          raio: rosto
            ? (creditos.ROSTO * 0.5 * passeio.altura) / (2 * Math.tan((cam.fov * Math.PI) / 360) * q.prof)
            : limita(900 / q.prof, 64, 120),
        }
        if (rosto) {
          q.y = Math.min(
            passeio.naTela(passeio.vetor.setY(passeio.vetor.y - creditos.ROSTO * (passeio.emPe ? 0.5 : 0.55))).y + 88,
            passeio.altura - (passeio.altura < 520 ? 46 : passeio.emPe ? 112 : 156),
          )
          q.x = limita(q.x, larg(n)[0] / 2 + 14, passeio.largura - larg(n)[0] / 2 - 14)
        }

        const curto = toque && (passeio.emPe || passeio.altura <= 520) && !rosto
        if (curto && o > 0.01) {
          const meia = Math.max(larg(n.querySelector("small")!)[0], larg(n.querySelector("span")!)[0]) / 2 + 6
          const baixo = q.y + 72 + 60
          const sobe = baixo > passeio.altura - (passeio.emPe ? 34 : 8)
          const topo = q.y - 72 - 62
          const y2 = sobe ? Math.max(topo, 58) - (q.y + 72 + 4) : 0
          const naSeta = !sobe && baixo > passeio.altura - (passeio.emPe ? 146 : 132)
          n.style.setProperty("--ty", y2.toFixed(0) + "px")
          n.style.setProperty("--tx", (limita(q.x, meia + 6, passeio.largura - meia - (naSeta ? 84 : 6)) - q.x).toFixed(0) + "px")
        }
        const dentro = curto
          ? faixa(q.y, 20, 60) *
            (1 - faixa(q.y, passeio.altura - 30, passeio.altura)) *
            faixa(q.x, 0, 30) *
            (1 - faixa(q.x, passeio.largura - 30, passeio.largura))
          : faixa(q.x, 10, 70) *
            (1 - faixa(q.x, passeio.largura - 70, passeio.largura - 10)) *
            (rosto && (passeio.emPe || passeio.altura < 520) ? 1 : 1 - faixa(q.y, passeio.altura - 150, passeio.altura - 90))
        const com = n === document.activeElement
        passeio.mostra(n, o * some * (com ? 1 : dentro))
        if (o * (com ? 1 : dentro) < 0.01) {
          return
        }
        n.style.transform = `translate3d(${q.x.toFixed(1)}px,${(com ? Math.min(q.y, passeio.altura - 100) : q.y).toFixed(1)}px,0) translate(-50%,-72px)`
      })

      {
        {
          const q = emCreditos && dc > PENSA_D - 2 && !noArcoP(sc) ? 1 : 0
          if (emCreditos && q !== passeio.qualG && !(noArcoP(sc) && !passeio.qualG)) {
            passeio.qualG = q
            passeio.garfo = q ? GARFO_C : GARFO_P
            passeio.confirmou = false
            passeio.escolhido = q ? (passeio.volteia ? 1 : null) : passeio.volteiaP ? 0 : null
            setQualG(q)
            setLado(passeio.escolhido ?? -1)
          }
        }
        const o =
          faixa(dc, passeio.garfo.de, passeio.garfo.de + 3.2) *
          (1 - faixa(dc, passeio.garfo.trava - 1, passeio.garfo.trava + 1.6)) *
          (1 - passeio.foco)
        const n = garfoRef.current
        passeio.pergunta1 = o
        if (n) {
          passeio.mostra(n, o)
          n.style.pointerEvents = o > 0.5 ? "auto" : "none"
          n.inert = o < 0.5
          if (o > 0.6 && passeio.escolhido === null && passeio.ultX >= 0) {
            passeio.aponta(passeio.ultX)
          }
        }
        if (dc > passeio.garfo.trava && !passeio.confirmou) {
          if (passeio.escolhido === null) {
            bifurca2(emCreditos ? (passeio.qualG ? 0 : 1) : toque ? Math.round(Math.random()) : mouse.x < 0 ? 0 : 1, true)
          }
          passeio.confirmou = true
          if (!emCreditos && base.trilhas[mundo] !== passeio.escolhido) {
            base.trilhas = { ...base.trilhas, [mundo]: passeio.escolhido! }
            setTrilhas(base.trilhas)
          }
        }
        depoisRef.current.forEach((p, k) => {
          if (p) {
            passeio.mostra(
              p,
              emCreditos || passeio.sorteado || passeio.escolhido === null
                ? 0
                : (k
                    ? faixa(dc, 376.6, 378.8) * (1 - faixa(dc, 383.4, 385.6))
                    : faixa(dc, 367.4, 369.4) * (1 - faixa(dc, 374.4, 376.4))) *
                    (1 - passeio.foco),
            )
          }
        })
      }
      if (ia >= 0 && calmo.matches) {
        if (Math.abs(ondeA(ACHADOS[ia]) - passeio.abriuEm) > 6.5) {
          setAberto(-1)
        }
      } else if (ia >= 0) {
        const longe = Math.abs(noMetro(ACHADOS[ia]) - recuoA(ACHADOS[ia]) - ondeA(ACHADOS[ia]))
        if (longe < 3) {
          passeio.chegou = true
        } else if (passeio.chegou && longe > 6.5) {
          setAberto(-1)
        }
      }
    }
  }

  return { poeTextos }
}

export type PoeTextos = ReturnType<typeof preparaPoeTextos>
