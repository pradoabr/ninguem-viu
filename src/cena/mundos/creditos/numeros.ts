import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Atelie } from "./atelie"
import type { Padroes } from "./padroes"
import type { Volta } from "./volta"

export function* montaNumeros(cenario: Base & Plantio & Ferramentas & Arvores & Letreiros & Gente & Volta & Padroes & Atelie) {
  const {
    matriz,
    V3,
    caixaGeo,
    guardaGeo,
    galho,
    lateS,
    criaGente,
    fv0,
    Ma,
    Es,
    Ru,
    azul,
    ocre,
    Ve,
    cla,
    g,
    Li,
    Lz,
    cor3,
    quadro2,
    mancha,
  } = cenario

  {
    const b = fv0(31.5, 4.7, 0, -0.55, 1.15)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    for (const s of [-1, 1]) {
      Ma.por(caixaGeo(0.18, 3, 0.24), em(s * 1.75, 1.5, 0))
      Ma.por(caixaGeo(0.3, 0.16, 1.1), em(s * 1.75, 0.08, 0))
    }
    for (const y of [0.5, 2.95]) {
      Ma.por(caixaGeo(3.7, 0.18, 0.26), em(0, y, 0))
    }
    const conta = guardaGeo(new THREE.SphereGeometry(0.21, 30, 20).scale(0.72, 1, 1))
    ;[3, 6, 2, 5].forEach((n, j) => {
      const y = 0.98 + j * 0.51
      Es.por(guardaGeo(new THREE.CylinderGeometry(0.028, 0.028, 3.4, 8).rotateZ(Math.PI / 2)), em(0, y, 0), { angulo: 60 })
      for (let k = 0; k < 8; k++) {
        ;[Ru, azul, ocre, Ve][j].por(conta, em(k < n ? -1.48 + k * 0.31 : 1.48 - (7 - k) * 0.31, y, 0), { angulo: 90 })
      }
    })
  }

  ;[
    [26.6, 4.5, 0, "3", "#2b5474"],
    [27.7, 4.3, 0, "7", "#94333f"],
    [27.1, 4.4, 1, "1", "#7d4f36"],
    [37.5, 4.2, 0, "5", "#4a3a6e"],
    [38.7, 4.5, 0, "9", "#36583f"],
    [38.1, 4.35, 1, "2", "#94333f"],
  ].forEach(([v, l, k, n, c], i) => {
    const b = fv0(v as number, l as number, 0.45 + (k as number) * 0.92, -0.55 + Math.sin(i * 2) * 0.12)
    ;[cla, ocre, azul][i % 3].por(caixaGeo(0.9, 0.9, 0.9), b)
    const q = quadro2(
      (x) => {
        mancha(x, c as string, 256, 256, 60, i + 2)
        x.fillStyle = c as string
        x.font = "italic 400px Georgia, serif"
        x.textAlign = "center"
        x.textBaseline = "middle"
        x.fillText(n as string, 256, 270)
      },
      0.72,
      0.72,
    )
    const o = new THREE.Group()
    q.position.set(0, -0.36, 0.47)
    o.add(q)
    o.applyMatrix4(b)
    g.add(o)
  })

  {
    const alt = [1, 2, 2, 3, 4]
    const barra = caixaGeo(1.15, 0.66, 1.15)
    const pts: THREE.Vector3[] = []
    const gt = criaGente()
    const Cs = [azul, Ru, ocre, Li, Ve]
    const ponto = guardaGeo(new THREE.SphereGeometry(0.17, 16, 12))
    alt.forEach((n, j) => {
      const v = 29.5 + j * 2.5
      for (let k = 0; k < n; k++) {
        cor3[(j + k) % 3].por(barra, fv0(v, -4.6, 0.33 + k * 0.69, 0.12))
      }
      pts.push(new V3().setFromMatrixPosition(fv0(v, -4.6, n * 0.69 + 0.75)))
    })
    ;[2.65, 3.05, 2.8, 3.3, 3.6].forEach((y, j) => {
      const v = 43 + j * 2.5
      const l = -4.7 - (j % 2) * 0.9
      gt.por(Cs[j], fv0(v, l, 0, 0.55 - (j % 3) * 0.2, 1.05), j)
      pts.push(new V3().setFromMatrixPosition(fv0(v, l, y)))
    })
    pts.forEach((p, j) => {
      if (j) {
        galho(Ru, pts[j - 1], p, 0.045, 0.045)
      }
      ;(j < 5 ? Ru : Lz).por(ponto, matriz(p.x, p.y, p.z, 0, j < 5 ? 1 : 1.2), { angulo: 90 })
    })
    gt.pele.fecha(g)
    gt.fio.fecha(g)
  }

  {
    const b = fv0(49, 4.6, 0, -2.5, 1.2)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    for (let k = 0; k < 3; k++) {
      const a = k * 2.094
      galho(Ma, new V3(0, 1.35, 0).applyMatrix4(b), new V3(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6).applyMatrix4(b), 0.05, 0.04)
    }
    const c = (...a: Parameters<typeof matriz>) => em(0, 1.55, 0, 0, 1, Math.PI / 2 - 0.2).multiply(matriz(...a))
    cla.por(
      lateS(
        [
          [0.14, -0.7],
          [0.17, -0.2],
          [0.3, 0.3],
          [0.62, 0.85],
          [0.66, 0.9],
          [0.58, 0.86],
          [0.26, 0.28],
          [0, -0.1],
        ],
        34,
      ),
      c(0, 0, 0),
      { angulo: 60 },
    )
    Ru.por(guardaGeo(new THREE.TorusGeometry(0.64, 0.05, 8, 40).rotateX(Math.PI / 2)), c(0, 0.88, 0), { angulo: 80 })
    Ru.por(guardaGeo(new THREE.CylinderGeometry(0.19, 0.16, 0.36, 20)), c(0, -0.72, 0), { angulo: 60 })
  }

  yield
}
