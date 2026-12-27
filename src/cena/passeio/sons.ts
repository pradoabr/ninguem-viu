import { CHAO } from "../../caminho/trilho"
import type { Brotos } from "../base/brotos"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import type { Camera } from "./camera"
import type { Teclado } from "../tipos"
import { limita } from "../../util/conta"

export function montaSons(cenario: Base & Terreno & Brotos & Camera) {
  const { mundo, passeio, site, ambiente, outro, platao, porta, INI, calmo, brotos, desl } = cenario
  const { som, prologo } = site
  const pisa = ambiente.piso
  const JANELAS = outro ? [] : [47, 52, 56, 61, 65, 70, 74, 79]
  const LAMPIOES = platao
    ? Array.from({ length: 6 }, (_, i) => 320.4 + i * 0.55)
    : outro
      ? []
      : Array.from({ length: 8 }, (_, i) => 178.6 + i * 5.2)
  const FLORES = [373, 376, 379, 382, 385, 388, 391, 394, 397]
  const ASAS = ambiente.asas
  let pisada = 0
  let noAr = false
  let dSom = -1
  let gSom = -1
  const brotou = new Set<number>()

  passeio.sonoriza = () => {
    const s = som.current
    const n = Math.floor(passeio.passo / Math.PI)
    const lado =
      porta > INI && passeio.pos < porta
        ? 0
        : limita((passeio.naTela(passeio.vetor.copy(passeio.andante.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.5
    if (n !== pisada && passeio.planar < 0.35 && passeio.noPulo < 0.1 && passeio.metro < CHAO - 0.5 && !calmo.matches) {
      s?.passo(
        porta > INI && passeio.pos < porta - 9 ? "pedra" : pisa(passeio.metroGuia),
        0.75 + 0.35 * passeio.ritmo,
        lado + (n % 2 ? 0.08 : -0.08),
      )
    }
    pisada = n
    if (!noAr && passeio.planar > 0.45) {
      noAr = true
      s?.capa(true)
    }
    if (noAr && passeio.planar < 0.2) {
      noAr = false
      s?.capa(false)
      s?.passo(pisa(passeio.metroGuia), 1.4, lado)
    }
    if (dSom >= 0 && passeio.metro > dSom && passeio.metro - dSom < 12) {
      const cruzou = (x: number) => dSom < x && passeio.metro >= x
      if (JANELAS.some(cruzou)) {
        s?.apaga()
      }
      LAMPIOES.forEach((x, k) => cruzou(x) && (platao ? s?.corda(k) : s?.acende(k)))
      if (!outro) {
        FLORES.forEach((x, k) => cruzou(x) && s?.acende(k + 2))
      }
      if (mundo === "creditos") {
        for (let k = 0; k < 8; k++) {
          if (cruzou(139.5 + k * 1.7)) {
            s?.acende(k)
          }
        }
      }
      if (ASAS.some(cruzou)) {
        s?.asas()
      }
    }
    dSom = passeio.metro
    if (passeio.teclado) {
      for (const [n, f] of (passeio.teclado as Teclado).notas.splice(0)) {
        s?.tecla(n, f, lado)
      }
    }
    if (mundo === "creditos") {
      brotos.forEach((b, i) => {
        if (b.mola && b.p > 0.08 && b.p < 0.5 && !brotou.has(i)) {
          brotou.add(i)
          s?.brota(brotou.size, lado)
        } else if (b.p === 0) {
          brotou.delete(i)
        }
      })
    }
    if (
      !outro &&
      gSom >= 0 &&
      Math.abs(passeio.metroGuia - gSom) < 6 &&
      gSom < 46.5 !== passeio.metroGuia < 46.5 &&
      desl.length() < 3
    ) {
      s?.arco()
    }
    gSom = passeio.metroGuia
    s?.lugar(
      porta > INI && passeio.pos < porta ? 0 : passeio.metro,
      passeio.ritmo,
      passeio.sopro,
      passeio.planar,
      porta > INI && passeio.pos < porta ? "kant" : !outro && prologo.current ? "abertura" : mundo,
    )
  }
}
