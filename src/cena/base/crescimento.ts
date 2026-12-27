import * as THREE from "three"
import type { Brotos } from "./brotos"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import type { Lugar, Peca3, Peso } from "../tipos"
import { limita, suave } from "../../util/conta"

type Vida = { b: THREE.Matrix4; y?: number; f?: number; p: number; k?: number }

export function* montaCrescimento(cenario: Base & Terreno & Brotos & Materiais & Plantio) {
  const { passeio, calmo, lixo, brotos, brotoD, brotoT, risca, borda, molda, agrupa, V3, ocupa, medida } = cenario
  let dBroto = -1e9

  const brota = (dt: number) => {
    const salto = calmo.matches || !dt || Math.abs(passeio.metro - dBroto) > 7
    const pressa = Math.min(6, 1 + Math.abs(passeio.metro - dBroto) / Math.max(dt, 0.004) / 7)
    dBroto = passeio.metro
    let mudou = false
    for (const lu of passeio.lugares) {
      let vivo = lu.livre && passeio.metro > lu.de
      for (const i of lu.meus) {
        const b = brotos[i]
        const sobe = passeio.metro > b.de
        if (sobe ? b.p < 1 : b.p > 0) {
          b.p = salto
            ? +sobe
            : sobe
              ? Math.min(1, Math.max(b.p + (dt / b.seg) * pressa, limita((passeio.metro - b.de - 9) / 9)))
              : Math.max(0, b.p - (dt / b.seg) * 1.5 * pressa)
          const s = 1 - Math.pow(1 - suave(b.p), 1.7)
          brotoD[i * 2] = s + b.mola * Math.sin(b.p * Math.PI * 2.6) * Math.pow(b.p, 2) * (1 - b.p) * 2.2
          brotoD[i * 2 + 1] = b.p
          mudou = true
        }
        if (b.p > 0) {
          vivo = true
        }
      }
      lu.g.visible = passeio.metro < lu.ate && (vivo || passeio.metro > lu.de)
    }
    if (mudou) {
      brotoT.needsUpdate = true
    }
  }

  const vivas = new Map<THREE.ShaderMaterial, THREE.ShaderMaterial>()

  const viva = (m: THREE.ShaderMaterial) => {
    let q = vivas.get(m)
    if (!q) {
      q = new THREE.ShaderMaterial({
        defines: { ...m.defines, GENTE: 1 },
        uniforms: m.uniforms,
        vertexShader: m.vertexShader,
        fragmentShader: m.fragmentShader,
        transparent: m.transparent,
        depthWrite: m.depthWrite,
        side: m.side,
      })
      vivas.set(m, q)
      lixo.push(q)
    }
    return q
  }

  const punhado = (m: THREE.ShaderMaterial, l: THREE.ShaderMaterial | null, mole = false) => {
    type Opc = { peso?: Peso; d?: number; angulo?: number; v?: Vida; n?: [number, number] }
    const fila: { g: THREE.BufferGeometry; em: THREE.Matrix4; o: Opc; pc?: Peca3 }[] = []
    const enche = function* (h: THREE.BufferGeometry, linha: boolean, lu: Lugar | null): Generator<void, void> {
      if (lu) {
        agrupa(lu)
      }
      const lista = linha ? fila.filter((q) => (q.o.angulo ?? 24) < 75) : fila
      const gente = fila.some((q) => q.o.v)
      const folha = !linha && fila.some((q) => q.g.userData.folha)
      let n = 0
      for (const q of lista) {
        if (linha && risca(q.g)) {
          yield
        }
        n += linha ? borda(q.g, 24).h.attributes.position.count : q.g.index ? q.g.index.count : q.g.attributes.position.count
      }
      const F = (k: number) => new Float32Array(n * k)
      const P = F(3)
      const N = linha ? null : F(3)
      const D = linha ? null : F(1)
      const B = mole ? F(1) : null
      const U = folha ? F(2) : null
      const A = gente ? F(4) : null
      const V = gente ? F(4) : null
      const S = lu ? F(2) : null
      const nm = new THREE.Matrix3()
      const pv = new V3()
      let k = 0
      for (const { g, em, o, pc } of lista) {
        const h0 = linha ? borda(g, 24).h : g
        const a = h0.attributes.position
        const no = h0.attributes.normal
        const uv = g.userData.folha ? h0.attributes.uv : null
        const ix = h0.index
        const q = ix ? ix.count : a.count
        const e = em.elements
        const w = nm.getNormalMatrix(em).elements
        let f = 0
        let fr = 0
        let pe = 0
        if (o.v) {
          const b = o.v.b.elements
          pv.set(0, o.v.y ?? 0, 0).applyMatrix4(o.v.b)
          f = o.v.f ?? Math.abs(Math.sin(b[12] * 12.9 + b[14] * 78.2) * 43.7) % 1
          fr = Math.atan2(b[8], b[10])
          pe = b[13]
        }
        for (let j = 0; j < q; j++, k++) {
          const i = ix ? ix.getX(j) : j
          const x = a.getX(i)
          const y = a.getY(i)
          const zz = a.getZ(i)
          const Y = e[1] * x + e[5] * y + e[9] * zz + e[13]
          P[k * 3] = e[0] * x + e[4] * y + e[8] * zz + e[12]
          P[k * 3 + 1] = Y
          P[k * 3 + 2] = e[2] * x + e[6] * y + e[10] * zz + e[14]
          if (B && o.peso) {
            B[k] = o.peso(x, y, zz)
          }
          if (N && D) {
            const u = no.getX(i)
            const r1 = no.getY(i)
            const s1 = no.getZ(i)
            const X = w[0] * u + w[3] * r1 + w[6] * s1
            const R1 = w[1] * u + w[4] * r1 + w[7] * s1
            const Z = w[2] * u + w[5] * r1 + w[8] * s1
            const t1 = Math.hypot(X, R1, Z) || 1
            N[k * 3] = X / t1
            N[k * 3 + 1] = R1 / t1
            N[k * 3 + 2] = Z / t1
            D[k] = o.d ?? 0
          }
          if (U && uv) {
            U[k * 2] = uv.getX(i)
            U[k * 2 + 1] = uv.getY(i)
          }
          if (A && V && o.v) {
            A[k * 4] = pv.x
            A[k * 4 + 1] = pv.y
            A[k * 4 + 2] = pv.z
            A[k * 4 + 3] = f
            V[k * 4] = fr
            V[k * 4 + 1] = Y - pe
            V[k * 4 + 2] = o.v.p
            V[k * 4 + 3] = o.v.k ?? 1
          }
          if (S) {
            S[k * 2] = o.n ? o.n[0] : (pc?.n ?? 0)
            S[k * 2 + 1] = o.n ? o.n[1] : (pc?.h ?? 0)
          }
        }
        yield
      }
      for (const [nome, q, c] of [
        ["position", P, 3],
        ["normal", N, 3],
        ["aD", D, 1],
        ["aB", B, 1],
        ["aU", U, 2],
        ["aG", A, 4],
        ["aV", V, 4],
        ["aN", S, 2],
      ] as [string, Float32Array | null, number][]) {
        if (q) {
          h.setAttribute(nome, new THREE.BufferAttribute(q, c))
        }
      }
      h.computeBoundingSphere()
    }
    return {
      por(g: THREE.BufferGeometry, em: THREE.Matrix4, o: Opc = {}) {
        if (passeio.anota && !g.userData.folha) {
          ocupa(g, em)
        }
        if (l && (o.angulo ?? 24) < 75) {
          borda(g, o.angulo ?? 24)
        }
        fila.push({ g, em: em.clone(), o })
      },
      fecha(pai: THREE.Object3D) {
        const g = new THREE.BufferGeometry()
        const gente = fila.some((q) => q.o.v)
        const lu: Lugar | null = (m.vertexShader.includes("aN") && pai.userData.lugar) || null
        if (lu) {
          for (const q of fila) {
            if (!q.o.n) {
              lu.pecas.push((q.pc = medida(q.g, q.em)))
            }
          }
        }
        const a = new THREE.Mesh(g, gente ? viva(m) : m)
        a.userData.nasce = !!lu
        pai.add(a)
        lixo.push(g)
        molda.push(() => enche(g, false, lu))
        if (l) {
          const h = new THREE.BufferGeometry()
          const b = new THREE.LineSegments(h, gente ? viva(l) : l)
          b.userData.nasce = !!lu
          pai.add(b)
          lixo.push(h)
          molda.push(() => enche(h, true, lu))
        }
      },
    }
  }

  return { brota, punhado }
}

export type Crescimento = Entrega<typeof montaCrescimento>
