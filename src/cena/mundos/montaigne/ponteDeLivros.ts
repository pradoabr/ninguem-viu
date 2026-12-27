import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Tempo } from "../../base/tempo"
import type { Base } from "../../contexto"
import type { FerramentasMontaigne } from "./ferramentas"
import { faixa, mix, suave } from "../../../util/conta"

export function* montaPonteDeLivros(
  cenario: Base & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Tempo & FerramentasMontaigne,
) {
  const {
    passeio,
    poe,
    uniformes,
    extruda,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    vivos,
    acasoPlantas,
    galho,
    ouro,
    ouroL,
    formaVento,
    tons6,
  } = cenario
  const g = lugarNovo(236, 352)
  const Cp = tons6.map(([a, b]) => punhado(...tinge(a, b)))
  const Pg = punhado(...tinge("#f7ecd2", "#b99b72"))
  const Es = punhado(escuro, escuroL)

  const livroD = (B: THREE.Matrix4, i: number, w: number, h: number, p: number) => {
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    Pg.por(caixaGeo(w - 0.2, h - 0.1, p - 0.14), c(0.04, -h / 2, 0))
    Cp[i % 6].por(caixaGeo(w, 0.08, p), c(0, -0.04, 0))
    Cp[i % 6].por(caixaGeo(w, 0.08, p), c(0, -h, 0))
    Cp[i % 6].por(caixaGeo(0.1, h, p), c(-w / 2, -h / 2, 0))
    for (const x of [-0.32, 0.32]) {
      Pg.por(caixaGeo(0.03, h + 0.02, 0.06), c(-w / 2 - 0.045, -h / 2, x * p))
    }
  }

  for (let dd = 279.8, i = 0; dd < 327.4; dd += 2.16, i++) {
    const p = lugar(dd, 0, 0)
    livroD(
      matriz(p.x, 0.02 - (i % 2) * 0.03, p.z, giro(dd) + (acasoPlantas() - 0.5) * 0.13 + (i % 3 === 1 ? Math.PI : 0)),
      i,
      3.5 + acasoPlantas() * 0.5,
      0.46,
      2.12,
    )
    if (i % 5 === 2) {
      for (let k = 1; k < 26; k++) {
        livroD(
          matriz(
            p.x + (acasoPlantas() - 0.5) * 0.3,
            -0.5 - k * 0.62,
            p.z + (acasoPlantas() - 0.5) * 0.3,
            giro(dd) + (acasoPlantas() - 0.5) * 0.9,
          ),
          i + k,
          2.3 + acasoPlantas() * 0.7,
          0.58,
          1.9,
        )
      }
    }
    if (i % 6 === 5) {
      yield
    }
  }

  for (const k of [Pg, ...Cp]) {
    k.fecha(g)
    yield
  }

  const seta = (() => {
    const s = new THREE.Shape()
    s.moveTo(-1.1, -0.05)
    s.lineTo(0.85, -0.05)
    s.lineTo(0.85, -0.24)
    s.lineTo(1.35, 0)
    s.lineTo(0.85, 0.24)
    s.lineTo(0.85, 0.05)
    s.lineTo(-1.1, 0.05)
    s.lineTo(-1.35, 0.26)
    s.lineTo(-1.5, 0.26)
    s.lineTo(-1.3, 0)
    s.lineTo(-1.5, -0.26)
    s.lineTo(-1.35, -0.26)
    s.closePath()
    return guardaGeo(extruda(s, 0.06))
  })()

  const vanes = [
    [283, -5.4, 4.2, 0],
    [287, 6.4, 5.6, 1],
    [292, -8.5, 7, 2],
    [296.5, 5, 3.6, 0],
    [301, -5.2, 4.8, 1],
    [305, 9.5, 8, 2],
    [309.5, -7.4, 5.8, 0],
    [314, 5.6, 4.6, 1],
    [318.5, -5, 4, 2],
    [323, 7.6, 6.4, 0],
    [299, 16, 10, 1],
    [311, -16, 10.5, 2],
  ].map(([dd, l, y, k], i) => {
    const p = lugar(dd, l, 0)
    const o = new THREE.Group()
    const [a, b] = tinge(...tons6[(i * 2 + 1) % 6])
    galho(Es, new V3(p.x, -30, p.z), new V3(p.x, y, p.z), 0.13, 0.05)
    const s = poe(seta, ouro, ouroL)
    o.add(s)
    const q = poe(formaVento(k), a, b)
    q.position.y = 0.12
    o.add(q)
    const e = 1 + (i % 3) * 0.25
    o.scale.setScalar(e)
    o.position.set(p.x, y + 0.1, p.z)
    g.add(o)
    return { o, d: dd, f: i * 1.9 }
  })

  for (const [dd, l, y] of [
    [283, -5.4, 3.6],
    [296.5, 5, 3],
    [309.5, -7.4, 5.2],
    [318.5, -5, 3.4],
  ]) {
    const p = lugar(dd, l, y)
    for (const r of [0, Math.PI / 2]) {
      Es.por(caixaGeo(1.3, 0.05, 0.05), matriz(p.x, p.y, p.z, r))
    }
  }
  Es.fecha(g)

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of vanes) {
      const u = (passeio.metroGuia - q.d) / 9 + q.f
      const n = Math.floor(u)
      const r = (k: number) => Math.sin(k * 12.9 + q.f * 7) * 2.4
      q.o.rotation.y =
        mix(r(n), r(n + 1), suave(faixa(u - n, 0.35, 0.8))) + 0.09 * Math.sin(t * 0.8 + q.f) + uniformes.uVento.value * 0.25
    }
  })

  yield
}
