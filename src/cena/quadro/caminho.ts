import { giro, lugar } from "../../caminho/trilho"
import type { Terreno } from "../base/terreno"
import type { Ar } from "../comum/ar"
import type { Palavras } from "../comum/palavras"
import type { Base } from "../contexto"
import type { Fitas } from "../mundos/kant/fitas"
import type { Galeria } from "../mundos/kant/galeria"
import type { Noite } from "../mundos/kant/noite"
import type { Pedestais } from "../mundos/kant/pedestais"
import type { TorreSolta } from "../mundos/kant/torreSolta"
import type { Medidas } from "../passeio/medidas"
import { faixa, limita, suave } from "../../util/conta"

export function preparaTransformaCaminho(
  cenario: Base & Terreno & Pedestais & Galeria & TorreSolta & Noite & Fitas & Palavras & Ar & Medidas,
) {
  const {
    passeio,
    site,
    calmo,
    cam,
    ambiente,
    relevo,
    outro,
    raizEl,
    trio,
    galeria,
    soltas,
    estM,
    estrelas,
    constM,
    constel,
    constG,
    noG,
    noM,
    fitas,
    palavras,
    notas,
    poM,
    livros,
  } = cenario
  const { som } = site

  const transformaCaminho = ({ t, dt, noite }: { t: number; dt: number; noite: number }) => {
    const solta = faixa(passeio.metro, 112, 134)
    fitas.forEach((m, j) => {
      m.uniforms.uT.value = t
      m.uniforms.uSolta.value = limita(solta * 1.5 - (j % 5) * 0.1)
    })
    trio.forEach((q, j) => {
      const cai = j < 2 ? faixa(passeio.metro, 151 + j * 3, 164 + j * 4) : 0
      q.m.forEach((m) => (m.uniforms.uAlfa.value = 1 - cai))
      q.g.visible = cai < 0.99
      q.g.rotation.z = cai * (j ? -0.16 : 0.16)
    })
    for (const g of galeria) {
      const s = faixa(passeio.metro, g.d - 50 + g.y, g.d - 27 + g.y)
      g.o.position.y = g.y - (1 - s) * (14 + g.y)
      g.o.visible = s > 0.002
    }
    for (const q of soltas) {
      const s = faixa(passeio.metro, 236 + q.r[0] * 12, 256 + q.r[0] * 12)
      const f = calmo.matches ? 0 : 1
      q.o.visible = passeio.metro > 196 && passeio.metro < 286
      q.o.position.lerpVectors(q.de, q.para, s)
      q.o.position.y += Math.sin(t * 0.4 + q.r[4] * 9) * 0.35 * s * f + faixa(passeio.metro, 264, 279) * 46 * (0.8 + q.r[1])
      q.o.rotation.set((q.r[1] - 0.5) * 2.6 * s + t * 0.03 * s * f, q.g + (q.r[2] - 0.5) * 3 * s, (q.r[3] - 0.5) * 2.2 * s)
    }
    for (const p of palavras) {
      const falta = p.d - passeio.metro
      p.o.visible = falta > -2 && falta < 36
      if (!p.o.visible) {
        continue
      }
      if (!p.achou && p.sempre && falta < (typeof p.sempre === "number" ? p.sempre : 28)) {
        p.achou = true
      }
      if (!p.achou && performance.now() - passeio.cursor.t < 260 && falta < 24) {
        const q = passeio.naTela(p.o.position)
        const px = (passeio.altura / (2 * Math.tan((cam.fov * Math.PI) / 360) * Math.max(0.5, q.prof))) * p.o.scale.x
        const via = p.achou
        p.achou =
          q.prof > 1 &&
          Math.abs(passeio.cursor.x * passeio.largura - q.x) < p.w * px * 0.42 &&
          Math.abs(passeio.cursor.y * passeio.altura - q.y) < p.h * px * 1.1 + 24
        if (p.achou && !via) {
          som.current?.revela()
        }
      }
      const u = p.m.uniforms.uAchou
      const c = passeio.naTela(p.base)
      const px = passeio.altura / (2 * Math.tan((cam.fov * Math.PI) / 360) * Math.max(0.5, c.prof))
      const meio = Math.min(passeio.largura / 2, ((p.m.uniforms.uLarg.value * 1.25 + 0.05) * p.w * px * p.o.scale.x) / 2 + 6)

      const puxa = limita(c.x, meio, passeio.largura - meio) - c.x
      p.o.position.copy(p.base).addScaledVector(passeio.vetor.setFromMatrixColumn(cam.matrixWorld, 0), puxa / px)
      const cabe = Math.abs(puxa) < meio * 1.15
      u.value +=
        ((p.achou && cabe && passeio.foco < 0.25 && !(p.sempre && p.d < 175 && falta < 11) ? 1 : 0) - u.value) *
        (calmo.matches ? 1 : 1 - Math.exp(-dt * 2.6))
    }
    for (const n of notas) {
      n.o.visible = Math.abs(n.d - passeio.metro) < 60
      if (!n.o.visible) {
        continue
      }
      const q = n.d - passeio.metro
      const w = calmo.matches ? 0 : t
      lugar(n.d - 2.4 * Math.sin(w * 0.16 + n.r), n.l + 0.5 * Math.sin(w * 0.33 + n.r * 2), 0, n.o.position)
      n.o.position.y =
        (ambiente.abismo && n.d > 276 && n.d < 330 ? 0 : Math.max(0, relevo(n.o.position.x, n.o.position.z))) +
        n.y +
        passeio.voando * 0.9 +
        0.3 * Math.sin(w * 0.5 + n.r)
      n.o.scale.setScalar(Math.max(0.001, faixa(n.o.position.distanceTo(cam.position), 2, 7)))
      n.o.rotation.set(0.5 * Math.sin(w * 0.4 + n.r) + q * 0.05, giro(n.d) + n.r + q * 0.07, 0.6 * Math.sin(w * 0.3 + n.r * 3))
    }
    estM.uniforms.uN.value = noite * (1 - 0.55 * suave(passeio.sobeCeu))
    estrelas.visible = noite > 0
    estrelas.position.copy(cam.position)
    const c = outro ? 0 : limita((passeio.metro - 386) / 20)
    constM.opacity = 0.5 * (1 - suave(passeio.sobeCeu))
    raizEl.classList.toggle("nv-lendo", passeio.sobeCeu > 0.42)
    livros.inert = passeio.sobeCeu <= 0.42
    constel.visible = c > 0
    constG.setDrawRange(0, Math.floor((c * constG.attributes.position.count) / 2) * 2)
    noG.setDrawRange(0, Math.floor(c * noG.attributes.position.count))
    noM.uniforms.uN.value = c > 0 ? 1 - suave(passeio.sobeCeu) : 0
    poM.uniforms.uT.value = t
  }

  return { transformaCaminho }
}

export type TransformaCaminho = ReturnType<typeof preparaTransformaCaminho>
