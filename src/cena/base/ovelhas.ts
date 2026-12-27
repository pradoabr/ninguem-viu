import * as THREE from "three"
import { giro, trilhoX } from "../../caminho/trilho"
import type { Arvores } from "./arvores"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"
import { faixa, limita, mix, sorteio } from "../../util/conta"

export function montaOvelhas(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Arvores & Esculturas) {
  const {
    passeio,
    lixo,
    calmo,
    relevo,
    pinta,
    uniformes,
    V3,
    matriz,
    cheio,
    quadradinho,
    bichoAli,
    vago,
    marcoDe,
    guardaGeo,
    escuro,
    noChao,
    vivos,
    voltaCurta,
    acasoPlantas,
    bola,
    loft,
    funde,
  } = cenario

  const criaOvelhas = () => {
    const ger = (n: number, k: number, r1: number) =>
      Array.from({ length: n }, (_, i) => {
        const y = 1 - ((i + 0.5) / n) * 2
        const a = i * 2.39996
        const q = Math.sqrt(1 - y * y)
        return new V3(Math.cos(a) * q, y, Math.sin(a) * q).multiplyScalar(k * (0.96 + 0.08 * Math.sin(i * 5.1)))
      }).map((c) => ({ c, r1 }))

    const cachos = (l: { c: THREE.Vector3; r1: number }[], v: THREE.Vector3) => {
      let m = 0.8
      for (const { c, r1 } of l) {
        const b = v.dot(c)
        const q = b * b - c.lengthSq() + r1 * r1
        if (q > 0) {
          m = Math.max(m, b + Math.sqrt(q))
        }
      }
      return m
    }
    const L1 = ger(64, 0.8, 0.27)
    const L2 = ger(16, 0.72, 0.42)
    const la = bola(64, 44, (v) => {
      const k = cachos(L1, v)
      const x = v.x
      return v.multiplyScalar(k).set(v.x * 0.74, v.y * (0.47 + 0.04 * x) + 0.02 * x, v.z * (0.43 - 0.03 * x))
    })
    const topete = bola(24, 16, (v) => v.multiplyScalar(cachos(L2, v)).multiply(new V3(0.13, 0.1, 0.13)))
    const rabo = bola(18, 12, (v) => v.multiplyScalar(cachos(L2, v)).multiply(new V3(0.09, 0.15, 0.08)))
    const gola = loft(
      [
        [-0.12, -0.16, 0.2, 0.2],
        [0.04, -0.04, 0.24, 0.23],
        [0.2, 0.08, 0.19, 0.18],
        [0.33, 0.17, 0.13, 0.12],
        [0.38, 0.2, 0.02],
      ],
      12,
    )
    const cara = loft(
      [
        [0.24, 0.2, 0.03],
        [0.29, 0.21, 0.125, 0.115],
        [0.4, 0.2, 0.14, 0.118],
        [0.54, 0.13, 0.105, 0.085],
        [0.66, 0.06, 0.08, 0.066],
        [0.72, 0.03, 0.064, 0.056],
        [0.75, 0.015, 0.012],
      ],
      14,
    )
    const ore = loft(
      [
        [0, 0, 0.02, 0.03],
        [0.09, 0.0, 0.026, 0.05],
        [0.19, -0.05, 0.022, 0.052],
        [0.27, -0.11, 0.004],
      ],
      7,
    )
    const olho = guardaGeo(new THREE.SphereGeometry(0.017, 8, 6))
    const perna = (tras: number) =>
      loft(
        [
          [0, 0.12, 0.1, 0.085],
          [-0.02 * tras, -0.06, 0.085, 0.07],
          [0.02 - 0.05 * tras, -0.22, 0.048, 0.042],
          [-0.015 * tras, -0.36, 0.036],
          [0.005, -0.45, 0.044, 0.04],
          [0.03, -0.5, 0.056, 0.05],
          [0.035, -0.545, 0.054, 0.048],
          [0.035, -0.55, 0.01],
        ],
        9,
      )
    const cabG = cara
    const laCab = funde([[gola], [topete, matriz(0.36, 0.335, 0)]])
    const olhos = funde([-1, 1].map((s) => [olho, matriz(0.47, 0.225, s * 0.092)] as [THREE.BufferGeometry, THREE.Matrix4]))
    const corpoL = funde([
      [la, matriz(0, 0.86, 0)],
      [rabo, matriz(-0.74, 0.84, 0, 0, 1, 0, -0.35)],
    ])
    const pG = [perna(0), perna(1)]
    const claraM = pinta({ bicho: true, tinta: ["#f3ead9", "#998a90"] })
    const negraM = pinta({ bicho: true, tinta: ["#5d5058", "#241a24"] })
    const vista = pinta({ tinta: ["#fff6dd", "#e8c98a"] })
    return (e: number, negra = false) => {
      const o = new THREE.Group()
      const corpo = new THREE.Group()
      const cab = new THREE.Group()
      const m = negra ? negraM : claraM
      corpo.add(new THREE.Mesh(corpoL, m), cab)
      cab.position.set(0.56, 0.98, 0)
      cab.add(new THREE.Mesh(laCab, m), new THREE.Mesh(cabG, escuro), new THREE.Mesh(olhos, vista))
      const orelhas = [-1, 1].map((s) => {
        const q = new THREE.Mesh(ore, escuro)
        q.rotation.order = "YXZ"
        q.position.set(0.34, 0.27, s * 0.09)
        q.rotation.y = (-s * Math.PI) / 2
        cab.add(q)
        return q
      })
      const pernas = [
        [0.36, 0.17, 0],
        [0.36, -0.17, 0],
        [-0.38, 0.18, 1],
        [-0.38, -0.18, 1],
      ].map(([x, zz, k]) => {
        const q = new THREE.Mesh(pG[k], escuro)
        q.position.set(x, 0.55, zz)
        o.add(q)
        return q
      })
      const chao = new THREE.Mesh(sombraOv, sombraOvM)
      chao.position.y = 0.035
      chao.scale.set(1.05, 1, 0.62)
      o.add(corpo, chao)
      o.scale.setScalar(e)
      o.userData.quem = "ovelha"
      let baixa = 0
      let vira = 0
      const so2 = acasoPlantas() * 9
      return {
        o,
        move(fase: number, anda: number, come: number, olha: number, lado: number, t: number, dt: number) {
          const kk = 1 - Math.exp(-dt * 2.4)
          baixa += (come * (1 - olha) - baixa) * kk
          vira += (olha * limita(lado, -1.25, 1.25) - vira) * kk

          pernas.forEach((q, i) => {
            const c = (fase / 0.92 + [0.25, 0.75, 0, 0.5][i]) % 1
            const u = (c + 1) % 1
            const ar = u > 0.68
            const k = ar ? -1 + ((u - 0.68) / 0.32) * 2 : 1 - (u / 0.68) * 2
            q.rotation.z = 0.34 * anda * k
            q.position.y = 0.55 + (ar ? 0.09 * anda * Math.sin(((u - 0.68) / 0.32) * Math.PI) : 0)
          })
          const w = (fase / 0.92) * Math.PI * 2
          corpo.position.y = 0.012 * anda * Math.sin(w * 2)
          corpo.rotation.set(0.022 * anda * Math.sin(w), 0, 0.012 * anda * Math.cos(w * 2) - 0.07 * baixa)
          cab.rotation.set(
            0,
            vira,
            0.05 * anda * Math.sin(w * 2 + 1) - 1.12 * baixa + 0.12 * olha + 0.035 * baixa * Math.sin(t * 5.2),
            "YXZ",
          )
          cab.position.set(0.56 + 0.08 * baixa, 0.98 - 0.2 * baixa, 0)

          orelhas.forEach((q, i) => {
            const u = (t * 0.21 + so2 + i * 0.37) % 1
            q.rotation.z =
              -0.25 * baixa + (u < 0.05 ? 0.55 * Math.sin((u / 0.05) * Math.PI * 3) * (1 - u / 0.05) : 0) + 0.18 * olha
          })
        },
      }
    }
  }

  const sombraOv = guardaGeo(new THREE.CircleGeometry(0.95, 26).rotateX(-Math.PI / 2))
  const sombraOvM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: uniformes,
    vertexShader: `
varying vec2 vP;
  varying float vD;
  void main() {
    vP=position.xz/.95;
    vec4 v=modelViewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
${COMUM} varying vec2 vP;
  varying float vD;
  uniform float uPerto;
  void main() {
    float r=length(vP)+(rd(gl_FragCoord.xy*.004).x-.5)*.3;
    gl_FragColor=vec4(vira(mix(uTraco,uSombra,.45)),.34*smoothstep(1.,.45,r)*(1.-smoothstep(14.,uPerto,vD)));
  }
`,
  })

  lixo.push(sombraOvM)

  const rumo = (o: THREE.Object3D, q: THREE.Vector3) => {
    const a = Math.atan2(-(q.z - o.position.z), q.x - o.position.x) - o.rotation.y
    return Math.atan2(Math.sin(a), Math.cos(a))
  }
  const paraEla = (o: THREE.Object3D) => rumo(o, passeio.andante.position)

  const solto = (x: number, zz: number, raio: number) => {
    const n = Math.ceil(raio * 2)
    if (Math.abs(x - trilhoX(-zz)) < 2.1) {
      return false
    }
    for (let i = -n; i <= n; i++) {
      for (let j = -n; j <= n; j++) {
        if (
          i * i + j * j <= raio * raio * 4 + 0.5 &&
          cheio.has(quadradinho(x + i / 2, zz + j / 2)) &&
          !bichoAli.has(quadradinho(x + i / 2, zz + j / 2))
        ) {
          return false
        }
      }
    }
    return true
  }

  const rebanho = (
    g: THREE.Object3D,
    lista: { dd: number; l: number; ry?: number; e: number; negra?: boolean }[],
    o: { vale?: number; ve?: () => number } = {},
  ) => {
    const nova = criaOvelhas()
    const vale = o.vale ?? 3.4
    const bichos = lista.map((q, i) => {
      const ov = nova(q.e, !!q.negra)
      const rs = sorteio(90 + i * 17)
      const l = vago(q.dd, q.l, 0.95 * q.e) ?? q.l
      const p = noChao(q.dd, l)
      ov.o.rotation.order = "YXZ"
      ov.o.position.copy(p)
      ov.o.rotation.y = giro(q.dd) + (q.ry ?? rs() * 6.28)
      g.add(ov.o)
      return {
        ...ov,
        rs,
        e: q.e,
        casa: p.clone(),
        alvo: p.clone(),
        modo: rs() < 0.72 ? 0 : 1,
        falta: rs() * 6,
        v: 0,
        fase: rs() * 3,
        cabeca: 0,
        negra: !!q.negra,
      }
    })
    const livreAte = (b: (typeof bichos)[number], x: number, zz: number) => {
      const p = b.o.position
      const n = Math.ceil(Math.hypot(x - p.x, zz - p.z) / 0.5)
      for (let k = 1; k <= n; k++) {
        if (!solto(mix(p.x, x, k / n), mix(p.z, zz, k / n), 0.5 * b.e)) {
          return false
        }
      }
      return bichos.every(
        (c) =>
          c === b || (Math.hypot(c.o.position.x - x, c.o.position.z - zz) > 1.9 && Math.hypot(c.alvo.x - x, c.alvo.z - zz) > 1.9),
      )
    }
    vivos.push((t, dt0) => {
      if (!g.visible) {
        return
      }
      const dt = calmo.matches ? 0 : Math.min(dt0, 0.05)
      bichos.forEach((b, i) => {
        const p = b.o.position
        const ela = Math.hypot(passeio.andante.position.x - p.x, passeio.andante.position.z - p.z)
        const ve = (1 - faixa(ela, b.negra ? 9 : 5 + (i % 3), b.negra ? 13 : 7.5 + (i % 3))) * (o.ve?.() ?? 1)
        const mc = b.modo === 1 ? marcoDe(b.o, 4.4) : null
        b.falta -= dt * (ve > 0.6 && b.modo === 2 ? 0 : 1)
        if (b.falta <= 0) {
          if (b.modo === 0) {
            b.modo = b.rs() < 0.6 ? 1 : 2
            b.falta = b.modo === 1 ? 1.4 + b.rs() * 2.6 : 9
          } else if (b.modo === 1) {
            b.modo = b.rs() < 0.45 ? 0 : 2
            b.falta = b.modo ? 9 : 4 + b.rs() * 7
          } else {
            b.modo = 0
            b.falta = 4 + b.rs() * 8
          }
          if (b.modo === 2) {
            let ok = false
            for (let k = 0; k < 14 && !ok; k++) {
              const a = b.o.rotation.y + (b.rs() - 0.5) * (1.2 + k * 0.36)
              const r1 = 1.1 + b.rs() * 2
              const x = p.x + Math.cos(a) * r1
              const zz = p.z - Math.sin(a) * r1
              if (Math.hypot(x - b.casa.x, zz - b.casa.z) < vale && livreAte(b, x, zz)) {
                b.alvo.set(x, 0, zz)
                ok = true
              }
            }
            if (!ok) {
              b.modo = 0
              b.falta = 3 + b.rs() * 5
            }
          }
        }
        let quer = 0
        if (b.modo === 2) {
          const dx = b.alvo.x - p.x
          const dz = b.alvo.z - p.z
          const longe = Math.hypot(dx, dz)
          const er = voltaCurta(Math.atan2(-dz, dx) - b.o.rotation.y)
          if (longe < 0.16) {
            b.modo = b.rs() < 0.75 ? 0 : 1
            b.falta = 3.5 + b.rs() * 7
          } else {
            b.o.rotation.y += limita(er, -1, 1) * Math.min(1, dt * 1.9)
            quer = 0.62 * limita(1.25 - Math.abs(er) * 1.3, 0.12, 1) * limita(longe / 0.6, 0.3, 1)
          }
        }
        b.v += (quer - b.v) * (1 - Math.exp(-dt * 3.5))
        const c = Math.cos(b.o.rotation.y)
        const s = -Math.sin(b.o.rotation.y)
        p.x += c * b.v * dt
        p.z += s * b.v * dt
        b.fase += b.v * dt
        p.y = relevo(p.x, p.z)
        b.o.rotation.z +=
          (Math.atan2(relevo(p.x + c * 0.6, p.z + s * 0.6) - relevo(p.x - c * 0.6, p.z - s * 0.6), 1.2) * 0.9 - b.o.rotation.z) *
          (dt ? 1 - Math.exp(-dt * 6) : 1)
        const olha = Math.max(ve, mc ? 0.8 : 0, b.modo === 1 ? 0.55 : 0)
        const lado = ve > 0.2 ? paraEla(b.o) : mc ? rumo(b.o, mc) : 0.7 * Math.sin(t * 0.33 + i * 2.1)
        b.move(b.fase / b.e, limita(b.v / 0.4), b.modo === 0 ? 1 : 0, olha, lado, t + i * 1.7, dt)
      })
    })
    return bichos
  }

  return { sombraOv, sombraOvM, rumo, paraEla, rebanho }
}

export type Ovelhas = ReturnType<typeof montaOvelhas>
