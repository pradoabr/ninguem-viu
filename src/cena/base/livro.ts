import * as THREE from "three"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Pecas } from "./pecas"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { faixa, limita, mix, suave } from "../../util/conta"

export function montaLivroAberto(cenario: Base & Terreno & Materiais & Pecas & Plantio & Ferramentas & Esculturas) {
  const { passeio, site, cam, pinta, poe, extruda, V3, guardaGeo, vivos, papelC, papelCL } = cenario
  const { som } = site

  const livroAoVento = (
    g: THREE.Object3D,
    M: THREE.Matrix4,
    capaM: THREE.ShaderMaterial,
    capaL: THREE.ShaderMaterial,
    sopra: (r: number) => void,
  ) => {
    const o = new THREE.Group()
    const Lp = 0.38
    const w2 = 0.26
    const NS = 12
    const NZ = 4
    const tintaM = pinta({ tinta: ["#8d94a3", "#565d70"] })
    let rajada = 0
    M.decompose(o.position, o.quaternion, o.scale)
    g.add(o)
    for (const s of [-1, 1]) {
      o.add(poe(guardaGeo(new THREE.BoxGeometry(0.41, 0.018, 0.57).translate(s * 0.205, 0.004, 0)), capaM, capaL))
    }

    const linha = (vai: (s: number, z: number) => number, z: number) => {
      const r: number[][] = []
      let x = 0
      let y = 0.02
      for (let i = 0; i <= NS; i++) {
        const a = vai(i / NS, z)
        r.push([x, y, a])
        x += (Math.cos(a) * Lp) / NS
        y += (Math.sin(a) * Lp) / NS
      }
      return r
    }
    const deita = (s: number) => 1.15 * Math.pow(1 - s, 5) - 0.05 * s
    for (const l of [-1, 1]) {
      const p = linha(deita, 0)
      const f = new THREE.Shape()
      f.moveTo(0, 0.012)
      for (const [x, y] of p) {
        f.lineTo(l * x, y - 0.002)
      }
      f.lineTo(l * p[NS][0], 0.012)
      f.closePath()
      const q = guardaGeo(extruda(f, w2 * 2 - 0.02))
      q.translate(0, 0, 0)
      o.add(poe(q, papelC, papelCL, 40))
    }
    const PAUTA = [0, 1, 2, 3, 4, 5, 6, 7]
    const novaFolha = () => {
      const n = (NS + 1) * (NZ + 1)
      const geo = guardaGeo(new THREE.BufferGeometry())
      const ix: number[] = []
      const beira = guardaGeo(new THREE.BufferGeometry())
      const pauta = guardaGeo(new THREE.BufferGeometry())
      const ip: number[] = []
      for (let j = 0; j < NZ; j++) {
        for (let i = 0; i < NS; i++) {
          const q = j * (NS + 1) + i
          ix.push(q, q + 1, q + NS + 1, q + 1, q + NS + 2, q + NS + 1)
        }
      }
      for (let k = 0; k < PAUTA.length * 2; k++) {
        for (let i = 0; i < 6; i++) {
          const q = (k * 7 + i) * 2
          ip.push(q, q + 1, q + 2, q + 1, q + 3, q + 2)
        }
      }
      for (const [h, m] of [
        [geo, n],
        [beira, (NS * 2 + NZ) * 2],
        [pauta, PAUTA.length * 28],
      ] as const) {
        h.setAttribute("position", new THREE.BufferAttribute(new Float32Array(m * 3), 3))
        h.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(m * 3), 3))
        h.boundingSphere = new THREE.Sphere(new V3(0, 0.15, 0), 0.6)
      }
      geo.setIndex(ix)
      pauta.setIndex(ip)
      const m = new THREE.Mesh(geo, papelC)
      const t = new THREE.Mesh(pauta, tintaM)
      m.add(new THREE.LineSegments(beira, papelCL), t)
      o.add(m)
      const P = geo.attributes.position as THREE.BufferAttribute
      const N = geo.attributes.normal as THREE.BufferAttribute
      const B = beira.attributes.position as THREE.BufferAttribute
      const T = pauta.attributes.position as THREE.BufferAttribute
      const TN = pauta.attributes.normal as THREE.BufferAttribute
      return (vai: (s: number, z: number) => number, alto: number) => {
        const L1 = Array.from({ length: NZ + 1 }, (_, j) => linha(vai, (j / NZ) * 2 - 1))
        for (let j = 0; j <= NZ; j++) {
          for (let i = 0; i <= NS; i++) {
            const [x, y, a] = L1[j][i]
            const q = j * (NS + 1) + i
            P.setXYZ(q, x, y + alto, ((j / NZ) * 2 - 1) * w2)
            N.setXYZ(q, -Math.sin(a), Math.cos(a), 0)
          }
        }
        let b = 0
        const liga = (q: number, r: number) => {
          B.setXYZ(b++, P.getX(q), P.getY(q), P.getZ(q))
          B.setXYZ(b++, P.getX(r), P.getY(r), P.getZ(r))
        }
        for (let i = 0; i < NS; i++) {
          liga(i, i + 1)
          liga(NZ * (NS + 1) + i, NZ * (NS + 1) + i + 1)
        }
        for (let j = 0; j < NZ; j++) {
          liga(j * (NS + 1) + NS, (j + 1) * (NS + 1) + NS)
        }

        for (let k = 0; k < PAUTA.length * 2; k++) {
          const c = k % PAUTA.length
          const f = k < PAUTA.length ? 1 : -1
          const z = -0.74 + c * 0.2
          const fim = c === PAUTA.length - 1 ? 0.5 : 0.88 - 0.05 * ((c * 3) % 4)
          for (let i = 0; i < 7; i++) {
            const s = mix(0.2, fim, i / 6) * NS
            const a = Math.min(NS - 1, Math.floor(s))
            const u = s - a
            const jz = ((z + 1) / 2) * NZ
            const j = Math.min(NZ - 1, Math.floor(jz))
            const v0 = jz - j
            const em2 = (h: number) => mix(mix(L1[j][a][h], L1[j][a + 1][h], u), mix(L1[j + 1][a][h], L1[j + 1][a + 1][h], u), v0)
            const x = em2(0)
            const y = em2(1)
            const an = em2(2)
            const nx = -Math.sin(an) * f
            const ny = Math.cos(an) * f
            for (const h of [0, 1]) {
              const q = (k * 7 + i) * 2 + h
              T.setXYZ(q, x + nx * 0.004, y + alto + ny * 0.004, z * w2 + h * 0.011)
              TN.setXYZ(q, nx, ny, 0)
            }
          }
        }
        P.needsUpdate = N.needsUpdate = B.needsUpdate = T.needsUpdate = TN.needsUpdate = true
      }
    }
    const pag = Array.from({ length: 9 }, () => ({ muda: novaFolha(), u: 0, j: 0 }))
    const dir = [0, 1, 2, 3, 4, 5]
    const esq = [6, 7, 8]
    const indo: number[] = []

    const fitaG = guardaGeo(new THREE.PlaneGeometry(1, 1, 1, 14))
    const fitaP = fitaG.attributes.position as THREE.BufferAttribute
    const fita = new THREE.Mesh(fitaG, capaM)
    fitaG.boundingSphere = new THREE.Sphere(new V3(0, 0, 0.3), 0.6)
    o.add(fita)
    const c0 = new V3()
    let prox = 0
    let longeAntes = true
    let desde = 0
    vivos.push((t2, dt) => {
      if (!g.visible) {
        return
      }
      const longe = o.getWorldPosition(c0).distanceTo(cam.position)
      if (longe > 34) {
        return void (longeAntes = true)
      }

      if (longeAntes) {
        longeAntes = false
        desde = t2
        prox = t2
      }
      const x = (t2 - desde + 0.9 * Math.sin((t2 - desde) * 0.31)) % 7.4
      const r0 = dt ? faixa(x, 0.3, 1.1) * (1 - faixa(x, 3.1, 4.8)) * (0.82 + 0.18 * Math.sin(t2 * 2.3)) : 0
      rajada += (r0 - rajada) * (1 - Math.exp(-dt * 3))
      sopra(rajada)
      if (dt && rajada > 0.34 && t2 > prox && dir.length > 2) {
        const k = dir.pop()!
        pag[k].u = 0
        pag[k].j = 0.85 + Math.random() * 0.35
        indo.push(k)
        prox = t2 + mix(1.1, 0.16, faixa(rajada, 0.34, 0.8)) * (0.7 + Math.random() * 0.6)
        if (longe < 15) {
          som.current?.pagina(limita(1.2 - longe / 15), limita((passeio.naTela(c0).x / passeio.largura) * 2 - 1, -1, 1) * 0.7)
        }
      }
      for (const k of [...indo]) {
        const q = pag[k]
        q.u += (dt / 0.95) * q.j * (0.75 + 0.6 * rajada)
        if (q.u >= 1) {
          q.u = 1
          indo.splice(indo.indexOf(k), 1)
          esq.push(k)
          if (esq.length > 3) {
            const v0 = esq.shift()!
            pag[v0].u = 0
            dir.unshift(v0)
          }
        }
      }
      const vira1 = (u: number, treme: number, f: number) => (s: number, z: number) => {
        const k = suave(limita(u * 1.55 - 0.55 * (1 - s) - 0.05 * z * Math.sin(u * Math.PI)))
        const a = deita(s)
        const b = Math.PI - deita(s)
        return (
          mix(a, b, k) +
          treme * s * (1 + 0.35 * z) * (0.75 + 0.25 * Math.sin(t2 * 13 + f * 2 - s * 4)) -
          0.35 * Math.sin(Math.PI * u) * (1 - s) * s
        )
      }
      dir.forEach((k, i) => {
        const cima = dir.length - 1 - i
        pag[k].muda(vira1(0, cima < 4 ? rajada * [0.62, 0.4, 0.22, 0.1][cima] : 0, k), 0.0018 * i)
      })
      esq.forEach((k, i) => pag[k].muda(vira1(1, i === esq.length - 1 ? -0.07 * rajada : 0, k), 0.0018 * i))
      indo.forEach((k) => pag[k].muda(vira1(pag[k].u, 0.05 * rajada, k), 0.012))
      for (let i = 0; i <= 14; i++) {
        const s = i / 14
        const solta = faixa(s, 0.42, 1)
        const cai = faixa(s, 0.36, 0.5)
        const y = 0.052 - solta * 0.19
        const z =
          mix(0.2, 0.39, Math.min(1, s / 0.46)) +
          solta * (0.02 + rajada * 0.13 * solta + 0.015 * Math.sin(t2 * 5 - s * 6) * (0.3 + rajada))
        const x = 0.05 * solta * Math.sin(t2 * 3.1 - s * 4) * (0.25 + rajada)
        for (const h of [0, 1]) {
          fitaP.setXYZ(i * 2 + h, 0.02 + x + (h - 0.5) * 0.026, y * (1 - cai) + cai * y, z)
        }
      }
      fitaP.needsUpdate = true
      if (dt) {
        fitaG.computeVertexNormals()
      }
    })
  }

  return { livroAoVento }
}

export type LivroAberto = ReturnType<typeof montaLivroAberto>
