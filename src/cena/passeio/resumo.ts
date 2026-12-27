import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import type { Medidas } from "./medidas"
import { faixa, limita, mix, suave } from "../../util/conta"

export function montaFolhasDoResumo(cenario: Base & Terreno & Medidas) {
  const { passeio, site, calmo, cam, papeis, livros, eDobra, qDobra } = cenario
  const { ceuRef } = site
  let abreT = 0
  const MONTA = (i: number) => 0.55 + i * 0.34

  const dobrar = (t: number, dt: number) => {
    const surge = faixa(passeio.sobeCeu, 0.45, 0.85)
    const some = surge <= 0.01
    if (some) {
      for (const x of papeis) {
        x.o.visible = false
      }
      if (passeio.sobeCeu < 0.2 && abreT) {
        abreT = 0
        for (const n of livros.querySelectorAll(".nv-veio")) {
          n.classList.remove("nv-veio")
        }
      }
      return
    }
    const telas = [...ceuRef.current!.children] as HTMLElement[]
    const H = innerHeight
    const w = calmo.matches ? 0 : t
    abreT = calmo.matches ? 9 : surge > 0.5 ? abreT + dt : abreT
    const vem = [...telas[0].querySelectorAll<HTMLElement>(".nv-ideia"), ...telas[0].querySelectorAll<HTMLElement>("figure")]
    vem.forEach((n, i) => {
      if (abreT > MONTA(i) + 0.5) {
        n.classList.add("nv-veio")
      }
    })
    const mede2 = (n: HTMLElement, f: DOMRect, foge: number, forma: number, reta: number, q0 = false) => {
      const s = n.getBoundingClientRect()
      const l0 = Math.min(s.width, s.height * (q0 ? [1, 1.25, 1.2, 1.02, 1][forma] : 1.25)) / 2
      return {
        forma,
        x: s.left + s.width / 2 - passeio.largura / 2,
        y: s.top - foge + s.height / 2 - passeio.altura / 2,
        sx: reta ? s.width / 2 : l0,
        sy: reta ? s.height / 2 : l0,
        reta,
      }
    }
    const quadros = telas.map((n) => n.getBoundingClientRect())
    const meios = quadros.map((f) => f.top + f.height / 2 - H / 2)
    const tem = telas.filter((n) => n.querySelector(".nv-lugar")).length
    if (tem > 1 && meios[1] < 0) {
      for (const x of papeis) {
        x.o.visible = false
      }
      return
    }
    const bruto = tem > 1 ? limita(-meios[0] / Math.max(1, meios[1] - meios[0])) : 0
    const k = calmo.matches ? (bruto > 0.5 ? 1 : 0) : faixa(bruto, 0.3, 0.78)
    const lugarDe = (q: number, i: number) => {
      const f = quadros[q]
      return q
        ? mede2(telas[q].querySelector<HTMLElement>(".nv-lugar")!, f, meios[q] - limita(meios[q], -0.1 * H, 0.1 * H), 0, 1)
        : mede2(telas[0].querySelectorAll<HTMLElement>(".nv-ideia .nv-lugar")[i], f, 0, (i % 4) + 1, 0, true)
    }
    const D = 6
    const px = (2 * D * Math.tan((cam.fov * Math.PI) / 360)) / passeio.altura
    papeis.forEach((dobra, i) => {
      const a = lugarDe(0, i)
      const b = tem > 1 ? lugarDe(1, i) : a
      const junta = i ? k : 0
      dobra.o.visible = junta < 0.97
      if (!dobra.o.visible) {
        return
      }
      const e0 = k > 0 ? 1 : faixa(abreT, MONTA(i) - 0.35, MONTA(i) + 0.75)
      const e = suave(e0)
      const m = (x: "x" | "y" | "sx" | "sy" | "reta") => mix(a[x], b[x], k)
      if (e0 < 1) {
        dobra.muda(0, a.forma, e0, w)
      } else {
        dobra.muda(a.forma, b.forma, k, w)
      }
      const reta = m("reta")
      const px2 = px
      const solto = 1 - reta
      const gira = Math.sin(k * Math.PI) + Math.sin(e0 * Math.PI) * 0.8
      const lado = m("x") > 0 ? -1 : 1
      eDobra.set(
        solto * (0.07 * Math.sin(w * 0.5 + i) + 0.1) + gira * 0.12,
        solto * (0.16 * Math.sin(w * 0.37 + 1 + i * 1.7) + lado * 0.16) + gira * 0.22,
        solto * 0.04 * Math.sin(w * 0.43 + i * 2) + (1 - e) * (0.09 * i - 0.12),
      )
      dobra.o.quaternion.copy(cam.quaternion).multiply(qDobra.setFromEuler(eDobra))
      const maco = Math.min(H * 0.1, passeio.largura * 0.16)
      const x = mix((i - 1.5) * maco * 0.1, m("x"), e)
      const y = mix(0, m("y") + solto * 5 * Math.sin(w * 0.6 + i * 1.3), e) - Math.sin(e0 * Math.PI) * H * 0.05
      passeio.vetor.set(x * px2, -(y - passeio.baixa * passeio.altura) * px2, -D - i * 0.02).applyQuaternion(cam.quaternion)
      dobra.o.position.copy(cam.position).add(passeio.vetor)
      const c = px2 * (0.6 + 0.4 * surge) * (1 - 0.14 * Math.sin(k * Math.PI)) * (1 - 0.55 * junta)
      const sx = mix(maco * 0.76, m("sx"), e)
      const sy = mix(maco, m("sy"), e)
      dobra.o.scale.set(sx * c, sy * c, mix(sx, sy, 0.5) * c)
      dobra.alfa.value = surge * (1 - faixa(junta, 0.75, 0.97)) * (1 - faixa(bruto, 0.95, 1))
    })
  }

  return { dobrar }
}

export type FolhasDoResumo = ReturnType<typeof montaFolhasDoResumo>
