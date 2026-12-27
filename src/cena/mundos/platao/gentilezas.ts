import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Ovelhas } from "../../base/ovelhas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "../kant/totens"
import { limita } from "../../../util/conta"

export function* montaGentilezasPlatao(
  cenario: Base & Terreno & Totens & Plantio & Ferramentas & Esculturas & Bichos & Ovelhas & Gentilezas,
) {
  const {
    passeio,
    site,
    calmo,
    emPe0,
    V3,
    livre,
    AGUA,
    noChao,
    escuro,
    vivos,
    guardaGeo,
    loft,
    bola,
    ouro,
    asaG,
    roda2,
    paraEla,
    goteja,
    cor1,
    grupoSolto,
    junto,
    esf,
    ladoDe,
    perto2,
    repara,
  } = cenario
  const { som } = site
  for (const [dd, l, i] of [
    [66, -2.6, 0],
    [74, 2.7, 1],
    [84, -2.3, 2],
  ]) {
    goteja(noChao(dd, l, 0.05), 5.6, dd, 7.5 + i * 1.7, "#f0d3a4")
  }
  yield

  {
    const m = cor1("#7fa6bd", "#2f5570")
    const claro1 = cor1("#e9f1ee", "#a3bcc4")
    const corpo = loft(
      [
        [-0.95, 0, 0.03, 0.05],
        [-0.72, 0.01, 0.07, 0.06],
        [-0.3, 0.03, 0.17, 0.15],
        [0.15, 0.03, 0.21, 0.19],
        [0.5, 0.02, 0.17, 0.16],
        [0.72, -0.02, 0.1, 0.1],
        [0.8, -0.05, 0.05, 0.05],
        [0.98, -0.07, 0.03, 0.035],
        [1, -0.07, 0.01],
      ],
      12,
    )
    const barriga = loft(
      [
        [-0.5, -0.05, 0.08, 0.1],
        [0, -0.07, 0.15, 0.15],
        [0.5, -0.06, 0.12, 0.12],
        [0.95, -0.09, 0.02, 0.025],
      ],
      10,
    )
    const asa1 = asaG([
      [-0.02, 0.1],
      [-0.2, 0.34],
      [-0.26, 0.3],
      [-0.2, 0.04],
    ])
    const dorso = asaG([
      [0.02, 0.06],
      [-0.2, 0.3],
      [-0.24, 0.02],
    ])
    ;[0, 1].forEach((k) => {
      const o = grupoSolto()
      const r1 = roda2("#f1fbfa")
      const r2 = roda2("#f1fbfa")
      const A1 = new V3()
      const B1 = new V3()
      junto(o, corpo, m)
      junto(o, barriga, claro1)
      junto(o, dorso, m, 0.02, 0.18).rotation.x = -Math.PI / 2
      for (const s of [-1, 1]) {
        const f = junto(o, asa1, m, 0.32, -0.06, s * 0.12)
        f.scale.z = s
        f.rotation.x = s * 0.5
        const c = junto(o, asa1, m, -0.86, 0)
        c.scale.set(0.9, 1, s * 0.9)
        junto(o, esf(0.02), escuro, 0.66, 0.02, s * 0.1)
      }
      o.scale.setScalar(2.5 - k * 0.6)
      r1.o.scale.setScalar(2)
      r2.o.scale.setScalar(2.6)
      let volta1 = -1
      let soou = 0
      vivos.push((t, dt) => {
        const ve = passeio.metro > 268 && passeio.metro < 304 && dt > 0 && !calmo.matches
        if (!ve) {
          o.visible = r1.o.visible = r2.o.visible = false
          soou = 0
          return
        }
        const c = t / 5.4 + 0.94 - k * 0.075
        const n = Math.floor(c)
        const u = (c % 1) * 5.4
        const w = u / 1.5
        const s = n % 2 && !emPe0 ? 1 : -1
        if (volta1 !== n) {
          volta1 = n
          let dd = passeio.metroGuia + (emPe0 ? 4 : 1) + k * 2
          const l1 = s * ((emPe0 ? 4.6 : 7.4) + k * (emPe0 ? 1.1 : 2))
          for (let j = 0; j < 7 && [0, 1.4, 2.8, 4.2, 5.6].some((x) => !livre(dd + x, l1 + s * x * 0.21, 0.9)); j++) {
            dd += j % 2 ? 1.4 * (j + 1) : -1.4 * (j + 1)
          }
          lugar(dd, l1, AGUA, A1)
          lugar(dd + 5.6, l1 + s * 1.2, AGUA, B1)
          if (soou++ < 3 && !k) {
            som.current?.mergulha(ladoDe(A1))
          }
        }
        o.visible = w < 1
        o.position.lerpVectors(A1, B1, w)
        o.position.y = AGUA - 0.7 + 11 * w * (1 - w)
        o.rotation.y = Math.atan2(-(B1.z - A1.z), B1.x - A1.x)
        o.rotation.z = 1.05 * (1 - 2 * w)
        r1.o.position.copy(A1).setY(AGUA + 0.04)
        r2.o.position.copy(B1).setY(AGUA + 0.045)
        r1.k((u - 0.05) / 2.6)
        r2.k((u - 1.4) / 3.2)
      })
    })
  }

  {
    const o = grupoSolto()
    const cab = new THREE.Group()
    const m = cor1("#b48a5e", "#5c3a2a")
    const cl = cor1("#f3e2c0", "#b08c62")
    const p = noChao(355, -4.1, 0.7)
    const palp: THREE.Mesh[] = []
    o.position.copy(p)
    o.rotation.y = giro(355) - Math.PI / 2 + 0.55
    o.scale.setScalar(1.35)
    junto(
      o,
      bola(26, 20, (w) => w.multiply(new V3(0.17, 0.25, 0.18))),
      m,
      0,
      0.25,
      0,
    )
    junto(
      o,
      bola(20, 14, (w) => w.multiply(new V3(0.12, 0.19, 0.14))),
      cl,
      0.065,
      0.23,
      0,
    )
    for (const s of [-1, 1]) {
      junto(
        o,
        bola(16, 12, (w) => w.multiply(new V3(0.13, 0.2, 0.05))),
        m,
        -0.02,
        0.25,
        s * 0.17,
      )
      junto(o, esf(0.03, 1.5, 0.6, 1), ouro, 0.12, 0.02, s * 0.06)
    }
    cab.position.set(0.02, 0.5, 0)
    o.add(cab)
    junto(
      cab,
      bola(26, 18, (w) => w.multiply(new V3(0.15, 0.135, 0.175))),
      m,
    )
    for (const s of [-1, 1]) {
      junto(cab, esf(0.075, 0.45, 1, 1), cl, 0.115, 0.01, s * 0.075)
      junto(cab, esf(0.046, 0.5, 1, 1), ouro, 0.137, 0.015, s * 0.075)
      junto(cab, esf(0.024, 0.5, 1, 1), escuro, 0.158, 0.015, s * 0.075)
      palp.push(junto(cab, esf(0.05, 0.55, 1, 1), m, 0.139, 0.015, s * 0.075))
    }
    junto(cab, guardaGeo(new THREE.ConeGeometry(0.02, 0.06, 8).rotateZ(-2)), ouro, 0.155, -0.045, 0)
    let vira1 = 0
    vivos.push((t, dt) => {
      o.visible = perto2(355, 42)
      if (!o.visible) {
        return
      }
      vira1 += (limita(paraEla(o), -2.3, 2.3) - vira1) * (dt ? 1 - Math.exp(-dt * 2.2) : 1)
      cab.rotation.y = vira1
      const u = t % 5.7
      const f = u < 0.34 ? Math.sin((u / 0.34) * Math.PI) : 0
      for (const q of palp) {
        q.visible = f > 0.03 && !calmo.matches
        q.scale.y = Math.max(0.05, f)
      }
    })
    repara(p, () => perto2(355, 20))
  }
}
