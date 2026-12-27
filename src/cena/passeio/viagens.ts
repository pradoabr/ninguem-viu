import type { Terreno } from "../base/terreno"
import type { Aguada } from "../comum/aguada"
import type { Portal } from "../comum/portal"
import type { Base } from "../contexto"
import type { Caminhada } from "./caminhada"
import type { Laco } from "./laco"
import type { Medidas } from "./medidas"
import { CHEGA, PORTAIS } from "../../pensadores/portais"
import type { Mundo } from "../../pensadores/tipos"
import { limita } from "../../util/conta"

export function montaViagens(cenario: Base & Terreno & Aguada & Portal & Medidas & Caminhada & Laco) {
  const {
    mundo,
    passeio,
    site,
    ACHADOS,
    raizEl,
    calmo,
    base,
    outro,
    porta,
    INI,
    lavaM,
    portalC,
    mira,
    noMetro,
    recuoA,
    ondeA,
    alcance,
    vaiPorta,
  } = cenario
  const { som, setAberto, setVistosDe, origem, aKant, atravessa, prologo, travessia, portais } = site

  const descobre = (i: number) => {
    som.current?.objeto(ACHADOS[i].som ?? i, limita(((mira[i]?.x ?? passeio.largura / 2) / passeio.largura) * 2 - 1, -1, 1) * 0.6)
    const y = raizEl.offsetTop + passeio.paraY(noMetro(ACHADOS[i]) - recuoA(ACHADOS[i]))
    passeio.chegou = false
    passeio.abriuEm = ondeA(ACHADOS[i])
    passeio.viagem = null
    passeio.depois = 0
    if (!calmo.matches) {
      passeio.voo = {
        de: scrollY,
        para: y,
        t0: performance.now(),
        seg: limita(Math.abs(noMetro(ACHADOS[i]) - recuoA(ACHADOS[i]) - ondeA(ACHADOS[i])) / 8, 1.4, 3),
      }
    }
    setAberto(i)
    setVistosDe((l) => (l[mundo]?.includes(i) ? l : { ...l, [mundo]: [...(l[mundo] ?? []), i] }))
  }

  const irAte = (para: number, seg: number) => {
    const y = para < 0 ? raizEl.offsetTop + alcance() + innerHeight * 0.94 : raizEl.offsetTop + passeio.paraY(para)
    passeio.chegou = true
    passeio.viagem = null
    if (calmo.matches) {
      scrollTo(0, y)
    } else {
      passeio.voo = { de: scrollY, para: y, t0: performance.now(), seg }
    }
  }

  const aPe = (m: Mundo) => m !== "kant" && m !== "creditos" && !calmo.matches && base.prontos.has("kant")

  const recomecar = () => {
    if (outro) {
      origem.current = null
      aKant.current = false
      return atravessa.current("kant")
    }
    if (calmo.matches) {
      return scrollTo(0, raizEl.offsetTop)
    }
    if (passeio.recomeco) {
      return
    }
    passeio.viagem = passeio.voo = null
    raizEl.classList.add("nv-indo")
    lavaM.uniforms.uPonto.value.set(0.12, 0.15)
    passeio.recomeco = { t0: performance.now(), la: false }
  }

  const atravessar = (m: Mundo) => {
    if (passeio.passa || passeio.pediu) {
      return
    }
    if (
      m === "creditos" &&
      !calmo.matches &&
      portalC &&
      !passeio.recomeco &&
      !passeio.partiu &&
      !prologo.current &&
      !raizEl.classList.contains("nv-simples")
    ) {
      origem.current = { m: mundo, y: scrollY - raizEl.offsetTop }
      passeio.viagem = passeio.voo = null
      passeio.depois = 0
      setAberto(-1)
      base.escolha = 0
      base.passagem = null
      base.vai = m
      passeio.pediu = performance.now()
      passeio.chegou = true
      travessia.current?.replaceChildren()
      raizEl.classList.add("nv-indo", "nv-cruzando")
      som.current?.toque()

      const y = scrollY - raizEl.offsetTop
      const y1 =
        y > passeio.paraY(404) + 2 ? passeio.paraY(404) : passeio.pos < porta + 1 && porta > INI ? passeio.paraY(porta + 5.5) : y
      if (y1 !== y) {
        passeio.voo = {
          de: Math.min(scrollY, raizEl.offsetTop + alcance() + innerHeight),
          para: raizEl.offsetTop + y1,
          t0: performance.now(),
          seg: 1.5,
        }
      }
      return
    }
    if (m === "creditos" && passeio.recomeco?.la) {
      return void setTimeout(() => atravessa.current(m), 120)
    }
    passeio.aguada(m)
  }

  passeio.aguada = (m: Mundo) => {
    if (passeio.recomeco?.la && performance.now() - passeio.recomeco.t0 < 1300) {
      return void setTimeout(() => atravessa.current(m), 120)
    }
    if ((passeio.recomeco && !passeio.recomeco.la) || passeio.partiu || m === mundo) {
      return
    }
    passeio.viagem = passeio.voo = null
    passeio.depois = 0
    som.current?.portal()
    if (!outro && passeio.metro < 20 && m !== "creditos" && !calmo.matches) {
      return vaiPorta(
        PORTAIS.findIndex((p) => p.id === m),
        "voa",
      )
    }
    setAberto(-1)
    const n = portais.current[PORTAIS.findIndex((p) => p.id === m)]?.getBoundingClientRect()
    lavaM.uniforms.uPonto.value.set(
      n && passeio.metro < 20 ? (n.left + n.width / 2) / passeio.largura : 0.5,
      n && passeio.metro < 20 ? 1 - (n.top + n.height * 0.6) / passeio.altura : 0.1,
    )
    const volta0 = mundo === "creditos" && origem.current?.m === m
    lavaM.uniforms.uPara.value.set(CHEGA[aPe(m) && !volta0 ? "kant" : m])
    raizEl.classList.add("nv-indo", "nv-cruzando")
    const p = travessia.current!
    const alvoP = PORTAIS.find((q) => q.id === m)
    if (m === "creditos" && !origem.current) {
      origem.current = { m: mundo, y: scrollY - raizEl.offsetTop }
    }
    p.replaceChildren(
      ...(m === "kant"
        ? []
        : [
            ["b", alvoP?.nome ?? "Créditos"],
            ["span", alvoP?.chama ?? "Por trás da carta"],
          ]
      ).map(([tag, texto]) => Object.assign(document.createElement(tag), { textContent: texto })),
    )
    passeio.recomeco = { t0: performance.now(), la: false, para: m }
  }

  return { descobre, irAte, aPe, recomecar, atravessar }
}

export type Viagens = ReturnType<typeof montaViagens>
