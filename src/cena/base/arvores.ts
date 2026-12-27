import * as THREE from "three"
import type { Punhado } from "../tipos"
import { VOLTA_R, giro, longeP, naVolta } from "../../caminho/trilho"
import type { Crescimento } from "./crescimento"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Base, Entrega } from "../contexto"
import { sorteio } from "../../util/conta"

export function* montaArvores(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas) {
  const { mundo, pinta, M4, V3, matriz, guardaGeo, noChao } = cenario
  const acasoPlantas = sorteio(20261)

  const recorte = (w: number, h: number, x: number, y: number, lado: number) => {
    const g = new THREE.PlaneGeometry(w, h, 2, 8)
    const q = g.attributes.uv as THREE.BufferAttribute
    for (let i = 0; i < q.count; i++) {
      q.setXY(i, (x + q.getX(i) * lado) / 2048, 1 - (y + (1 - q.getY(i)) * lado) / 1536)
    }
    g.userData.folha = true
    return guardaGeo(g)
  }

  const copaG = [0, 1, 2, 3].map((k) => recorte(3.1, 3.1, k * 512, 0, 512))
  const salgueiroG = [0, 1].map((k) => recorte(1, 1, k * 1024, 512, 1024))
  const tingeF = (a: string, b: string) => pinta({ tinta: [a, b], mole: true, folha: true })

  const galho = (P: Punhado, a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number) => {
    const v = b.clone().sub(a)
    const g = guardaGeo(new THREE.CylinderGeometry(r1, r0, v.length(), 7))
    P.por(
      g,
      new M4().compose(
        a.clone().add(b).multiplyScalar(0.5),
        new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), v.normalize()),
        new V3(1, 1, 1),
      ),
      { angulo: 60 },
    )
  }

  const tronco2 = (P: Punhado, base: THREE.Vector3, alto: number, r0: number, torto: number) => {
    const n = 12
    const lados = 9
    const eixo = (k: number) =>
      new V3(
        base.x + Math.sin(k * 2.6) * torto + Math.sin(k * 7 + torto) * 0.07,
        base.y - 0.5 + (alto + 0.5) * k,
        base.z + Math.sin(k * 4 + torto) * 0.1,
      )
    const pts: number[] = []
    const ix: number[] = []
    for (let i = 0; i <= n; i++) {
      const k = i / n
      const c = eixo(k)
      const R1 = r0 * (1 - k * 0.68 + 0.9 * Math.pow(1 - k, 9))
      for (let l = 0; l < lados; l++) {
        const a = (l / lados) * Math.PI * 2
        const q = R1 * (1 + 0.12 * Math.sin(a * 3 + torto * 5))
        pts.push(c.x + Math.cos(a) * q, c.y, c.z + Math.sin(a) * q)
        if (i < n) {
          const u = i * lados + l
          const w = i * lados + ((l + 1) % lados)
          ix.push(u, u + lados, w, w, u + lados, w + lados)
        }
      }
    }
    const g = guardaGeo(new THREE.BufferGeometry())
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    P.por(g, new M4(), { angulo: 80 })
    return eixo(1)
  }

  const arvore = (T: Punhado, C: Punhado, d: number, l: number, alto: number, larg: number) => {
    if (mundo === "creditos") {
      const p = noChao(d, l)
      const m = naVolta(0, VOLTA_R, 0)
      if (Math.abs(Math.hypot(p.x - m.x, p.z - m.z) - VOLTA_R) < 6.5 || (l < 0 && longeP(p.x, p.z) < 9)) {
        return
      }
    }
    const topo = tronco2(T, noChao(d, l), alto, 0.1 + alto * 0.035, (acasoPlantas() - 0.5) * 2.4)
    const ry = giro(d)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + acasoPlantas()
      const e = larg * (0.55 + acasoPlantas() * 0.4)
      const dx = Math.cos(a) * larg * 0.75
      const dy = Math.sin(a) * larg * 0.42 + larg * 0.25
      const c = topo.clone().add(new V3(dx, dy, (i - 2.5) * 0.32))
      if (i % 2) {
        galho(T, topo.clone().add(new V3(0, -alto * 0.2, 0)), c, 0.09, 0.03)
      }
      C.por(
        copaG[(i + Math.round(d)) % 4],
        matriz(c.x, c.y, c.z, ry + (acasoPlantas() - 0.5) * 0.3, [e * (i % 3 ? 1 : -1), e, e]),
        { peso: (_x, y) => 0.12 + 0.06 * (y + 1) },
      )
    }
  }

  yield
  return { acasoPlantas, copaG, salgueiroG, tingeF, galho, tronco2, arvore }
}

export type Arvores = Entrega<typeof montaArvores>
