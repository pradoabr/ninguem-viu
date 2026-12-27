import { CHAO } from "../../caminho/trilho"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Abertura } from "../comum/abertura"
import type { Palavras } from "../comum/palavras"
import type { Base } from "../contexto"
import type { Ext } from "../motor"
import type { Bolha } from "../mundos/kant/bolha"
import type { Totens } from "../mundos/kant/totens"
import type { Camera } from "../passeio/camera"
import { DESCE } from "../../pensadores/conto"
import { PORTAIS } from "../../pensadores/portais"
import { faixa, suave } from "../../util/conta"

export function preparaCuidaEntrada(cenario: Base & Terreno & Materiais & Totens & Bolha & Palavras & Abertura & Camera) {
  const {
    passeio,
    site,
    outro,
    base,
    raizEl,
    cv,
    cam,
    porta,
    INI,
    calmo,
    uniformes,
    branco,
    alvosNome,
    alvosPortal,
    cerca,
    toque,
    pA,
    palcoEl,
  } = cenario
  const { prologo, abertura, vitrine, portais, conta, dica } = site

  const cuidaEntrada = ({ ext, dt, ia }: { ext?: Ext; dt: number; ia: number }) => {
    const mm = ext ? ext.m : passeio.metro
    const e = outro ? 0 : 1 - faixa(mm, 3, 13)
    const entra = passeio.recomeco?.la ? faixa(performance.now() - passeio.recomeco.t0, 600, 1300) : 1
    const home = prologo.current && !outro ? faixa(prologo.current.T, 37.2, DESCE[1]) : 1
    if (abertura.current) {
      passeio.mostra(abertura.current, e * home)
    }
    if (vitrine.current) {
      passeio.mostra(vitrine.current, e * entra * home * (base.indo ? 1 - faixa(mm, 0.1, 1.6) : 1))
    }
    raizEl.classList.toggle("nv-prologando", home < 0.5)
    raizEl.classList.toggle("nv-na-entrada", !outro && mm < 6)
    raizEl.classList.toggle("nv-escolheu", !outro && passeio.emPe && passeio.apontou)
    if (!outro) {
      const j = ext ? (ext.j ?? 0) : base.escolha
      cerca(j, dt, home < 0.6 || (passeio.emPe && !passeio.apontou && !ext) ? 99 : mm)
    }
    portais.current.forEach((n, j) => {
      if (!n) {
        return
      }
      passeio.mostra(n, e * entra * home)
      if (e < 0.01) {
        return
      }
      const q = passeio.naTela(alvosNome[j])
      if (passeio.emPe) {
        const casaP = [
          [0.525, 0],
          [0.34, 0],
          [0.405, 1],
          [0.627, 1],
          [0.15, 1],
          [0.8, 0],
          [0.135, 0],
          [0.852, 1],
        ][j]
        const y0 = Math.max(passeio.naTela(pA.copy(alvosPortal[0]).setY(alvosPortal[0].y + 21.5)).y - 132, 142)
        n.style.transform = `translate3d(${(cv.clientWidth * casaP[0]).toFixed(1)}px,${(y0 + casaP[1] * 72).toFixed(1)}px,0) translate(-50%,-100%)`
        n.style.setProperty("--alto", casaP[1] ? "70px" : `${passeio.altura * 0.17}px`)
        return
      }
      if (toque && passeio.altura <= 520) {
        const alto = ((j ? 15 : 23) * passeio.altura) / (2 * Math.tan((cam.fov * Math.PI) / 360) * q.prof)
        const meio = 8 + PORTAIS[j].nome.length * 4.6
        const x = Math.min(Math.max(q.x + [0, 0, -7, 8, 3, 0, -7, 0][j], meio), cv.clientWidth - meio)
        const y = passeio.naTela(alvosNome[0]).y + (j === 5 ? 23 : 0)
        n.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-100%)`
        n.style.setProperty("--alto", `${alto}px`)
        return
      }
      n.style.transform = `translate3d(${Math.min(Math.max(q.x, Math.min(q.x + 64, 22 + PORTAIS[j].nome.length * 4.2)), cv.clientWidth - 22 - PORTAIS[j].nome.length * 4.2).toFixed(1)}px,${q.y.toFixed(1)}px,0) translate(-50%,-100%)`
      n.style.setProperty("--alto", `${((j ? 15 : 23) * passeio.altura) / (2 * Math.tan((cam.fov * Math.PI) / 360) * q.prof)}px`)
    })
    if (conta.current) {
      passeio.mostra(
        conta.current,
        outro ? faixa(passeio.pos, porta, porta + 4) : ext && !ext.dono ? 0 : faixa(passeio.metro, 8, 20),
      )
    }
    if (!ext || ext.dono) {
      passeio.parado = Math.abs(passeio.velocidade) < 0.15 ? passeio.parado + dt : 0
    }
    if (dica.current && (!ext || ext.dono)) {
      const j = outro || mm >= 12 ? -1 : (ext?.j ?? base.escolha)
      const nome = j > 0 || (j === 0 && (passeio.apontou || mm > 1)) ? PORTAIS[j].nome : ""
      const poe2 = toque || passeio.emPe
      const tx =
        j < 0
          ? toque
            ? "Segure a seta para andar"
            : "Role para baixo ou aperte a tecla"
          : nome && base.indo
            ? `Entrando com ${nome}`
            : nome
              ? toque
                ? "Escolha uma entrada"
                : poe2
                  ? `Role para entrar com ${nome}`
                  : `Para entrar com ${nome}, role ou aperte a tecla`
              : toque
                ? "Escolha uma entrada"
                : "Escolha uma entrada ou role para começar"
      if (dica.current.textContent !== tx) {
        dica.current.textContent = tx
      }
    }
    if (dica.current) {
      passeio.mostra(
        dica.current,
        home *
          Math.max(
            outro && porta > INI ? 0 : 1 - faixa(mm - INI, 1.5, 8),
            ia < 0 && !calmo.matches && passeio.pergunta1 < 0.02 ? faixa(passeio.parado, 3.2, 4.2) : 0,
          ),
      )
    }
    const cede =
      passeio.recua > 0.45
        ? faixa(passeio.recua, 0.45, 0.6)
        : faixa(Math.abs(suave(passeio.tom) - 0.5), 0.03, 0.34) * (1 - faixa(passeio.recua, 0.34, 0.45))
    const aa = Math.round(cede * 255)
      .toString(16)
      .padStart(2, "0")
    const perto2 = (a: string, b: string) => {
      if (a.length !== 9 || b.length !== 9 || a.slice(7) !== b.slice(7)) {
        return a === b
      }
      let s = 0
      for (const k of [1, 3, 5]) {
        s += Math.abs(parseInt(a.slice(k, k + 2), 16) - parseInt(b.slice(k, k + 2), 16))
      }
      return s < 10
    }
    const cor = (nome: "--tinta" | "--papel", v: string) => {
      for (const [onde, n] of [
        ["", palcoEl],
        ["el", raizEl],
      ] as const) {
        if (onde && passeio.pos < CHAO - 14 && base.cores[nome + onde]) {
          continue
        }
        const u = base.cores[nome + onde]
        if (u && perto2(u, v)) {
          continue
        }
        base.cores[nome + onde] = v
        n.style.setProperty(nome, v)
      }
    }
    cor(
      "--tinta",
      ext?.tinta?.[0] ??
        (passeio.recua > 0.45
          ? "#172638"
          : passeio.tom > 0.5
            ? "#f3f1e6"
            : "#" + passeio.v3cor.copy(uniformes.uTraco.value).lerp(passeio.preto, 0.25).getHexString()) + aa,
    )
    if (passeio.recua > 0.45) {
      uniformes.uPapel.value.set("#f4ecdd")
    } else {
      uniformes.uPapel.value
        .copy(uniformes.uB.value)
        .lerp(branco, 0.25)
        .lerp(passeio.v3cor.copy(uniformes.uA.value).lerp(passeio.preto, 0.25), suave(passeio.tom))
    }
    cor("--papel", ext?.tinta?.[1] ?? "#" + uniformes.uPapel.value.getHexString() + aa)
  }

  return { cuidaEntrada }
}

export type CuidaEntrada = ReturnType<typeof preparaCuidaEntrada>
