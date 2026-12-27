import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, limita } from "../../../util/conta"

export function* montaGentilezasConfucio(cenario: Base & Terreno & Plantio & Ferramentas & Esculturas & Bichos & Gentilezas) {
  const {
    passeio,
    site,
    relevo,
    calmo,
    V3,
    AGUA,
    escuro,
    guardaGeo,
    noChao,
    vivos,
    loft,
    bola,
    ouro,
    rubro,
    roda2,
    grupoSolto,
    cor1,
    junto,
    esf,
    sombraNoPe,
    perto2,
    ladoDe,
    repara,
    guarda1,
  } = cenario
  const { som } = site

  {
    const gal = grupoSolto()
    const br = cor1("#f6ead2", "#b08a66")
    const am = cor1("#f6cf62", "#b9822c")
    const r0 = [
      [75.7, -6.2],
      [75.5, -4.4],
      [75, -1.6],
      [73.6, 1.2],
      [74.4, 4],
    ]
    junto(
      gal,
      loft(
        [
          [-0.42, 0.5, 0.02, 0.05],
          [-0.34, 0.46, 0.09, 0.09],
          [-0.18, 0.34, 0.17, 0.15],
          [0.04, 0.32, 0.18, 0.16],
          [0.17, 0.42, 0.115, 0.1],
          [0.22, 0.56, 0.07, 0.065],
          [0.24, 0.66, 0.062, 0.058],
          [0.25, 0.71, 0.02],
        ],
        14,
      ),
      br,
    )
    for (const s of [-1, 1]) {
      junto(
        gal,
        bola(14, 10, (w) => w.multiply(new V3(0.17, 0.1, 0.035))),
        cor1("#e3cfa8", "#93694a"),
        -0.06,
        0.35,
        s * 0.155,
      )
      junto(gal, esf(0.013), escuro, 0.285, 0.665, s * 0.042)
    }
    junto(gal, guardaGeo(new THREE.ConeGeometry(0.022, 0.07, 8).rotateZ(-Math.PI / 2)), ouro, 0.325, 0.65, 0)
    for (const [x, y, r1] of [
      [0.27, 0.735, 0.026],
      [0.235, 0.75, 0.03],
      [0.2, 0.735, 0.024],
      [0.31, 0.6, 0.02],
    ]) {
      junto(gal, esf(r1), rubro, x, y, 0)
    }
    const pes = [-1, 1].map((s) => {
      const q = junto(
        gal,
        guardaGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 5).translate(0, -0.1, 0)),
        ouro,
        0,
        0.2,
        s * 0.06,
      )
      junto(q, esf(0.03, 1.4, 0.3, 1), ouro, 0.015, -0.195, 0)
      return q
    })
    sombraNoPe(gal, 0.34)
    gal.scale.setScalar(1.35)
    gal.userData.quem = "galinha"
    const pint = Array.from({ length: 4 }, () => {
      const o = grupoSolto()
      junto(
        o,
        bola(16, 12, (w) => w.multiply(new V3(0.1, 0.085, 0.085))),
        am,
        0,
        0.1,
        0,
      )
      junto(o, esf(0.062), am, 0.075, 0.19, 0)
      junto(o, guardaGeo(new THREE.ConeGeometry(0.014, 0.04, 6).rotateZ(-Math.PI / 2)), ouro, 0.145, 0.185, 0)
      for (const s of [-1, 1]) {
        junto(o, esf(0.009), escuro, 0.118, 0.205, s * 0.034)
      }
      sombraNoPe(o, 0.14)
      o.scale.setScalar(1.35)
      return o
    })
    const curva1 = new THREE.CatmullRomCurve3(
      r0.map(([a, b]) => noChao(a, b)),
      false,
      "centripetal",
    )
    const comp = curva1.getLength()
    const PARTE1 = 2.7
    const tg = new V3()
    const noFio = (o: THREE.Object3D, s: number) => {
      const u = limita(s / comp)
      curva1.getPointAt(u, o.position)
      curva1.getTangentAt(u, tg)
      o.position.y = relevo(o.position.x, o.position.z) + 0.01
      o.rotation.y = Math.atan2(-tg.z, tg.x)
    }
    let s1 = PARTE1
    let soou = false
    vivos.push((t, dt) => {
      const ve = perto2(75, 40)
      gal.visible = ve
      for (const o of pint) {
        o.visible = ve
      }
      if (passeio.metro < 40) {
        s1 = PARTE1
        soou = false
      }
      if (!ve) {
        return
      }
      const vai = passeio.metroGuia > 58 && s1 < comp - 0.1
      const pressa = 1 + 1.8 * (1 - faixa(75 - passeio.metroGuia, 3, 7))
      if (vai && dt) {
        s1 += dt * 1.15 * pressa
        if (!soou) {
          soou = true
          som.current?.cacareja(ladoDe(gal.position))
        }
      }
      if (calmo.matches) {
        s1 = 6.2
      }
      noFio(gal, s1)
      const an = vai ? 1 : 0
      pes.forEach((q, i) => (q.rotation.z = an * 0.6 * Math.sin(s1 * 9 + i * Math.PI)))
      gal.rotation.z = vai ? 0.05 * Math.sin(s1 * 18) : -0.55 * Math.max(0, Math.sin(t * 1.3)) ** 6
      pint.forEach((o, k) => {
        const s = Math.max(0, s1 - 1.08 - k * 0.47 - 0.05 * Math.sin(t * 1.7 + k * 2))
        noFio(o, s)
        o.position.x += 0.16 * Math.sin(k * 2.6 + s * 1.2)
        o.position.y += an * 0.05 * Math.abs(Math.sin(s * 11 + k))
        o.rotation.z = an ? 0 : -0.5 * Math.max(0, Math.sin(t * 2.1 + k * 1.7)) ** 4
      })
    })
    repara(gal.position, () => gal.visible)
    guarda1(noChao(75, -2.5), 0.8)
    guarda1(noChao(74, 3.6), 1)
  }

  yield

  for (const [dd, l, k] of [
    [214.5, 3.9, 0],
    [235.5, -3.9, 1],
  ]) {
    const s = Math.sign(l)
    const o = grupoSolto()
    const m = cor1("#8fbf5e", "#3c6a35")
    const cl = cor1("#eef0c0", "#a9b478")
    const p = lugar(dd, l, AGUA + 0.06)
    const ate = lugar(dd + 1.5, l + s * 2.6, AGUA)
    const fol = new THREE.Mesh(
      (() => {
        const f = new THREE.Shape()
        f.moveTo(0, 0)
        f.absarc(0, 0, 0.8, 0.2, Math.PI * 2 - 0.2, false)
        f.closePath()
        return guardaGeo(new THREE.ShapeGeometry(f, 18).rotateX(-Math.PI / 2))
      })(),
      cor1("#7fb58f", "#2b6355"),
    )
    fol.position.copy(p).setY(AGUA + 0.045)
    passeio.palco.add(fol)
    junto(
      o,
      bola(20, 14, (w) => w.multiply(new V3(0.2, 0.12, 0.16))),
      m,
      0,
      0.13,
      0,
    ).rotation.z = 0.35
    junto(
      o,
      bola(16, 10, (w) => w.multiply(new V3(0.12, 0.08, 0.13))),
      cl,
      0.1,
      0.12,
      0,
    )
    for (const q of [-1, 1]) {
      junto(o, esf(0.05), m, 0.13, 0.255, q * 0.075)
      junto(o, esf(0.026), escuro, 0.165, 0.265, q * 0.085)
      junto(
        o,
        bola(12, 8, (w) => w.multiply(new V3(0.13, 0.055, 0.05))),
        m,
        -0.08,
        0.06,
        q * 0.16,
      )
      junto(
        o,
        bola(10, 8, (w) => w.multiply(new V3(0.03, 0.08, 0.03))),
        m,
        0.13,
        0.06,
        q * 0.1,
      )
    }
    o.scale.setScalar(1.35)
    o.rotation.y = Math.atan2(-(ate.z - p.z), ate.x - p.x)
    const r1 = roda2("#f4fbf6")
    const r2 = roda2("#f4fbf6")
    r1.o.position.copy(ate).setY(AGUA + 0.05)
    r2.o.position.copy(p).setY(AGUA + 0.05)
    r1.o.scale.setScalar(1.5)
    r2.o.scale.setScalar(1.1)
    let u = 0
    vivos.push((t, dt) => {
      fol.visible = perto2(dd, 40)
      if (dd - passeio.metro > 26) {
        u = 0
      }
      if (!fol.visible) {
        o.visible = r1.o.visible = r2.o.visible = false
        return
      }
      if (passeio.metroGuia > dd - 2.6 && dt && !calmo.matches) {
        if (!u) {
          som.current?.sapo(ladoDe(p))
        }
        u += dt
      }
      const w = u / 0.62
      o.visible = w < 1
      o.position.lerpVectors(p, ate, limita(w))
      o.position.y += 3.4 * limita(w) * (1 - limita(w)) - 0.25 * limita(w)
      o.rotation.z = u ? 0.7 * (1 - 2 * w) : 0.02 * Math.sin(t * 5)
      fol.position.y = AGUA + 0.045 - (u ? 0.05 * Math.exp(-u * 2) * Math.sin(u * 9) : 0)
      r1.k((u - 0.6) / 2.4)
      r2.k(u / 2)
    })
    if (!k) {
      repara(p, () => o.visible)
    }
  }

  {
    const o = grupoSolto()
    const br = cor1("#fbf8f0", "#b4bcc0")
    const pesc = new THREE.Group()
    const p = lugar(222, -5.4, AGUA)
    o.position.copy(p)
    o.rotation.y = giro(222) - 0.5
    o.scale.setScalar(1.55)
    junto(
      o,
      loft(
        [
          [-0.5, 1.06, 0.02],
          [-0.36, 1.1, 0.09],
          [-0.12, 1.16, 0.17, 0.14],
          [0.12, 1.2, 0.15, 0.13],
          [0.26, 1.3, 0.07],
          [0.3, 1.36, 0.03],
        ],
        14,
      ),
      br,
    )
    junto(
      o,
      loft(
        [
          [-0.62, 0.92, 0.012],
          [-0.5, 1.02, 0.07, 0.06],
          [-0.34, 1.12, 0.08, 0.08],
          [-0.24, 1.17, 0.02],
        ],
        9,
      ),
      escuro,
    )
    pesc.position.set(0.25, 1.28, 0)
    o.add(pesc)
    junto(
      pesc,
      loft(
        [
          [0, 0, 0.055],
          [0.1, 0.16, 0.042],
          [0.09, 0.34, 0.034],
          [0.12, 0.52, 0.032],
          [0.18, 0.6, 0.03],
        ],
        10,
      ),
      br,
    )
    junto(pesc, esf(0.052, 1.2, 1, 1), br, 0.2, 0.62, 0)
    junto(pesc, esf(0.034, 1.1, 0.6, 1), rubro, 0.2, 0.665, 0)
    junto(pesc, guardaGeo(new THREE.ConeGeometry(0.018, 0.24, 8).rotateZ(-Math.PI / 2)), escuro, 0.37, 0.61, 0)
    for (const s of [-1, 1]) {
      junto(pesc, esf(0.009), escuro, 0.235, 0.632, s * 0.044)
    }
    junto(o, guardaGeo(new THREE.CylinderGeometry(0.014, 0.014, 1.1, 6)), escuro, 0, 0.52, 0.04)
    junto(
      o,
      loft(
        [
          [-0.02, 1.05, 0.016],
          [0.17, 0.78, 0.014],
          [0.0, 0.68, 0.012],
        ],
        6,
      ),
      escuro,
      0,
      0,
      -0.05,
    )
    const r1 = roda2("#f4fbf6")
    r1.o.position.copy(p).setY(AGUA + 0.05)
    r1.o.scale.setScalar(1.3)
    vivos.push((t, dt) => {
      o.visible = perto2(222, 40)
      if (!o.visible) {
        return void (r1.o.visible = false)
      }
      const u = t % 12
      const b = calmo.matches ? 0 : faixa(u, 5, 6.2) * (1 - faixa(u, 8, 9.4))
      pesc.rotation.z = -1.55 * b + 0.04 * Math.sin(t * 0.8)
      pesc.rotation.y = 0.5 * Math.sin(t * 0.33) * (1 - b)
      if (dt) {
        r1.k((u - 6.3) / 3)
      }
    })
    repara(new V3(p.x, p.y + 2.6, p.z), () => o.visible)
  }
}
