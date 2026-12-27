import * as THREE from "three"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Acabamento } from "../comum/acabamento"
import type { Ar } from "../comum/ar"
import type { Base } from "../contexto"
import type { Noite } from "../mundos/kant/noite"
import type { Totens } from "../mundos/kant/totens"
import { PORTAIS } from "../../pensadores/portais"
import { criaDobra } from "../../telas/dobra"
import { NITIDEZ, aparelho } from "../../util/aparelho"

export function montaMedidas(cenario: Base & Terreno & Materiais & Totens & Noite & Ar & Acabamento) {
  const { mundo, passeio, site, cv, renderizador, cam, raizEl, lixo, cena, uniformes, emPe0, estM, noM, poM, folha, janela } =
    cenario
  const { RESUMO } = site
  passeio.emPe = emPe0

  const medir = () => {
    passeio.largura = cv.clientWidth
    passeio.altura = cv.clientHeight
    passeio.emPe = passeio.largura < passeio.altura
    const pr = Math.min(devicePixelRatio, NITIDEZ[aparelho.nivel])
    if (renderizador.getPixelRatio() !== pr) {
      renderizador.setPixelRatio(pr)
    }
    if (cv.width !== Math.floor(passeio.largura * pr) || cv.height !== Math.floor(passeio.altura * pr)) {
      renderizador.setSize(passeio.largura, passeio.altura, false)
    }
    if (folha.width !== cv.width || folha.height !== cv.height) {
      folha.setSize(cv.width, cv.height)
      janela.setSize(cv.width, cv.height)
    }
    uniformes.uTela.value.set(cv.width, cv.height)
    uniformes.uH.value = Math.min(cv.height, cv.width * 1.5)
    poM.uniforms.uP.value = estM.uniforms.uP.value = noM.uniforms.uP.value = renderizador.getPixelRatio()
    cam.aspect = passeio.largura / passeio.altura
    cam.updateProjectionMatrix()
  }

  const mira: { x: number; y: number; vale: boolean; raio: number }[] = []
  const livros = raizEl.querySelector<HTMLElement>(".nv-livros")!
  const painel = raizEl.querySelector<HTMLElement>(".nv-achado")

  const papeis = RESUMO.map((_, i) => {
    const x = criaDobra(uniformes, mundo === "creditos" ? "#e0a458" : PORTAIS.find((p) => p.id === mundo)!.cor[0], lixo)
    x.o.renderOrder = 60 - i * 0.1
    cena.add(x.o)
    return x
  })
  const qDobra = new THREE.Quaternion()
  const eDobra = new THREE.Euler()

  return { medir, mira, livros, painel, papeis, qDobra, eDobra }
}

export type Medidas = ReturnType<typeof montaMedidas>
