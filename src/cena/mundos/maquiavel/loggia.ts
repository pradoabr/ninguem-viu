import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import { faixa, mix, suave } from "../../../util/conta"

export function* montaLoggia(
  cenario: Base &
    Materiais &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Letreiros &
    Gente &
    FerramentasMaquiavel,
) {
  const {
    passeio,
    poe,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    luzM,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    fixa,
    vivos,
    galho,
    funde,
    ouro,
    ouroL,
    lateS,
    criaGente,
    serena,
    parede,
    barro,
    vaoG,
  } = cenario
  const g = lugarNovo(24, 122)
  const Se = punhado(...serena)
  const Pa = punhado(...tinge(...parede[0]))
  const Te = punhado(...barro)
  const Az = punhado(...tinge("#5f8fb8", "#234a78"))
  const Br = punhado(...tinge("#fbf4e4", "#b3a792"))
  const Lz = punhado(luzM, null)
  const Es = punhado(escuro, escuroL)
  const W = 3.9

  const col = funde([
    [
      lateS(
        [
          [0, 0],
          [0.3, 0],
          [0.3, 0.12],
          [0.2, 0.2],
          [0.17, 0.34],
          [0.155, 2.4],
          [0.18, 2.5],
          [0.17, 2.56],
          [0.3, 2.86],
          [0, 2.86],
        ],
        16,
      ),
    ],
    [caixaGeo(0.62, 0.12, 0.62), matriz(0, 2.92, 0)],
    [caixaGeo(0.66, 0.14, 0.66), matriz(0, 0.02, 0)],
  ])
  const arco1 = vaoG(W, 2.25, 1.68, 1.68, 0.5)
  const arcoB = guardaGeo(new THREE.TorusGeometry(1.74, 0.09, 6, 30, Math.PI))
  const nicho = (() => {
    const f = new THREE.Shape()
    f.moveTo(-0.85, 0)
    f.lineTo(-0.85, 2)
    f.absarc(0, 2, 0.85, Math.PI, 0, true)
    f.lineTo(0.85, 0)
    f.closePath()
    return guardaGeo(new THREE.ShapeGeometry(f, 18))
  })()

  const teto1 = (() => {
    const l: [THREE.BufferGeometry, THREE.Matrix4?][] = [[caixaGeo(W + 0.02, 0.12, 4.9), matriz(0, 0, -1.9, 0, 1, 0.3)]]
    for (let k = 0; k < 7; k++) {
      l.push([
        guardaGeo(new THREE.CylinderGeometry(0.075, 0.075, 4.9, 5, 1, true).rotateX(Math.PI / 2)),
        matriz((k - 3) * (W / 7), 0.08, -1.9, 0, 1, 0.3),
      ])
    }
    return funde(l)
  })()

  const autores: { q: THREE.Group; ro: THREE.Group; d: number; de: THREE.Vector3; ate: THREE.Vector3 }[] = []

  for (const s of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const dd = 56.5 + i * W
      const B = fixa(dd, s * 6.7, 0, (-s * Math.PI) / 2)
      const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
      Se.por(col, c(-W / 2, 0, 0), { angulo: 50 })
      if (i === 11) {
        Se.por(col, c(W / 2, 0, 0), { angulo: 50 })
      }
      Pa.por(arco1, c(0, 2.98, 0))
      Se.por(arcoB, c(0, 2.98, 0.24), { angulo: 80 })
      Se.por(caixaGeo(W + 0.02, 0.24, 0.66), c(0, 5.34, 0))
      Pa.por(caixaGeo(W + 0.02, 2.1, 0.5), c(0, 6.5, 0))
      Se.por(caixaGeo(W + 0.02, 0.2, 0.9), c(0, 7.62, 0.05))
      Te.por(teto1, c(0, 7.98, 0.45))
      Pa.por(caixaGeo(W + 0.02, 5.3, 0.24), c(0, 2.6, -3.3))
      Pa.por(caixaGeo(W + 0.02, 0.14, 3.5), c(0, 5.2, -1.6))
      Se.por(caixaGeo(W + 0.02, 0.3, 4.3), c(0, -0.1, -1.5))

      Az.por(guardaGeo(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 26).rotateX(Math.PI / 2)), c(-W / 2, 4.72, 0.28), { angulo: 60 })
      Br.por(guardaGeo(new THREE.TorusGeometry(0.41, 0.05, 7, 28)), c(-W / 2, 4.72, 0.31), { angulo: 80 })
      Br.por(guardaGeo(new THREE.SphereGeometry(0.15, 12, 10).scale(1, 1.25, 0.5)), c(-W / 2, 4.77, 0.34), { angulo: 90 })
      Br.por(guardaGeo(new THREE.ConeGeometry(0.2, 0.3, 12).scale(1, 1, 0.4)), c(-W / 2, 4.5, 0.34), { angulo: 90 })
      Lz.por(caixaGeo(0.8, 1.15, 0.06), c(0, 6.45, 0.25), { d: (i * 5 + (s > 0 ? 2 : 0)) % 3 ? -(dd - 16) : dd + 8 })
      Se.por(caixaGeo(1.12, 0.12, 0.3), c(0, 5.82, 0.3))
      Se.por(caixaGeo(1.12, 0.12, 0.3), c(0, 7.1, 0.3))
      Se.por(caixaGeo(0.07, 1.15, 0.12), c(0, 6.45, 0.27))
      const fala = (i + (s > 0 ? 1 : 0)) % 2 === 0 && i > 0
      Lz.por(nicho, c(0, 0.2, -3.16), { d: fala ? -(dd - 7) : 9999 * (i % 3 === 0 ? 1 : -1) })
      if (fala) {
        const q = new THREE.Group()
        const gt = criaGente()
        const R1 = punhado(
          ...tinge(
            ...(["#efe6d2", "#dfc9a8", "#e9d8c8", "#cfd4d2", "#e6cf9e"] as const).map(
              (x, k) => [x, ["#9a8c74", "#8a6a48", "#94776a", "#69757a", "#8f6c34"][k]] as [string, string],
            )[(i + (s > 0 ? 3 : 0)) % 5],
          ),
        )
        const Lo = punhado(...tinge("#8aa86a", "#3d5a35"))
        gt.por(R1, matriz(0, 0, 0, 0, 1.14), i, 1)
        Lo.por(guardaGeo(new THREE.TorusGeometry(0.2, 0.026, 6, 22).rotateX(Math.PI / 2 - 0.25)), matriz(0, 1.94, 0), {
          angulo: 90,
        })
        for (const x of [R1, gt.pele, gt.fio, Lo]) {
          x.fecha(q)
        }
        const ro = new THREE.Group()
        const fo = poe(guardaGeo(new THREE.BoxGeometry(0.5, 1, 0.02).translate(0, -0.5, 0)), ...tinge("#fbf0d6", "#b59a6e"))
        const r1 = poe(guardaGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.64, 12).rotateZ(Math.PI / 2)), ouro, ouroL, 60)
        const r2 = poe(guardaGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12).rotateZ(Math.PI / 2)), ouro, ouroL, 60)
        ro.add(fo, r1, r2)
        ro.position.set(0, 1.38, 0.62)
        q.add(ro)
        q.rotation.y = giro(dd) - (s * Math.PI) / 2
        g.add(q)
        autores.push({
          q,
          ro,
          d: dd,
          de: new V3().setFromMatrixPosition(c(0, 0.05, -2.3)),
          ate: new V3().setFromMatrixPosition(c(0, 0.05, -0.35)),
        })
      }
      if (i % 4 === 3) {
        yield
      }
    }
  }

  vivos.push(() => {
    if (!g.visible) {
      return
    }
    for (const a of autores) {
      const k = suave(faixa(passeio.metroGuia, a.d - 13, a.d - 6))
      const u = suave(faixa(passeio.metroGuia, a.d - 7.5, a.d - 2))
      a.q.position.lerpVectors(a.de, a.ate, k)
      const h = mix(0.06, 0.82, u)
      a.ro.children[0].scale.y = h
      a.ro.children[2].position.y = -h
    }
  })

  for (let i = 0; i < 6; i++) {
    for (const s of [-1, 1]) {
      const dd = 58.4 + i * W * 2 + (s > 0 ? W : 0)
      const b = fixa(dd, s * 4.5, 0)
      if (dd > 102) {
        continue
      }
      for (let k = 0; k < 3; k++) {
        const a = k * 2.09
        galho(
          Es,
          new V3(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34).applyMatrix4(b),
          new V3(0, 0.5, 0).applyMatrix4(b),
          0.03,
          0.035,
        )
      }
      Es.por(guardaGeo(new THREE.CylinderGeometry(0.035, 0.045, 1.5, 8)), b.clone().multiply(matriz(0, 1.2, 0)), { angulo: 60 })
      Es.por(
        lateS(
          [
            [0, 0],
            [0.1, 0.02],
            [0.24, 0.2],
            [0.26, 0.26],
            [0, 0.2],
          ],
          16,
        ),
        b.clone().multiply(matriz(0, 1.9, 0)),
        { angulo: 70 },
      )
      Lz.por(guardaGeo(new THREE.SphereGeometry(0.13, 12, 10).scale(0.85, 1.9, 0.85)), b.clone().multiply(matriz(0, 2.34, 0)), {
        d: -(dd - 15),
        angulo: 90,
      })
    }
  }

  for (const k of [Se, Pa, Te, Az, Br, Lz, Es]) {
    k.fecha(g)
    yield
  }
  yield
}
