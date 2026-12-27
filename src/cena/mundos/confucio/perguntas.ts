import * as THREE from "three"
import * as confucio from "../../../pensadores/confucio"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { limita } from "../../../util/conta"

export function* montaPerguntas(
  cenario: Base & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Agua & Moldes,
) {
  const {
    passeio,
    site,
    poe,
    extruda,
    AGUA,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    guardaGeo,
    caixaGeo,
    escuro,
    escuroL,
    vivos,
    fixa,
    acasoPlantas,
    ouro,
    ouroL,
    funde,
    espelho,
    punhadoPedra,
    rocha,
  } = cenario
  const { som } = site
  const g = lugarNovo(150, 284)
  const Fo = punhado(...tinge("#7fb58f", "#2b6355"))
  const Fo2 = punhado(...tinge("#a3c79a", "#3f7560"))
  const P = punhadoPedra()
  const Ca = punhado(...tinge("#6f9a6d", "#2f5745"))
  const La = punhado(...tinge("#6b4a42", "#2a1a20"))
  const Cd = punhado(ouro, ouroL)
  espelho(g, 226, -16, 27, 62)
  espelho(g, 226, 16, 27, 62)

  const pad = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.absarc(0, 0, 0.8, 0.2, Math.PI * 2 - 0.2, false)
    s.closePath()
    return guardaGeo(new THREE.ShapeGeometry(s, 18).rotateX(-Math.PI / 2))
  })()

  for (let i = 0; i < 58; i++) {
    const s = i % 2 ? 1 : -1
    const dd = 202 + acasoPlantas() * 48
    const l = s * (4.8 + acasoPlantas() * 14)
    if (confucio.PEDRA_D.some((x, k) => Math.hypot(dd - x, l - (k % 2 ? 6.7 : -6.7)) < 3.9)) {
      continue
    }
    const p = lugar(dd, l, AGUA + 0.03)
    ;(i % 3 ? Fo : Fo2).por(pad, matriz(p.x, p.y, p.z, acasoPlantas() * 6, 0.6 + acasoPlantas() * 1.1))
  }

  const qing = (() => {
    const f = new THREE.Shape()
    f.moveTo(-0.95, -0.52)
    f.lineTo(-0.06, 0.12)
    f.quadraticCurveTo(0, 0.16, 0.06, 0.12)
    f.lineTo(0.72, -0.4)
    f.lineTo(0.5, -0.74)
    f.quadraticCurveTo(0, -0.3, -0.72, -0.86)
    f.closePath()
    const h = new THREE.Path()
    h.absarc(0, -0.08, 0.055, 0, Math.PI * 2, true)
    f.holes.push(h)
    return guardaGeo(extruda(f, 0.13))
  })()
  const jades = [tinge("#8fcbb2", "#2f6d5e"), tinge("#b9dcc0", "#4b8570"), tinge("#6fb3a6", "#235a55")]

  const pedras: { o: THREE.Group; d: number; k: number; v: number; foi: boolean; n: number }[] = []

  confucio.PEDRA_D.forEach((dd, i) => {
    const l = i % 2 ? 6.7 : -6.7
    const s = Math.sign(l)
    const p = lugar(dd, l, AGUA)
    const B = matriz(p.x, p.y, p.z, giro(dd) - s * 0.5)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))

    for (const x of [-3.1, 3.1]) {
      La.por(caixaGeo(0.26, 5.7, 0.26), c(x, 2.3, 0))
      La.por(caixaGeo(0.42, 0.3, 1.5), c(x, 0.32, 0))
      Cd.por(guardaGeo(new THREE.SphereGeometry(0.2, 14, 10)), c(x, 5.3, 0), { angulo: 90 })
      Cd.por(caixaGeo(0.34, 0.12, 0.34), c(x, 5.1, 0))
      P.por(rocha[(i + (x > 0 ? 1 : 0)) % 3], c(x, 0, 0, x + i, [0.8, 0.34, 0.8]), { angulo: 50 })
    }
    La.por(caixaGeo(6.7, 0.32, 0.22), c(0, 4.56, 0))
    for (const x of [-1, 1]) {
      Cd.por(
        guardaGeo(new THREE.TorusGeometry(0.2, 0.07, 8, 22, Math.PI * 1.5).rotateY(x > 0 ? 0 : Math.PI)),
        c(x * 3.5, 4.76, 0, 0, 1),
        { angulo: 90 },
      )
    }
    for (const x of [-1.95, 0, 1.9]) {
      Cd.por(caixaGeo(0.22, 0.38, 0.27), c(x, 4.56, 0))
    }
    La.por(caixaGeo(6.1, 0.2, 0.16), c(0, 0.75, 0))
    ;[-1.95, 0, 1.9].forEach((x, k) => {
      const e = [1.12, 0.92, 0.74][k]
      const o = new THREE.Group()
      const q = poe(qing, ...jades[(k + i) % 3], 40)
      q.scale.setScalar(e)
      q.position.y = -0.95
      o.add(q)
      for (const w of [-0.05, 0.05]) {
        const f = poe(guardaGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.98, 5)), escuro, escuroL, 90)
        f.position.set(w, -0.5, 0)
        f.rotation.z = -w * 0.7
        o.add(f)
      }
      o.position.setFromMatrixPosition(c(x, 4.44, 0))
      o.rotation.y = giro(dd) - s * 0.5
      o.rotation.order = "YXZ"
      g.add(o)
      pedras.push({ o, d: dd - 9 + k * 2.6, k: 0, v: 0, foi: false, n: i * 2 + k })
    })
  })

  vivos.push((t, dt) => {
    if (!g.visible) {
      return
    }
    for (const q of pedras) {
      const passou = passeio.metroGuia > q.d
      if (passou && !q.foi && dt && Math.abs(passeio.metroGuia - q.d) < 6) {
        q.v = 1.3
        som.current?.jade(
          q.n,
          limita((passeio.naTela(passeio.vetor.copy(q.o.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.6,
        )
      }
      if (passou) {
        q.foi = true
      } else if (passeio.metroGuia < q.d - 3) {
        q.foi = false
      }
      q.v += (-q.k * 12 - q.v * 0.7) * dt
      q.k += q.v * dt
      q.o.rotation.x = q.k * 0.34 + 0.018 * Math.sin(t * 0.7 + q.n)
    }
  })

  const carpaG = funde([
    [guardaGeo(new THREE.SphereGeometry(1, 16, 10).scale(0.13, 0.1, 0.42))],
    [guardaGeo(new THREE.ConeGeometry(0.16, 0.34, 10).rotateX(Math.PI / 2).scale(0.9, 0.18, 1)), matriz(0, 0, 0.5)],
    [guardaGeo(new THREE.ConeGeometry(0.09, 0.2, 8).rotateZ(1.9).scale(1, 0.2, 1)), matriz(-0.16, 0, -0.1)],
    [guardaGeo(new THREE.ConeGeometry(0.09, 0.2, 8).rotateZ(-1.9).scale(1, 0.2, 1)), matriz(0.16, 0, -0.1)],
  ])
  const coresK = [tinge("#f08a4a", "#a33c1c"), tinge("#fbf1e2", "#b99c86"), tinge("#e9b44c", "#94601a")]

  const carpas = Array.from({ length: 14 }, (_, i) => {
    const m = poe(carpaG, ...coresK[i % 3], 60)
    const s = i % 2 ? 1 : -1
    m.scale.setScalar(0.85 + (i % 4) * 0.13)
    g.add(m)
    return {
      m,
      d: 204 + ((i * 7.3) % 44),
      l: s * (6.4 + ((i * 2.7) % 5)),
      r: 1.1 + (i % 3) * 0.7,
      w: (0.22 + (i % 5) * 0.035) * (i % 3 ? 1 : -1),
      f: i * 1.9,
    }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const c of carpas) {
      const a = t * c.w + c.f
      const r0 = c.r * (1 + 0.25 * Math.sin(a * 0.7 + c.f))
      lugar(c.d + Math.cos(a) * r0, c.l + Math.sin(a) * r0, AGUA + 0.015, c.m.position)
      const x0 = c.m.position.x
      const z0 = c.m.position.z
      const a1 = a + 0.06 * Math.sign(c.w)
      const r1 = c.r * (1 + 0.25 * Math.sin(a1 * 0.7 + c.f))
      lugar(c.d + Math.cos(a1) * r1, c.l + Math.sin(a1) * r1, 0, passeio.vetor)
      c.m.rotation.y = Math.atan2(x0 - passeio.vetor.x, z0 - passeio.vetor.z) + 0.16 * Math.sin(t * 3.1 + c.f * 5)
    }
  })

  for (let i = 0; i < 34; i++) {
    for (const s of [-1, 1]) {
      P.por(
        rocha[(i + (s > 0 ? 1 : 0)) % 3],
        fixa(
          200 + i * 1.6 + acasoPlantas() * 0.5,
          s * (3.15 + acasoPlantas() * 0.3),
          -0.06,
          acasoPlantas() * 6,
          0.26 + acasoPlantas() * 0.2,
        ),
        { angulo: 50 },
      )
    }
  }
  const junco = guardaGeo(new THREE.CylinderGeometry(0.012, 0.03, 1, 5).translate(0, 0.5, 0))
  const espiga = guardaGeo(new THREE.CapsuleGeometry(0.055, 0.26, 4, 9))
  const Es = punhado(...tinge("#8a5b43", "#3d2425"))

  for (const [dd, l, n] of [
    [199, -6, 9],
    [200, 8, 11],
    [251, 6.5, 9],
    [252, -8.5, 11],
    [278.5, -6, 12],
    [279, 7, 12],
  ]) {
    for (let k = 0; k < n; k++) {
      const b = fixa(dd + (acasoPlantas() - 0.5) * 2.4, l + (acasoPlantas() - 0.5) * 3, -0.1, acasoPlantas() * 6)
      const h = 1.6 + acasoPlantas() * 1.2
      Ca.por(junco, b.clone().multiply(matriz(0, 0, 0, 0, [1, h, 1], 0, (acasoPlantas() - 0.5) * 0.24)), { angulo: 90 })
      if (k % 3 === 0) {
        Es.por(espiga, b.clone().multiply(matriz(0, h, 0)), { angulo: 90 })
      }
    }
  }

  for (const k of [Fo, Fo2, Ca, P, Es, La, Cd]) {
    k.fecha(g)
    yield
  }
  yield
}
