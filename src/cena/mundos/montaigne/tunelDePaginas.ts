import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Placas } from "../../base/placas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMontaigne } from "./ferramentas"
import { faixa, mix, sorteio, suave } from "../../../util/conta"

export function* montaTunelDePaginas(
  cenario: Base & Placas & Plantio & Crescimento & Ferramentas & Arvores & FerramentasMontaigne,
) {
  const { passeio, placa, matriz, M4, V3, punhado, lugarNovo, tinge, caixaGeo, guardaGeo, fixa, vivos, acasoPlantas, tons6 } =
    cenario
  const g = lugarNovo(150, 286)
  const Cp = tons6.slice(0, 4).map(([a, b]) => punhado(...tinge(a, b)))
  const Pg = punhado(...tinge("#f7ecd2", "#b99b72"))

  const pagina = (n: number) => {
    const c = document.createElement("canvas")
    c.width = 1152
    c.height = 960
    const x = c.getContext("2d")!
    const q = sorteio(91 + n * 37)
    x.scale(1.5, 1.5)
    x.fillStyle = "#f8efd8"
    x.fillRect(0, 0, 768, 640)
    x.strokeStyle = "#5b4634"
    x.lineCap = "round"
    const linha = (x0: number, y: number, w: number, k = 1) => {
      x.lineWidth = 2 * k
      x.beginPath()
      x.moveTo(x0, y)
      for (let u = 0; u < w - 20 * k;) {
        const n = 3 + Math.floor(q() * 6)
        const p = (6.4 + q() * 1.6) * k
        x.moveTo(x0 + u, y)
        for (let c = 0; c < n && u < w; c++, u += p) {
          const h = (q() < 0.22 ? 13 : 6.4) * k
          for (let f = 1; f <= 9; f++) {
            const o = (f / 9) * Math.PI * 2
            x.lineTo(x0 + u + (p * f) / 9 + Math.sin(o) * p * 0.42, y - (h * (1 - Math.cos(o))) / 2)
          }
        }
        u += 8 * k
      }
      x.stroke()
    }
    for (let y = 70; y < 600; y += 34) {
      if (q() < 0.09) {
        continue
      }
      for (let u = 70; u < 520;) {
        const w = 26 + q() * 70
        linha(u, y, Math.min(w, 530 - u))
        u += w + 16
      }
      if (q() < 0.2) {
        x.strokeStyle = "#a8463f"
        linha(80 + q() * 200, y - 2, 130, 0.5)
        x.strokeStyle = "#5b4634"
      }
    }
    x.strokeStyle = "#a8463f"
    for (let y = 120; y < 560; y += 25) {
      if (q() < 0.6) {
        linha(566, y, 90 + q() * 60, 0.7)
      }
    }
    return new THREE.CanvasTexture(c)
  }

  const T3 = [0, 1, 2].map(pagina)
  const folhas3: { o: THREE.Object3D; d: number }[] = []
  const A = 0.72
  const L = 7.2
  const capa = caixaGeo(L, 0.14, 8.8)
  const miolo = caixaGeo(L - 0.35, 0.2, 8.4)
  const lomb = guardaGeo(new THREE.CylinderGeometry(0.34, 0.34, 12.6, 14).rotateX(Math.PI / 2))
  const Y = Math.sin(A + 0.35) * L - 0.25

  ;[200, 212.5, 225, 237.5, 250].forEach((dd, i) => {
    const B = fixa(dd, 0, 0)
    B.elements[13] = 0
    Cp[i % 4].por(lomb, B.clone().multiply(matriz(0, Y + 0.12, 0)), { angulo: 80 })
    for (const s of [-1, 1]) {
      const M = B.clone().multiply(matriz(0, Y, 0, 0, 1, 0, -s * (A + 0.35)))
      Cp[i % 4].por(capa, M.clone().multiply(matriz((s * L) / 2, 0.12, 0)))
      Pg.por(miolo, M.clone().multiply(matriz((s * L) / 2, -0.05, 0)))
      const f = placa(T3[(i + (s > 0 ? 1 : 0)) % 3], L - 0.7)
      f.applyMatrix4(
        M.clone()
          .multiply(matriz((s * L) / 2, -0.17, 0))
          .multiply(new M4().makeBasis(new V3(0, 0, s), new V3(-s, 0, 0), new V3(0, -1, 0)))
          .multiply(matriz(0, -(L - 0.7) / 2, 0)),
      )
      g.add(f)
    }

    const o = new THREE.Group()
    const q = placa(T3[(i + 2) % 3], 2.9)
    q.rotation.set(0, Math.PI / 2, 0)
    q.position.y = -2.9
    const v0 = new THREE.Group()
    v0.add(q)
    o.add(v0)
    o.applyMatrix4(B.clone().multiply(matriz(0, Y - 0.1, 6.3)))
    g.add(o)
    folhas3.push({ o: v0, d: dd - 6.3 })
  })

  vivos.push((t) => {
    if (g.visible) {
      for (const q of folhas3) {
        const k = suave(faixa(passeio.metroGuia, q.d - 13, q.d - 5))
        q.o.rotation.z = mix(-1.02, 1.02, k) + 0.02 * Math.sin(t * 0.9 + q.d)
      }
    }
  })

  for (const k of [Pg, ...Cp]) {
    k.fecha(g)
    yield
  }

  const sol = Array.from({ length: 14 }, (_, i) => {
    const o = placa(T3[i % 3], 0.62)
    g.add(o)
    return {
      o,
      d: 194 + acasoPlantas() * 66,
      l: (i % 2 ? 1 : -1) * (5 + acasoPlantas() * 8),
      y: acasoPlantas() * 9,
      f: acasoPlantas() * 6,
    }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of sol) {
      lugar(q.d, q.l + Math.sin(t * 0.4 + q.f), ((q.y + 40 - t * 0.35) % 9) + 0.2, q.o.position)
      q.o.rotation.set(0.9 * Math.sin(t * 0.7 + q.f), t * 0.3 + q.f, 0.6 * Math.cos(t * 0.5 + q.f))
    }
  })

  yield
}
