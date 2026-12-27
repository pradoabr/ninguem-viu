import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Totens } from "./totens"

export function* montaGentilezasKant(
  cenario: Base & Materiais & Totens & Plantio & Ferramentas & Esculturas & Bichos & Letreiros & Gentilezas,
) {
  const {
    passeio,
    poe,
    emPe0,
    V3,
    noChao,
    fixa,
    escuro,
    escuroL,
    guardaGeo,
    caixaGeo,
    vivos,
    papelC,
    papelCL,
    rubro,
    passarinho,
    lateG,
    fumaca,
    gatinho,
    guarda1,
    grupoSolto,
    junto,
    esf,
    perto2,
    repara,
    vagalumes,
    cadente,
  } = cenario

  for (const [dd, l, i] of [
    [16.6, -3.7, 0],
    [18.4, -4.9, 1],
    [17.3, 3.9, 2],
  ]) {
    const p = noChao(dd, l * (emPe0 ? 0.42 : 1), 0.02)
    passarinho(
      p,
      giro(dd) + i * 2.2 + 0.6,
      noChao(30, l * 5, 11),
      () => passeio.metro < 13 && Math.hypot(passeio.andante.position.x - p.x, passeio.andante.position.z - p.z) > 2.6,
      (
        [
          ["#7f97b5", "#34496a", "#e9d9bd"],
          ["#c98a5e", "#6b3a2b"],
          ["#7f97b5", "#34496a", "#e9d9bd"],
        ] as [string, string, string?][]
      )[i],
      true,
      emPe0 ? 1.1 : 1.35,
    )
  }

  yield
  fumaca(new V3(1.4, 7.3, -1).applyMatrix4(fixa(371, 14.5, -0.3, -0.45)), 371, 1.5, 4)
  gatinho(noChao(72.6, -4.7, 0.02), giro(72.6) - 0.6, 72.6, "#5b5866", "#25232e", 0.85)
  guarda1(noChao(72.6, -4.7))

  {
    const p = guarda1(noChao(86.4, 4.35), 0.7)
    const o = grupoSolto()
    o.position.copy(p)
    o.rotation.y = giro(86.4) - 0.42
    o.visible = true
    const poste1 = poe(
      lateG(
        [
          [0.24, 0],
          [0.24, 0.16],
          [0.11, 0.3],
          [0.075, 0.6],
          [0.06, 2.7],
          [0.13, 2.8],
          [0.05, 2.9],
        ],
        14,
      ),
      escuro,
      escuroL,
      60,
    )
    o.add(poste1)
    const cx1 = new THREE.Group()
    cx1.position.y = 3.42
    o.add(cx1)
    const aro = poe(guardaGeo(new THREE.CylinderGeometry(0.66, 0.66, 0.24, 36).rotateX(Math.PI / 2)), escuro, escuroL, 60)
    const face = poe(guardaGeo(new THREE.CylinderGeometry(0.56, 0.56, 0.04, 36).rotateX(Math.PI / 2)), papelC, papelCL, 60)
    face.position.z = 0.12
    cx1.add(aro, face)
    const bico = poe(guardaGeo(new THREE.ConeGeometry(0.16, 0.3, 12)), escuro, escuroL, 60)
    bico.position.y = 0.78
    cx1.add(bico)
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2
      const r1 = junto(
        cx1,
        caixaGeo(k % 3 ? 0.022 : 0.04, k % 3 ? 0.07 : 0.12, 0.02),
        escuro,
        Math.sin(a) * 0.46,
        Math.cos(a) * 0.46,
        0.15,
      )
      r1.rotation.z = -a
    }
    const hora = junto(cx1, guardaGeo(new THREE.BoxGeometry(0.06, 0.3, 0.02).translate(0, 0.12, 0)), rubro, 0, 0, 0.165)
    const minuto = junto(cx1, guardaGeo(new THREE.BoxGeometry(0.036, 0.44, 0.02).translate(0, 0.18, 0)), escuro, 0, 0, 0.185)
    junto(cx1, esf(0.045), escuro, 0, 0, 0.19)
    vivos.push(() => {
      o.visible = perto2(86.4, 48)
      if (!o.visible) {
        return
      }
      const h = new Date()
      const mi = h.getMinutes() + h.getSeconds() / 60
      minuto.rotation.z = (-mi / 60) * Math.PI * 2
      hora.rotation.z = (-((h.getHours() % 12) + mi / 60) / 12) * Math.PI * 2
    })
    repara(p.clone().setY(p.y + 3), () => perto2(86.4, 20))
  }

  yield
  vagalumes(376, 402, 16, 3, 8, 356)
  cadente(399, 428)
}
