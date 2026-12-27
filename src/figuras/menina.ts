import * as THREE from "three"
import { COMUM } from "../pintura/shaders"
import { faixa, limita, mix, sorteio, suave } from "../util/conta"
import { normais } from "../util/leveza"

const CORES_CABELO = ["#d4552a", "#dd6230", "#e36c36", "#cf5029", "#e07440"]
export const LEVE = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches
const FIOS = 9
const NOS = 13
const LADOS = LEVE ? 5 : 8
const FINO = 3
const DENSO = (NOS - 1) * FINO
const morro = (p: number, c: number, l: number) => {
  const e = Math.min(Math.abs(p - c), 1 - Math.abs(p - c)) / l
  return Math.exp(-e * e)
}
export const COXA = 0.225
export const CANELA = 0.215
export const BACIA = 0.47
export const ASSENTO = 0.215
export const G2R = Math.PI / 180

function perna(fase: number, anda: number, plana: number, s: number) {
  const p = (((fase / (2 * Math.PI)) % 1) + 1) % 1
  const q = p < 0.6 ? mix(24, -20, p / 0.6) : mix(-20, 24, suave((p - 0.6) / 0.4))
  const quadril = mix(q * anda, s > 0 ? -6 : -16, plana) * G2R
  const joelho =
    mix(
      3 + (4 + 58 * morro(p, 0.73, 0.12) + 11 * morro(p, 0.13, 0.09)) * Math.min(1, anda) * (1 - 0.5 * Math.max(0, anda - 1)),
      s > 0 ? 24 : 10,
      plana,
    ) * G2R
  const pe = mix((-62 * morro(p, 0.64, 0.1) + 16 * morro(p, 0.99, 0.07)) * anda, -60, plana) * G2R
  const a = quadril - joelho
  const ty = -COXA * Math.cos(quadril) - CANELA * Math.cos(a)
  const base = 0.034 * Math.cos(pe)
  return { quadril, joelho, pe, baixo: ty - base + Math.min(0.085 * Math.sin(pe), -0.02 * Math.sin(pe)) }
}

export function criaMenina(G: Record<string, { value: any }>, lixo: { dispose(): void }[]) {
  const fica = <T extends { dispose(): void }>(x: T) => {
    lixo.push(x)
    return x
  }
  const uAlfa = { value: 1 }
  const uSome = { value: 0 }
  const uBreu = { value: 0 }

  const vert = (contorno: boolean, cor: boolean) => `
${cor ? "#define MECHA .65\n attribute vec3 aC; attribute vec2 aS;" : "#define MECHA 1.\n"} varying vec3 vN;
  varying vec3 vW;
  varying float vD;
  varying vec3 vC;
  varying vec2 vS;
  void main() {
    vC=${cor ? "aC" : "vec3(1.)"};
    vS=${cor ? "aS" : "vec2(0.)"};
    vN=normalize(mat3(modelMatrix)*normal);
    vec4 w=modelMatrix*vec4(position,1.);
    vec4 v=viewMatrix*w;
    ${contorno ? "float e=clamp(-v.z*.0008,.003,.015); w.xyz+=vN*e*float(MECHA)*min(1.,length(normal)); v=viewMatrix*w;" : ""} ${contorno && cor ? "v.xyz*=1.+.16/max(1.,-v.z);" : ""} vW=w.xyz;
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`

  const some = "if(uAlfa<.995&&rd(gl_FragCoord.xy*.006).w*.6+rd(gl_FragCoord.xy*.0013).x*.5>uAlfa*1.15) discard;"

  const contornoM = [false, true].map((cor) =>
    fica(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: { ...G, uSome, uAlfa, uBreu },
        vertexShader: vert(true, cor),
        fragmentShader: `
${COMUM} uniform float uSome,uAlfa,uPerto,uBreu;
  varying vec3 vN;
  varying vec3 vW;
  varying float vD;
  varying vec3 vC;
  void main() {
    ${some} vec3 c=mix(${cor ? "vC*vec3(.42,.30,.30)" : "mix(uTraco,vec3(.20,.30,.42),.45)"},ceuBase(gl_FragCoord.xy),.8*pow(smoothstep(14.,uPerto,vD),.9)*(1.-uBreu));
    c=mix(c,vec3(.09,.05,.07),uBreu);
    gl_FragColor=vec4(vira(c),.3);
  }
`,
      }),
    ),
  )

  const tinta = (claro: string, escuro: string, cor = false) =>
    fica(
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { ...G, uSome, uAlfa, uBreu, uT1: { value: new THREE.Color(claro) }, uT2: { value: new THREE.Color(escuro) } },
        vertexShader: vert(false, cor),
        fragmentShader: `
${COMUM} uniform vec3 uT1,uT2;
  uniform float uSome,uAlfa,uPerto,uBreu;
  varying vec3 vN;
  varying vec3 vW;
  varying float vD;
  varying vec3 vC;
  varying vec2 vS;
  void main() {
    ${some} vec3 n=normalize(vN);
    if(!gl_FrontFacing) n=-n;
    vec3 olha=normalize(cameraPosition-vW);
    vec3 q=vW*.55;
    float m=rd(q.xy+q.z*.7).x-.5, k=rd(vW.xy*1.9+vW.z).y-.5;
    float l=dot(n,normalize(vec3(-.62,.62,.34)))*.5+.5+m*.22+k*.10;
    float t=smoothstep(.36,.42,l)*.46+smoothstep(.60,.68,l)*.40+l*.14;
    vec3 a=${cor ? "vC*1.06" : "uT1"}, b=${cor ? "vC*vec3(.77,.57,.58)" : "uT2"};
    vec3 c=mix(b,a,t);
    c*=1.-.10*smoothstep(.05,.0,abs(l-.39))-.06*smoothstep(.05,.0,abs(l-.64));
    ${cor ? "float f1=rd(vec2(vS.x*1.3,vS.y*.05)).z, f2=rd(vec2(vS.x*2.1+.37,vS.y*.045)).y, f3=rd(vec2(vS.x*4.3+.11,vS.y*.06)).x; c*=1.-.20*smoothstep(.52,.70,f1)-.09*smoothstep(.5,.62,f3); float sedoso=exp(-pow((vS.y-.12-.05*(f2-.5))/.045,2.))+.8*exp(-pow((vS.y-.40-.10*(f2-.5))/.075,2.)); c=mix(c,vC*1.10+vec3(.15,.11,.05),clamp(.50*sedoso*smoothstep(.36,.62,f2)+.26*smoothstep(.58,.70,f2),0.,.7)*smoothstep(.18,.62,l)); c*=1.-.10*smoothstep(.09,0.,vS.y);" : ""} c=mix(c,mix(uL,vec3(1.),.3),.30*pow(1.-abs(dot(n,olha)),3.)*smoothstep(.45,.8,l));
    c=mix(c,uSombra,.10);
    c=mix(c,ceuBase(gl_FragCoord.xy),.85*pow(smoothstep(14.,uPerto,vD),.9)*(1.-uBreu));
    c=mix(c,vec3(.13,.07,.09)+c*.10,uBreu);
    gl_FragColor=vec4(vira(mix(c,mix(uClaro,uB,.55)*(.9+.14*dot(normalize(vN),vec3(-.5,.6,.4))),uSome*.86))*(1.+grao()*.07),.3);
  }
`,
      }),
    )

  const raiz = new THREE.Group()
  const giraG = new THREE.Group()
  const corpo = new THREE.Group()
  raiz.add(giraG)
  giraG.add(corpo)

  const poe = (pai: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, contorno = true, cor = false) => {
    const q = new THREE.Mesh(fica(g), m)
    pai.add(q)
    if (contorno) {
      const c = new THREE.Mesh(g, contornoM[cor ? 1 : 0])
      q.add(c)
      c.frustumCulled = false
    }
    q.frustumCulled = false
    return q
  }

  const pele = tinta("#f7d6b8", "#d99a7c")
  const couro = tinta("#8b5736", "#43241a")
  const punho = tinta("#b57a49", "#6b4029")
  const meia = tinta("#3c5168", "#16243a")
  const ouro = tinta("#ffd98a", "#b87a22")
  const sola = tinta("#3a2219", "#24130f")
  const capaM = tinta("#3b739f", "#173a5c")
  const capuzM = tinta("#2f669a", "#122f54")
  const vestidoM = tinta("#4b647c", "#1b2c44")
  const barraM = tinta("#92a9b8", "#506a80")
  const cabeloM = tinta("#fff", "#000", true)
  const traco = tinta("#5a2a1c", "#5a2a1c")
  const rosa = tinta("#f0a58c", "#dc8a74")
  const torno = (p: number[][], n = 16) =>
    new THREE.LatheGeometry(
      p.map(([x, y]) => new THREE.Vector2(x, y)),
      n,
    )

  const pernas = [-1, 1].map((s) => {
    const quadril = new THREE.Group()
    const joelho = new THREE.Group()
    const pe = new THREE.Group()
    quadril.position.x = s * 0.034
    joelho.position.y = -COXA
    pe.position.y = -CANELA
    poe(
      quadril,
      torno([
        [0, -COXA - 0.02],
        [0.024, -COXA],
        [0.028, -0.14],
        [0.036, -0.03],
        [0, 0],
      ]),
      meia,
    )
    poe(
      joelho,
      torno([
        [0, -0.13],
        [0.026, -0.12],
        [0.031, -0.07],
        [0.027, -0.01],
        [0.02, 0.018],
        [0, 0.026],
      ]),
      meia,
    )
    poe(
      joelho,
      torno([
        [0, -CANELA],
        [0.0225, -CANELA + 0.005],
        [0.0225, -0.17],
        [0.031, -0.105],
        [0.034, -0.092],
        [0, -0.09],
      ]),
      couro,
    )
    poe(
      joelho,
      torno([
        [0.032, -0.108],
        [0.038, -0.106],
        [0.039, -0.086],
        [0.033, -0.084],
      ]),
      punho,
      false,
    )
    const bota = new THREE.SphereGeometry(1, 16, 12)
    const b = bota.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < b.count; i++) {
      const x = b.getX(i)
      const y = b.getY(i)
      const z = b.getZ(i)
      b.setXYZ(i, x * (0.024 + 0.005 * z), Math.max(-0.02, y * (0.026 - 0.008 * z)) - 0.008, 0.031 + z * 0.056)
    }
    bota.computeVertexNormals()
    poe(pe, bota, couro)
    const so = poe(pe, new THREE.CylinderGeometry(1, 1, 0.009, 18), sola, false)
    so.scale.set(0.027, 1, 0.056)
    so.position.set(0, -0.031, 0.031)
    const salto = poe(pe, new THREE.CylinderGeometry(0.018, 0.016, 0.016, 12), sola, false)
    salto.position.set(0, -0.03, -0.006)
    joelho.add(pe)
    quadril.add(joelho)
    giraG.add(quadril)
    return { s, quadril, joelho, pe }
  })

  const curva = (p: number[], v: number) => {
    const x = v * (p.length - 1)
    const i = Math.min(p.length - 2, Math.floor(x))
    return mix(p[i], p[i + 1], x - i)
  }

  const pano = (
    U: number,
    V: number,
    m: THREE.Material,
    aberto: boolean,
    ys: number[],
    rs: number[],
    o: { amp: number; dobra: number; achata: number; fase: number; folga: number },
  ) => {
    const g = new THREE.BufferGeometry()
    const N = (U + 1) * (V + 1)
    const P = new Float32Array(N * 3)
    const ix: number[] = []
    for (let j = 0; j < V; j++) {
      for (let i = 0; i < U; i++) {
        const a = j * (U + 1) + i
        const b = a + 1
        const c = a + U + 1
        const e = c + 1
        ix.push(a, c, b, b, c, e)
      }
    }
    g.setAttribute("position", new THREE.BufferAttribute(P, 3))
    g.setIndex(ix)
    poe(corpo, g, m)
    const y0 = Array.from({ length: V + 1 }, (_, j) => curva(ys, j / V))
    const r0 = Array.from({ length: V + 1 }, (_, j) => curva(rs, j / V))
    const cheio = (l: number[]) => Float32Array.from({ length: N }, (_, n) => l[Math.floor(n / (U + 1))])
    const a0 = Float32Array.from({ length: N }, (_, n) => {
      const v = Math.floor(n / (U + 1)) / V
      const f = aberto ? 0.14 + 0.26 * v : 0
      return f + ((n % (U + 1)) / U) * (Math.PI * 2 - f * 2)
    })
    return {
      ...o,
      U,
      V,
      P,
      g,
      aberto,
      y0,
      r0,
      a0,
      s0: a0.map(Math.sin),
      c0: a0.map(Math.cos),
      d9: a0.map((a) => Math.sin(a * 9 + o.fase)),
      s5: a0.map((a) => Math.sin(a * 5 + o.fase)),
      c5: a0.map((a) => Math.cos(a * 5 + o.fase)),
      q: cheio(r0),
      vq: new Float32Array(N),
      Y: cheio(y0),
      F: cheio(r0),
      H: new Float32Array(N),
      bal: y0.map(() => ({ x: 0, z: 0, vx: 0, vz: 0, g: 0, vg: 0 })),
    }
  }

  type Pano = ReturnType<typeof pano>
  const N3 = (p: Pano) => (p.U + 1) * (p.V + 1) * 3

  const bolas = Array.from({ length: 32 }, () => ({ x: 0, y: 0, z: 0, r: 0 }))
  const pB = new THREE.Vector3()
  const mB = new THREE.Matrix4()

  const medePernas = () => {
    let n = 0
    mB.copy(corpo.matrixWorld).invert()
    const bola = (o: THREE.Object3D, y: number, z: number, r: number) => {
      pB.set(0, y, z).applyMatrix4(o.matrixWorld).applyMatrix4(mB)
      const b = bolas[n++]
      b.x = pB.x
      b.y = pB.y
      b.z = pB.z
      b.r = r
    }
    for (const p of pernas) {
      for (let i = 1; i <= 5; i++) {
        bola(p.quadril, (-COXA * i) / 5, 0, 0.034)
      }
      for (let i = 1; i <= 7; i++) {
        bola(p.joelho, (-CANELA * i) / 7, 0, i < 3 ? 0.034 : 0.038)
      }
      bola(p.pe, -0.012, -0.012, 0.032)
      bola(p.pe, -0.01, 0.022, 0.034)
      bola(p.pe, -0.012, 0.052, 0.034)
      bola(p.pe, -0.016, 0.075, 0.026)
    }
  }

  const amostra = (p: Pano, a: number, y: number) => {
    const x = ((((a / (Math.PI * 2)) % 1) + 1) % 1) * p.U
    const i = Math.floor(x)
    const L = p.U + 1
    const col = (c: number) => {
      let j = 0
      while (j < p.V - 1 && p.Y[(j + 1) * L + c] > y) {
        j++
      }
      const n = j * L + c
      const u = limita((p.Y[n] - y) / (p.Y[n] - p.Y[n + L] || 1e-4))
      return mix(p.F[n], p.F[n + L], u)
    }
    return mix(col(i), col(Math.min(p.U, i + 1)), x - i)
  }

  const perto: typeof bolas = []
  const VAOS = LEVE ? [6, 3, 2, 1, 1] : [9, 5, 3, 2, 1, 1]

  const veste = (
    p: Pano,
    o: {
      t: number
      dt: number
      wx: number
      wz: number
      forca: number
      giro: number
      senta?: number
      banco?: number
      sobre?: Pano
      sob?: Pano
    },
  ) => {
    const { U, V, q, vq, Y, F, H, P, bal, r0, y0, achata, a0, s0, c0 } = p
    const L = U + 1
    const w = Math.sqrt(o.wx * o.wx + o.wz * o.wz) || 1e-4
    const W = Math.min(1.5, w) / w
    const pontas = Math.max(1, Math.ceil(o.dt / 0.011))
    const h = o.dt / pontas

    for (let j = 1; j <= V; j++) {
      const b = bal[j]
      const v = j / V
      const k = Math.pow(v, 1.6) * p.amp * W
      const m = mix(11, 4.6, v)
      const z = 0.36
      const ax = o.wx * k * (1 + 0.16 * Math.sin(o.t * 1.9 - v * 2.4 + p.fase))
      const az = o.wz * k * (1 + 0.16 * Math.sin(o.t * 1.5 - v * 2.4))
      b.g = limita(b.g - o.giro * v, -0.7 * v, 0.7 * v)
      if (!o.dt) {
        b.x = ax
        b.z = az
        b.g = 0
      }
      for (let s = 0; s < pontas && h; s++) {
        b.vx += ((ax - b.x) * m * m - 2 * z * m * b.vx) * h
        b.x += b.vx * h
        b.vz += ((az - b.z) * m * m - 2 * z * m * b.vz) * h
        b.z += b.vz * h
        b.vg += (-b.g * m * m * 0.8 - 2 * 0.5 * m * b.vg) * h
        b.g += b.vg * h
      }
    }

    for (let j = 0; j <= V; j++) {
      const b = bal[j]
      const da = (Math.PI * 2) / U
      const cg = Math.cos(b.g)
      const sg = Math.sin(b.g)
      let alto = -9
      let baixo = 9
      let np = 0
      for (let i = 0; i <= U; i++) {
        const y = Y[j * L + i]
        if (y > alto) {
          alto = y
        }
        if (y < baixo) {
          baixo = y
        }
      }
      if (baixo < 0.5) {
        for (const e of bolas) {
          if (e.y - e.r - p.folga < alto && e.y + e.r + p.folga > baixo) {
            perto[np++] = e
          }
        }
      }
      for (let i = 0; i <= U; i++) {
        const n = j * L + i
        const ux = s0[n] * cg + c0[n] * sg
        const u1 = c0[n] * cg - s0[n] * sg
        const uz = u1 * achata
        const len = Math.sqrt(ux * ux + uz * uz)
        const dx = ux / len
        const dz = uz / len
        const y = Y[n]
        let m = 0
        for (let k = 0; k < np; k++) {
          const e = perto[k]
          const dy = e.y - y
          const R = e.r + p.folga
          if (dy > R || dy < -R) {
            continue
          }
          const cx = e.x - b.x
          const cz = e.z - b.z
          const s = cx * dx + cz * dz
          const q2 = R * R - dy * dy - (cx * cx + cz * cz - s * s)
          if (q2 > 0) {
            const f = s + Math.sqrt(q2)
            if (f > m) {
              m = f
            }
          }
        }
        m /= len
        if (o.sobre && y < 0.7) {
          const s = o.sobre
          const bs = s.bal[Math.round(limita((s.y0[0] - y) / (s.y0[0] - s.y0[s.V])) * s.V)]
          const u2 = u1 * s.achata
          m = Math.max(
            m,
            (amostra(s, a0[n] + b.g, y) * Math.sqrt(ux * ux + u2 * u2) + (bs.x - b.x) * dx + (bs.z - b.z) * dz + 0.02) / len,
          )
        }
        H[n] = m
      }

      if (baixo < 0.72) {
        for (const s of VAOS) {
          const c = Math.cos(s * da)
          for (let i = 0; i <= U; i++) {
            let e = i - s
            let f = i + s
            if (!p.aberto) {
              e = (e + U) % U
              f = f % U
            } else if (e < 0 || f > U) {
              continue
            }
            H[j * L + i] = Math.max(H[j * L + i], 0.5 * (H[j * L + e] + H[j * L + f]) * c)
          }
        }
      }
    }

    for (let i = 0; i <= U; i++) {
      for (let j = 1; j <= V; j++) {
        const e = (H[(j - 1) * L + i] - r0[j - 1]) * 0.95
        if (e > 0) {
          H[j * L + i] = Math.max(H[j * L + i], r0[j] + e)
        }
      }
      for (let j = V - 1; j > 0; j--) {
        const e = (H[(j + 1) * L + i] - r0[j + 1]) * 0.74
        if (e > 0 && y0[j] < 0.62) {
          H[j * L + i] = Math.max(H[j * L + i], r0[j] + e)
        }
      }
    }
    for (let j = 0; j <= V; j++) {
      const v = j / V
      const m = mix(15, 6.2, v)
      const z = 0.42
      for (let i = 0; i <= U; i++) {
        const n = j * L + i
        for (let s = 0; s < pontas && h; s++) {
          vq[n] += ((r0[j] - q[n]) * m * m - 2 * z * m * vq[n]) * h
          q[n] += vq[n] * h
        }
        if (!h) {
          q[n] = r0[j]
        }
        if (q[n] < H[n]) {
          if (h) {
            vq[n] = limita((H[n] - q[n]) / o.dt, 0, 0.55)
          }
          q[n] = H[n]
        }
        q[n] = Math.max(q[n], r0[j] * 0.8)
      }
    }

    for (let j = 1; j <= V; j++) {
      for (let i = 0; i <= U; i++) {
        const n = j * L + i
        const e = p.aberto ? Math.max(0, i - 1) : (i - 1 + U) % U
        const f = p.aberto ? Math.min(U, i + 1) : (i + 1) % U
        F[n] = Math.max(H[n], q[n] * 0.5 + (q[j * L + e] + q[j * L + f]) * 0.25)
      }
    }
    const st = Math.sin(o.t * 0.9)
    const ct = Math.cos(o.t * 0.9)
    for (let j = 0; j <= V; j++) {
      const v = j / V
      const b = bal[j]
      const k = Math.pow(v, 1.4)
      const cg = Math.cos(b.g)
      const sg = Math.sin(b.g)
      const l = j ? Math.sqrt((y0[j] - y0[j - 1]) ** 2 + (r0[j] - r0[j - 1]) ** 2) * 1.01 : 0
      for (let i = 0; i <= U; i++) {
        const n = j * L + i
        const c = n * 3

        const solto = 1 - 0.72 * limita((F[n] - r0[j]) / 0.05)
        let r = F[n] * (1 + p.dobra * k * solto * (0.75 + p.d9[n] + 0.45 * (p.s5[n] * ct - p.c5[n] * st)))
        if (o.sob) {
          const y = Y[n]
          const S = o.sob
          const hem = S.Y[S.V * (S.U + 1) + Math.round(((((a0[n] / (Math.PI * 2)) % 1) + 1) % 1) * S.U)]
          r = Math.min(Math.max(H[n], r), amostra(S, a0[n] + b.g, y) - 0.018 + Math.max(0, hem - y) * 1.3)
        }
        P[c] = b.x + (s0[n] * cg + c0[n] * sg) * r
        P[c + 2] = b.z + (c0[n] * cg - s0[n] * sg) * r * achata
        if (j) {
          const u = c - L * 3
          const hx = P[c] - P[u]
          const hz = P[c + 2] - P[u + 2]
          Y[n] = P[u + 1] - Math.sqrt(Math.max(l * l - hx * hx - hz * hz, l * l * 0.09))
        }
        P[c + 1] = Y[n]
        F[n] = r
      }
    }

    if (o.senta) {
      for (let c = 0; c < N3(p); c += 3) {
        const topo = o.banco! + 0.006 + p.folga * 0.5
        const piso = o.banco! - ASSENTO - 0.022
        const z = P[c + 2]
        const y = P[c + 1]
        const beira = -0.142 - p.folga * 0.6
        const tras = p.c0[V * L + ((c / 3) % L)] < -0.2
        if (tras) {
          P[c + 2] = mix(z, Math.min(z, mix(z, beira, faixa(topo + 0.035 - y, 0, 0.035))), o.senta)
        }
        P[c + 1] = mix(y, Math.max(y, tras || z > 0.19 ? piso : topo), o.senta)
      }
    }
    if (!p.aberto) {
      for (let j = 0; j <= V; j++) {
        for (let c = 0; c < 3; c++) {
          P[(j * L + U) * 3 + c] = P[j * L * 3 + c]
        }
      }
    }
    ;(p.g.attributes.position as THREE.BufferAttribute).needsUpdate = true
    normais(p.g)
  }

  const barra = pano(
    LEVE ? 32 : 48,
    LEVE ? 5 : 7,
    barraM,
    false,
    [0.42, 0.36, 0.3, 0.24, 0.185],
    [0.06, 0.085, 0.112, 0.136, 0.156],
    { amp: 0.045, dobra: 0.06, achata: 0.95, fase: 0, folga: 0.007 },
  )
  const saia = pano(
    LEVE ? 32 : 48,
    LEVE ? 10 : 14,
    vestidoM,
    false,
    [0.8, 0.74, 0.66, 0.6, 0.5, 0.4, 0.31, 0.225],
    [0.03, 0.055, 0.045, 0.042, 0.08, 0.114, 0.144, 0.17],
    { amp: 0.045, dobra: 0.06, achata: 0.95, fase: 0, folga: 0.015 },
  )
  const capa = pano(
    LEVE ? 40 : 60,
    LEVE ? 12 : 18,
    capaM,
    true,
    [0.842, 0.818, 0.785, 0.73, 0.64, 0.55, 0.46, 0.375, 0.3],
    [0.03, 0.062, 0.086, 0.097, 0.107, 0.121, 0.14, 0.162, 0.184],
    { amp: 0.1, dobra: 0.075, achata: 0.9, fase: 0.6, folga: 0.027 },
  )

  const cabeca = new THREE.Group()
  cabeca.position.y = 0.893
  corpo.add(cabeca)
  const cranio = new THREE.SphereGeometry(1, 26, 20)
  const cp = cranio.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i)
    const y = cp.getY(i)
    const z = cp.getZ(i)
    const queixo = y < 0 ? 1 + y * 0.3 : 1
    cp.setXYZ(i, x * 0.044 * queixo, y * 0.054, z * 0.046 * (y < 0 ? 1 + y * 0.14 : 1))
  }
  cranio.computeVertexNormals()
  poe(cabeca, cranio, pele)
  const pesc = poe(corpo, new THREE.CylinderGeometry(0.0145, 0.018, 0.07, 12), pele, false)
  pesc.position.y = 0.833

  for (const s of [-1, 1]) {
    const ol = poe(cabeca, new THREE.TorusGeometry(0.0088, 0.0014, 5, 12, Math.PI * 0.84), traco, false)
    ol.position.set(s * 0.0175, -0.002, 0.0436)
    ol.rotation.set(0.05, s * 0.36, Math.PI + Math.PI * 0.08)
    const bo = poe(cabeca, new THREE.SphereGeometry(1, 10, 8), rosa, false)
    bo.scale.set(0.008, 0.0052, 0.003)
    bo.position.set(s * 0.0225, -0.0155, 0.0372)
    bo.rotation.y = s * 0.55
    const orelha = poe(cabeca, new THREE.SphereGeometry(1, 10, 8), pele, false)
    orelha.scale.set(0.006, 0.012, 0.008)
    orelha.position.set(s * 0.043, -0.006, 0)
  }

  const nariz = poe(cabeca, new THREE.ConeGeometry(0.0042, 0.013, 8), pele, false)
  nariz.position.set(0, -0.011, 0.0465)
  nariz.rotation.x = -0.25
  const boca = poe(cabeca, new THREE.TorusGeometry(0.0062, 0.0012, 5, 10, Math.PI * 0.7), traco, false)
  boca.position.set(0, -0.0225, 0.0425)
  boca.rotation.set(0.25, 0, Math.PI * 1.15)

  const touca = new THREE.SphereGeometry(1, 88, 60)
  const tp = touca.attributes.position as THREE.BufferAttribute
  const tc = new Float32Array(tp.count * 3)
  const aux = new THREE.Color(CORES_CABELO[1])

  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i)
    const y = tp.getY(i)
    const z = tp.getZ(i)
    const testa = 0.62 - 0.75 * Math.abs(x + 0.1)
    const rosto = faixa(z, 0.12, 0.42) * (1 - faixa(y, testa - 0.1, testa + 0.06))
    const risca = 1 + 0.022 * faixa(y, 0.25, 0.65) * Math.sin(Math.atan2(x + 0.1, y + 0.2) * 22)
    const k = mix(1, 0.7, rosto) * risca
    tp.setXYZ(i, x * 0.0515 * k, y * 0.0605 * k + 0.002, z * 0.0535 * k - 0.0015)
    aux.toArray(tc, i * 3)
  }

  touca.computeVertexNormals()
  touca.setAttribute("aC", new THREE.BufferAttribute(tc, 3))
  {
    const ts = new Float32Array(tp.count * 2)
    for (let i = 0; i < tp.count; i++) {
      ts[i * 2] = Math.atan2(tp.getX(i) + 0.005, 0.03 - tp.getZ(i)) * 0.12
      ts[i * 2 + 1] = Math.min(0.21, 0.02 + (0.2 * (0.0625 - tp.getY(i))) / 0.08)
    }
    touca.setAttribute("aS", new THREE.BufferAttribute(ts, 2))
  }
  poe(cabeca, touca, cabeloM, true, true)

  for (const s of [-1, 1]) {
    for (const [k, larg] of [
      [0, 0.0115],
      [1, 0.0085],
    ] as const) {
      const eixo = new THREE.CatmullRomCurve3(
        (
          [
            [-0.004, 0.0632, 0.012],
            [s * 0.026, 0.052, 0.034 - k * 0.012],
            [s * 0.0465, 0.022, 0.03 - k * 0.012],
            [s * 0.0505, -0.014, 0.024 - k * 0.012],
            [s * (0.0455 + k * 0.004), -0.046, 0.026 - k * 0.012],
            [s * 0.043, -0.082, 0.032 - k * 0.012],
          ] as const
        ).map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      )
      const AN = 26
      const LA = 10
      const g = new THREE.TubeGeometry(eixo, AN, 1, LA)
      const gp = g.attributes.position as THREE.BufferAttribute
      const gc = new Float32Array(gp.count * 3)
      const gs2 = new Float32Array(gp.count * 2)
      const meio = new THREE.Vector3()
      const q = new THREE.Vector3()
      for (let i = 0; i < gp.count; i++) {
        const v = Math.floor(i / (LA + 1)) / AN
        const w = larg * mix(0.25, 1, suave(v * 2.4)) * (1 - 0.45 * suave((v - 0.6) / 0.4))
        eixo.getPointAt(v, meio)
        q.fromBufferAttribute(gp, i).sub(meio).multiplyScalar(w)
        gp.setXYZ(i, meio.x + q.x * 0.55, meio.y + q.y, meio.z + q.z)
        aux.set(CORES_CABELO[k ? 0 : 2]).toArray(gc, i * 3)
        gs2[i * 2] = 0.31 * k + s * 0.17 + Math.cos(((i % (LA + 1)) / LA) * Math.PI * 2) * 0.04
        gs2[i * 2 + 1] = 0.02 + v * 0.42
      }
      g.computeVertexNormals()
      g.setAttribute("aC", new THREE.BufferAttribute(gc, 3))
      g.setAttribute("aS", new THREE.BufferAttribute(gs2, 2))
      poe(cabeca, g, cabeloM, true, true)
    }
  }

  const capuz = poe(corpo, new THREE.TorusGeometry(0.047, 0.021, 10, 26, Math.PI * 1.5), capuzM)
  capuz.position.set(0, 0.822, -0.012)
  capuz.rotation.set(Math.PI / 2 + 0.28, 0, Math.PI * 0.75 + Math.PI / 2 + Math.PI / 4 + Math.PI / 4)
  capuz.scale.set(1.1, 0.95, 1)
  const bico = poe(corpo, new THREE.ConeGeometry(0.046, 0.09, 18), capuzM)
  bico.position.set(0, 0.778, -0.08)
  bico.rotation.x = Math.PI + 0.24
  bico.scale.z = 0.5
  const broche = poe(corpo, new THREE.SphereGeometry(0.0105, 12, 10), ouro, false)
  broche.position.set(0, 0.802, 0.052)

  const V3 = THREE.Vector3
  const r = sorteio(515)
  const cabH = new THREE.Matrix4()
  const cabI = new THREE.Matrix4()

  const fios = Array.from({ length: FIOS }, (_, m) => {
    const a = mix(-1.45, 1.45, m / (FIOS - 1))
    const raizF = new V3(Math.sin(a) * 0.042, -0.006 - Math.abs(a) * 0.006, -Math.cos(a) * 0.042)
    return {
      raizF,
      a,
      nos: Array.from(
        { length: NOS },
        (_, k) => new V3(-raizF.x * (1 + k * 0.06), 0.893 + raizF.y - k * 0.04, -raizF.z + k * 0.004),
      ),
      ant: [] as THREE.Vector3[],
      tam: 0.0475 * (1 - 0.1 * Math.abs(a / 1.45) ** 2),
      fase: a * 0.55,
    }
  })

  fios.forEach((f) => (f.ant = f.nos.map((n) => n.clone())))

  const quatro = (u: number, o: number[]) => {
    const u2 = u * u
    const u3 = u2 * u
    o[0] = (-u + 2 * u2 - u3) / 2
    o[1] = (2 - 5 * u2 + 3 * u3) / 2
    o[2] = (u + 4 * u2 - 3 * u3) / 2
    o[3] = (u3 - u2) / 2
  }
  const wb = [0, 0, 0, 0]

  const LARGO = [0.046, 0.057, 0.064, 0.066, 0.063, 0.056, 0.046, 0.034, 0.022]
  const ALTO = [0.012, 0.024, 0.031, 0.032, 0.029, 0.025, 0.019, 0.012, 0.005]
  const curva9 = (c: number[], x: number) => {
    const q = limita(x) * 8
    const k = Math.min(7, Math.floor(q))
    return mix(c[k], c[k + 1], q - k)
  }

  const CV = LEVE ? 22 : 34
  const CU = LEVE ? 30 : 44
  const MP = new Float32Array((CV + 1) * CU * 3)
  const MC = new Float32Array(MP.length)
  const MS = new Float32Array((CV + 1) * CU * 2)
  const MI: number[] = []
  const corR = new THREE.Color("#b8431f")
  const corP = new THREE.Color("#d75c2c")
  const corX = new THREE.Color()

  const anelU = Array.from({ length: CU }, (_, c) => {
    const o = (c / CU) * Math.PI * 2
    const u = Math.cos(o)
    const h = Math.sin(o)
    const x = (u * 0.5 + 0.5) * 6 + 0.35
    const q = Math.abs((x % 1) * 2 - 1)
    return { u, h, comp: (0.6 + 0.24 * Math.pow(1 - q, 1.15) + 0.05 * Math.sin(x * 2.3)) * (0.8 + 0.2 * Math.sqrt(1 - u * u)) }
  })

  for (let j = 0, i = 0; j <= CV; j++) {
    for (let c = 0; c < CU; c++, i++) {
      const v = j / CV
      corX
        .copy(corR)
        .lerp(corP, v)
        .toArray(MC, i * 3)
      MS[i * 2] = anelU[c].u * 0.21 + 0.3 + (anelU[c].h < 0 ? 0.5 : 0)
      MS[i * 2 + 1] = 0.22 + 0.78 * v
      if (j < CV) {
        const d = j * CU + ((c + 1) % CU)
        MI.push(i, d, i + CU, d, d + CU, i + CU)
      }
    }
  }
  const mg = new THREE.BufferGeometry()
  mg.setAttribute("position", new THREE.BufferAttribute(MP, 3))
  mg.setAttribute("aC", new THREE.BufferAttribute(MC, 3))
  mg.setAttribute("aS", new THREE.BufferAttribute(MS, 2))
  mg.setIndex(MI)
  mg.computeVertexNormals()
  poe(raiz, mg, cabeloM, true, true)

  const COROA = LEVE ? 8 : 11
  const DESCE = LEVE ? 18 : 27
  const ANEIS = COROA + DESCE
  const TUFOS = 13
  const SOLTOS = 4
  const NM = TUFOS + SOLTOS

  const mechas = Array.from({ length: NM }, (_, m) => {
    const solto = m >= TUFOS
    const ordem = solto
      ? [-0.8, -0.25, 0.35, 0.85][m - TUFOS]
      : mix(-0.97, 0.97, (((m * 4) % TUFOS) + 0.5) / TUFOS) + (r() - 0.5) * 0.05
    const a = ordem * 1.62
    const nasce = new V3(-0.1 + ordem * 0.05, 1, 0.34 - 0.5 * (1 - Math.abs(ordem)) + (r() - 0.5) * 0.1).normalize()
    const chega = new V3(Math.sin(a), -0.12 - 0.22 * Math.abs(ordem), -Math.cos(a)).normalize()
    const tom = new THREE.Color(CORES_CABELO[(m * 3) % 5]).multiplyScalar(0.96 + r() * 0.1)
    return {
      u: ordem,
      nasce,
      chega,
      comp: solto ? 0.86 + r() * 0.2 : (0.98 - 0.2 * ordem * ordem) * (0.8 + r() * 0.24),
      larg: solto ? 0.0042 : 0.0195 * (0.8 + r() * 0.4),
      sobe: solto ? 0.006 : 0.001 + (m % 3) * 0.0022,
      giro: solto ? 0.02 : 0.0125 * (0.75 + r() * 0.5),
      fase: ordem * 1.6 + r() * 1.1,
      tom,
      solto,
    }
  })

  const NV = NM * ANEIS * LADOS
  const HP = new Float32Array(NV * 3)
  const HN = new Float32Array(NV * 3)
  const HC = new Float32Array(NV * 3)
  const HS = new Float32Array(NV * 2)
  const HI: number[] = []

  mechas.forEach((f, m) => {
    for (let k = 0; k < ANEIS; k++) {
      for (let l = 0; l < LADOS; l++) {
        const i = (m * ANEIS + k) * LADOS + l
        const v = k < COROA ? 0.02 + 0.2 * (k / COROA) : 0.22 + 0.78 * ((k - COROA) / (DESCE - 1))
        corX
          .copy(f.tom)
          .multiplyScalar(0.94 + 0.12 * v)
          .toArray(HC, i * 3)
        HS[i * 2] = m * 0.173 + Math.cos((l / LADOS) * Math.PI * 2) * 0.04
        HS[i * 2 + 1] = v
        if (k < ANEIS - 1) {
          const b = (m * ANEIS + k) * LADOS + ((l + 1) % LADOS)
          HI.push(i, i + LADOS, b, b, i + LADOS, b + LADOS)
        }
      }
    }
  })

  const cg = new THREE.BufferGeometry()
  cg.setAttribute("position", new THREE.BufferAttribute(HP, 3))
  cg.setAttribute("normal", new THREE.BufferAttribute(HN, 3))
  cg.setAttribute("aC", new THREE.BufferAttribute(HC, 3))
  cg.setAttribute("aS", new THREE.BufferAttribute(HS, 2))
  cg.setIndex(HI)
  poe(raiz, cg, cabeloM, true, true)
  const raizM = new V3()
  const meio = Array.from({ length: NOS }, () => new V3())
  const M = new THREE.Matrix4()
  let sobra = 0
  let wx = -0.4
  let wz = 0.2

  const GA = 24
  const GY = 12
  const volta = new Float32Array(GA * GY).fill(0.13)

  const medeManto = () => {
    for (let j = 0; j < GY; j++) {
      const y = mix(0.86, 0.2, j / (GY - 1))
      const b = capa.bal[Math.round(limita((capa.y0[0] - y) / (capa.y0[0] - capa.y0[capa.V])) * capa.V)]
      for (let i = 0; i < GA; i++) {
        const a = (i / GA) * Math.PI * 2
        volta[j * GA + i] = Math.max(
          0.05,
          amostra(capa, a, y) * (0.95 + 0.05 * Math.cos(2 * a + Math.PI)) + b.x * Math.sin(a) + b.z * Math.cos(a) + 0.012,
          y > 0.66 ? 0.108 * faixa(-Math.cos(a), 0.35, 0.9) : 0,
        )
      }
    }
  }

  const doManto = (a: number, y: number) => {
    const x = (((((a - giraG.rotation.y) / (Math.PI * 2)) % 1) + 1) % 1) * GA
    const i = Math.floor(x) % GA
    const u = x - Math.floor(x)
    const k = limita((0.86 - y) / 0.66) * (GY - 1)
    const j = Math.min(GY - 2, Math.floor(k))
    const f = (i + 1) % GA
    return mix(mix(volta[j * GA + i], volta[j * GA + f], u), mix(volta[(j + 1) * GA + i], volta[(j + 1) * GA + f], u), k - j)
  }

  let EX = 0
  let EZ = 0

  const centro = (y: number) => {
    const o = corpo.position.z + Math.sin(corpo.rotation.x + giraG.rotation.x) * y
    const a = giraG.rotation.y
    EX = corpo.position.x * Math.cos(a) + o * Math.sin(a)
    EZ = -corpo.position.x * Math.sin(a) + o * Math.cos(a)
  }

  const passoFisico = (t: number, forca: number) => {
    const h = 1 / 90
    const w = Math.hypot(wx, wz)
    const sr = Math.sin(giraG.rotation.y)
    const co = Math.cos(giraG.rotation.y)
    for (let k = 0; k < NOS; k++) {
      meio[k].set(0, 0, 0)
      for (const f of fios) {
        meio[k].add(f.nos[k])
      }
      meio[k].multiplyScalar(1 / FIOS)
    }
    for (const f of fios) {
      f.nos[0].copy(raizM.copy(f.raizF).applyMatrix4(cabH))
      for (let k = 1; k < NOS; k++) {
        const n = f.nos[k]
        const a = f.ant[k]
        const s = k / NOS

        const onda = Math.sin(t * 2.3 - k * 0.55 + f.fase)
        const onda2 = Math.sin(t * 1.7 - k * 0.45 + f.fase * 1.4)
        const lado = (f.nos[0].x * wx + f.nos[0].z * wz) / (0.04 * (w || 1))
        const fx = wx * (1 + 3.3 * s * s) + onda2 * (0.2 + 0.6 * w) * s
        const fz = wz * (1 + 3.3 * s * s) + onda * (0.2 + 0.6 * w) * s
        const costas = 2.9 * (1 - s) ** 3
        const gx = -Math.sin(giraG.rotation.y) * costas
        const gz = -Math.cos(giraG.rotation.y) * costas
        const fy = -4.3 * (1 - 0.22 * Math.min(1, forca)) + onda * (0.3 + 1.7 * w) * s + lado * 1.5 * w * s
        const vx = (n.x - a.x) * 0.95
        const vy = (n.y - a.y) * 0.95
        const vz = (n.z - a.z) * 0.95
        a.copy(n)
        n.x += vx + (fx + gx) * h * h
        n.y += vy + fy * h * h
        n.z += vz + (fz + gz) * h * h
      }

      for (let k = 2; k < NOS; k++) {
        const a = f.nos[k - 2]
        const b = f.nos[k - 1]
        const n = f.nos[k]
        const q = 0.085 * (1 - 0.6 * (k / NOS))
        n.x += (2 * b.x - a.x - n.x) * q
        n.y += (2 * b.y - a.y - n.y) * q
        n.z += (2 * b.z - a.z - n.z) * q
      }

      for (let k = 2; k < NOS; k++) {
        const q = (0.001 + 0.02 * ((wx * sr + wz * co) / (w || 1)) ** 2) * ((k - 1) / (NOS - 2))
        const n = f.nos[k]
        const c = meio[k]
        n.x += (c.x - n.x) * q
        n.y += (c.y - n.y) * q * 0.4
        n.z += (c.z - n.z) * q
      }
      for (let i = 0; i < 4; i++) {
        for (let k = 1; k < NOS; k++) {
          const p = f.nos[k - 1]
          const n = f.nos[k]
          const dx = n.x - p.x
          const dy = n.y - p.y
          const dz = n.z - p.z
          const e = 1 - f.tam / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5)
          const j = k === 1 ? 1 : 0.5
          if (k > 1) {
            p.x += dx * e * 0.5
            p.y += dy * e * 0.5
            p.z += dz * e * 0.5
          }
          n.x -= dx * e * j
          n.y -= dy * e * j
          n.z -= dz * e * j
        }
      }
      for (let k = 1; k < NOS; k++) {
        const n = f.nos[k]
        const hx = cabH.elements[12]
        const hy = cabH.elements[13]
        const hz = cabH.elements[14]
        const dy = n.y - hy
        const dr = Math.sqrt((n.x - hx) ** 2 + dy * dy + (n.z - hz) ** 2)
        centro(n.y)

        if (n.y > 0.55) {
          const frente = (n.x - EX) * sr + (n.z - EZ) * co + 0.02
          if (frente > 0) {
            n.x -= sr * frente * 0.5
            n.z -= co * frente * 0.5
          }
        }
        if (dr < 0.062) {
          const q = 0.062 / (dr || 1e-4)
          n.x = hx + (n.x - hx) * q
          n.y = hy + dy * q
          n.z = hz + (n.z - hz) * q
        } else if (n.y < 0.85 && n.y > 0.2) {
          const rx = n.x - EX
          const rz = n.z - EZ
          const rr = Math.sqrt(rx * rx + rz * rz)
          const al = doManto(Math.atan2(rx, rz), n.y)
          if (rr < al) {
            const q = al / (rr || 1e-4)
            n.x = EX + rx * q
            n.z = EZ + rz * q
          }
        }
      }
    }
  }

  const pesos = Array.from({ length: FINO }, (_, i) => {
    const w = [0, 0, 0, 0]
    quatro(i / FINO, w)
    return w
  })
  const volteio = Array.from({ length: LADOS }, (_, l) => [
    Math.cos((l / LADOS) * Math.PI * 2),
    Math.sin((l / LADOS) * Math.PI * 2),
  ])
  const FD = Array.from({ length: FIOS }, () => new Float32Array((DENSO + 1) * 3))
  const CD = new Float32Array((DENSO + 1) * 3)
  const BD = new Float32Array((DENSO + 1) * 3)
  const LD = new Float32Array((DENSO + 1) * 3)
  const OP = new V3()
  const OB = new V3()
  const OL = new V3()
  const OT = new V3()
  const QV = new V3()
  const QA = new V3()
  const QC = new V3()
  let relogio = 0
  let rumoC = 0

  const desenhaEixo = (plana: number) => {
    const sf = Math.sin(plana * 0.85)
    const cf = Math.cos(plana * 0.85)
    const atraso = Math.atan2(Math.sin(rumoC - giraG.rotation.y), Math.cos(rumoC - giraG.rotation.y))
    CD.fill(0)
    for (let g = 0; g < FIOS; g++) {
      const n = fios[g].nos
      const D = FD[g]
      for (let q = 0, i = 0; q <= DENSO; q++) {
        const k = Math.min(NOS - 2, Math.floor(q / FINO))
        const W = q === DENSO ? null : pesos[q % FINO]
        const p0 = n[Math.max(0, k - 1)]
        const p1 = n[k]
        const p2 = n[k + 1]
        const p3 = n[Math.min(NOS - 1, k + 2)]
        for (const e of ["x", "y", "z"] as const) {
          D[i] = W ? p0[e] * W[0] + p1[e] * W[1] + p2[e] * W[2] + p3[e] * W[3] : p2[e]
          CD[i] += D[i] / FIOS
          i++
        }
      }
    }
    for (let q = 0; q <= DENSO; q++) {
      const i = q * 3
      const a = Math.max(0, q - 1) * 3
      const b = Math.min(DENSO, q + 1) * 3
      OT.set(CD[b] - CD[a], CD[b + 1] - CD[a + 1], CD[b + 2] - CD[a + 2]).normalize()
      const an = giraG.rotation.y + atraso * suave((q / DENSO) * 1.6)
      const rx = CD[i] - (centro(CD[i + 1]), EX)
      const rz = CD[i + 2] - EZ
      const rr = Math.hypot(rx, rz) || 1
      OB.set(-cf * Math.sin(an) * 0.75 + (rx / rr) * 0.25, 0.8 + sf * 0.75, -cf * Math.cos(an) * 0.75 + (rz / rr) * 0.25)
      OB.addScaledVector(OT, -OB.dot(OT)).normalize()
      OL.crossVectors(OT, OB)
      OB.toArray(BD, i)
      OL.toArray(LD, i)
    }
  }

  const naFolha = (u: number, s: number) => {
    const q = limita(s) * DENSO
    const k = Math.min(DENSO - 1, Math.floor(q))
    const f = q - k
    const i = k * 3
    const gx = (limita(u, -1, 1) * 0.5 + 0.5) * (FIOS - 1)
    const g = Math.min(FIOS - 2, Math.floor(gx))
    quatro(gx - g, wb)
    let x = 0
    let y = 0
    let z = 0
    for (let a = 0; a < 4; a++) {
      const D = FD[limita(g + a - 1, 0, FIOS - 1)]
      const w = wb[a]
      x += w * (D[i] + (D[i + 3] - D[i]) * f)
      y += w * (D[i + 1] + (D[i + 4] - D[i + 1]) * f)
      z += w * (D[i + 2] + (D[i + 5] - D[i + 2]) * f)
    }
    OB.set(BD[i] + (BD[i + 3] - BD[i]) * f, BD[i + 1] + (BD[i + 4] - BD[i + 1]) * f, BD[i + 2] + (BD[i + 5] - BD[i + 2]) * f)
    OL.set(LD[i] + (LD[i + 3] - LD[i]) * f, LD[i + 1] + (LD[i + 4] - LD[i + 1]) * f, LD[i + 2] + (LD[i + 5] - LD[i + 2]) * f)

    const j = 0.88 * suave(s * 4)
    const w = u * curva9(LARGO, s)
    OP.set(
      mix(x, CD[i] + (CD[i + 3] - CD[i]) * f + OL.x * w, j),
      mix(y, CD[i + 1] + (CD[i + 4] - CD[i + 1]) * f + OL.y * w, j),
      mix(z, CD[i + 2] + (CD[i + 5] - CD[i + 2]) * f + OL.z * w, j),
    )
  }

  const sobreManto = (p: THREE.Vector3, folga: number) => {
    if (p.y > 0.84 || p.y < 0.2) {
      return
    }
    centro(p.y)
    const rx = p.x - EX
    const rz = p.z - EZ
    const rr = Math.sqrt(rx * rx + rz * rz)
    const al = doManto(Math.atan2(rx, rz), p.y) + folga
    if (rr < al) {
      const q = al / (rr || 1e-4)
      p.x = EX + rx * q
      p.z = EZ + rz * q
    }
  }

  const OC = new V3()
  const arco = (de: THREE.Vector3, ate: THREE.Vector3, desce: THREE.Vector3, e: number, k: number) => {
    const l = de.distanceTo(ate) * k
    const a = (1 - e) * (1 - e)
    const b = 2 * e * (1 - e)
    const c = e * e
    OC.set(
      de.x * a + (ate.x - desce.x * l) * b + ate.x * c,
      de.y * a + (ate.y - desce.y * l) * b + ate.y * c,
      de.z * a + (ate.z - desce.z * l) * b + ate.z * c,
    )
  }

  const SAI = 0.21

  const desenhaCorpo = () => {
    let i = 0
    for (let j = 0; j <= CV; j++) {
      const v = j / CV
      const fecha = Math.sqrt(Math.max(0, 1 - v * v * v))
      for (let c = 0; c < CU; c++) {
        const { u, h, comp } = anelU[c]
        const s = v * comp
        naFolha(u, Math.max(s, SAI))
        const sulco = 1 + 0.3 * (Math.abs(Math.sin(u * 5.2 + s * 2.4 + 0.4)) - 0.6) * suave(s * 5)
        const al = curva9(ALTO, s) * fecha * (h > 0 ? h * sulco * 0.8 : h * 0.4)
        OP.addScaledVector(OB, al)
        sobreManto(OP, -0.006 + Math.max(0, al) * 0.8)
        if (s < SAI) {
          const e = s / SAI
          const a = u * 1.5
          const k = h > 0 ? 1 : 0.8
          QV.set(Math.sin(a) * 0.93, 0.36 - 0.5 * Math.abs(u), -Math.cos(a) * 0.93)
          QV.set(QV.x * 0.0515 * k, QV.y * 0.0605 * k, QV.z * 0.0535 * k).applyMatrix4(cabH)
          OT.crossVectors(OB, OL)
          arco(QV, OP, OT, e, 0.5)
          OP.copy(OC)
        }
        MP[i++] = OP.x
        MP[i++] = OP.y
        MP[i++] = OP.z
      }
    }
    mg.attributes.position.needsUpdate = true
    normais(mg)
  }

  const PX = Array.from({ length: ANEIS }, () => new V3())
  const PB = Array.from({ length: ANEIS }, () => new V3())

  const desenhaMechas = (forca: number) => {
    let i = 0
    for (const f of mechas) {
      for (let q = COROA; q < ANEIS; q++) {
        const v = (q - COROA) / (DESCE - 1)
        const s = SAI + v * (Math.min(1, f.comp) - SAI)
        const resto = Math.max(0, f.comp - 1) * v
        const on = v * 5.6 - relogio * (f.solto ? 2.6 : 1.7) + f.fase
        const g = f.giro * suave(v * 1.5) * (1 + (f.solto ? 1.6 : 0.5) * Math.min(1.2, forca) * v)
        const u = f.u * (1 - 0.12 * v)
        naFolha(u, s)
        const al = curva9(ALTO, s) * Math.sqrt(Math.max(0, 1 - u * u)) * 0.95 * (1 - v * v * v * 0.6) + f.sobe
        OP.addScaledVector(OB, al + Math.cos(on * 0.8) * g * 0.5 + 0.012 * v * v * v).addScaledVector(
          OL,
          Math.sin(on) * g + u * 0.014 * v * v * v,
        )
        if (resto) {
          OP.addScaledVector(
            QV.copy(PX[q - 1])
              .sub(PX[q - 2])
              .normalize(),
            resto * 0.3,
          )
        }
        sobreManto(OP, al * 0.85)
        PX[q].copy(OP)
        PB[q].copy(OB)
      }

      const sai = 0.36 + 0.2 * Math.abs(f.u)
      for (let q = 0; q < COROA; q++) {
        const e = q / COROA
        const w = faixa(e, 0.3, 1.12)
        QV.copy(f.nasce).lerp(f.chega, e).normalize()
        const g = 1.03 + 0.03 * suave(e * 2.6) + f.sobe * 2
        PX[q].set(QV.x * 0.0515 * g, QV.y * 0.0605 * g + 0.002, QV.z * 0.0535 * g - 0.0015).applyMatrix4(cabH)
        if (q === 0) {
          QC.copy(PX[COROA + 1])
            .sub(PX[COROA])
            .normalize()
        }
        if (e > sai) {
          arco(QA, PX[COROA], QC, (e - sai) / (1 - sai), 0.5)
          PX[q].lerp(OC, faixa(e, sai, 0.7))
        } else {
          QA.copy(PX[q])
        }
        PB[q].copy(QV).transformDirection(cabH).lerp(PB[COROA], w).normalize()
      }
      for (let q = 0; q < ANEIS; q++) {
        const a = PX[Math.max(0, q - 1)]
        const b = PX[Math.min(ANEIS - 1, q + 1)]
        const P = PX[q]
        const v = (q - COROA) / (DESCE - 1)
        OT.copy(b).sub(a).normalize()
        OL.crossVectors(OT, PB[q]).normalize()
        OB.crossVectors(OL, OT)
        const w =
          f.larg *
            (q < COROA
              ? mix(0.22, 0.92, suave(q / COROA))
              : mix(0.92, 1, suave(v * 4)) * Math.pow(1 - suave((v - 0.3) / 0.7), 0.62)) +
          0.00025
        const fino = limita((w - 0.0015) / 0.012, 0.02, 0.8)
        for (let l = 0; l < LADOS; l++, i += 3) {
          const c = volteio[l][0]
          const e = volteio[l][1]
          const cw = c * w
          const ew = e * 0.42 * w
          const cn = c * 0.55 * fino
          const en = e * fino
          HP[i] = P.x + OL.x * cw + OB.x * ew
          HP[i + 1] = P.y + OL.y * cw + OB.y * ew
          HP[i + 2] = P.z + OL.z * cw + OB.z * ew
          HN[i] = OL.x * cn + OB.x * en
          HN[i + 1] = OL.y * cn + OB.y * en
          HN[i + 2] = OL.z * cn + OB.z * en
        }
      }
    }
    cg.attributes.position.needsUpdate = cg.attributes.normal.needsUpdate = true
  }

  const mao = new THREE.Group()
  const leva = new THREE.Group()
  const fenda = new THREE.Group()
  const braco = new THREE.Group()
  corpo.add(mao, fenda, braco)
  mao.add(leva)

  {
    const palma = poe(mao, new THREE.SphereGeometry(1, 14, 10), pele)
    palma.scale.set(0.0125, 0.0185, 0.0185)
    palma.position.set(0.002, 0.008, 0)
    const dedo = new THREE.CapsuleGeometry(0.0043, 0.019, 4, 8)
    for (let k = 0; k < 4; k++) {
      const e = poe(mao, dedo, pele)
      e.position.set(0.0095, -0.0125 - (k === 1 || k === 2 ? 0.003 : 0), -0.0135 + k * 0.009)
      e.rotation.set(0.05 * (1.5 - k), 0, -0.1)
    }
    const pol = poe(mao, dedo, pele)
    pol.position.set(-0.0065, -0.008, 0.012)
    pol.rotation.set(-0.4, 0, 0.12)
    const escuroF = tinta("#16304f", "#0b1a30")
    const corte = poe(fenda, new THREE.SphereGeometry(1, 20, 14), escuroF, false)
    corte.scale.set(0.021, 0.056, 0.0045)
    const viva = new THREE.Mesh(fica(new THREE.TorusGeometry(1, 0.13, 8, 30)), capuzM)
    viva.scale.set(0.0225, 0.058, 0.024)
    viva.frustumCulled = false
    fenda.add(viva)
    poe(
      braco,
      torno([
        [0, 0],
        [0.0215, 0.02],
        [0.0205, 0.5],
        [0.0185, 0.9],
        [0, 0.93],
      ]),
      vestidoM,
    )
    poe(
      braco,
      torno([
        [0.0185, 0.8],
        [0.0225, 0.815],
        [0.0225, 0.915],
        [0.0175, 0.93],
      ]),
      barraM,
      false,
    )
  }

  {
    const papelM = tinta("#fbf3df", "#c3b29a")
    const cera = tinta("#e0524a", "#8a1622")
    const e = poe(leva, new THREE.BoxGeometry(0.006, 0.074, 0.112), papelM)
    e.position.y = -0.04
    leva.position.z = -0.012
    const v = new THREE.Shape()
    v.moveTo(-0.056, 0.037)
    v.lineTo(0, -0.008)
    v.lineTo(0.056, 0.037)
    v.closePath()
    const ab = poe(
      leva,
      new THREE.ExtrudeGeometry(v, { depth: 0.0025, bevelEnabled: false }).rotateY(Math.PI / 2),
      tinta("#efe2c8", "#b09c84"),
      false,
    )
    ab.position.set(0.003, -0.04, 0)
    const lacre = poe(leva, new THREE.CylinderGeometry(0.0095, 0.0095, 0.004, 14).rotateZ(Math.PI / 2), cera, false)
    lacre.position.set(0.0065, -0.046, 0)
  }

  const aceno = new THREE.Group()
  const partes = [
    poe(
      aceno,
      torno([
        [0, 0],
        [0.031, 0.01],
        [0.034, 0.45],
        [0.027, 0.95],
        [0, 1],
      ]),
      capaM,
    ),
    poe(
      aceno,
      torno([
        [0, 0],
        [0.021, 0.02],
        [0.02, 0.6],
        [0.0175, 0.97],
        [0, 1],
      ]),
      vestidoM,
    ),
  ]
  const palmaA = new THREE.Group()
  aceno.add(palmaA)
  corpo.add(aceno)
  aceno.visible = false

  {
    const q = poe(palmaA, new THREE.SphereGeometry(1, 14, 10), pele)
    q.scale.set(0.0145, 0.018, 0.0075)
    q.position.y = 0.014
    const dedo = new THREE.CapsuleGeometry(0.0036, 0.017, 4, 8)
    for (let k = 0; k < 4; k++) {
      const e = poe(palmaA, dedo, pele)
      e.position.set(-0.0102 + k * 0.0068, 0.039 - Math.abs(k - 1.4) * 0.0022, 0)
      e.rotation.z = 0.17 - k * 0.12
    }
    const p = poe(palmaA, dedo, pele)
    p.position.set(-0.0185, 0.015, 0.002)
    p.rotation.z = 0.85
  }

  const omb = new V3(0.05, 0.782, 0.012)
  const cot = new V3()
  const pul = new V3()
  const eixoY = new V3(0, 1, 0)
  const dir = new V3()

  const estica = (q: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => {
    dir.copy(b).sub(a)
    const l = dir.length()
    q.position.copy(a)
    q.scale.set(1, l, 1)
    q.quaternion.setFromUnitVectors(eixoY, dir.divideScalar(l || 1))
  }

  let primeira = true
  let rumoA = 0
  let inclinaC = -1

  return {
    o: raiz,
    alfa: uAlfa,
    some: uSome,
    breu: uBreu,
    mao: palmaA,

    move: (o: {
      passo: number
      anda: number
      plana: number
      rumo: number
      inclina: number
      t: number
      dt: number
      wx: number
      wz: number
      forca: number
      aceno?: number
      curva?: number
      senta?: number
      olha?: number
    }) => {
      const { t, plana, anda } = o
      const p = pernas.map((q, i) => perna(o.passo + i * Math.PI, anda, plana, q.s))

      const us = o.senta ?? 0
      if (us) {
        for (const q of p) {
          const h = mix(0.436, ASSENTO, us)
          const f = COXA * us
          const D = Math.min(COXA + CANELA - 0.0005, Math.hypot(h, f))
          const k = faixa(us, 0, 0.12)
          const jo = Math.PI - Math.acos(limita((COXA * COXA + CANELA * CANELA - D * D) / (2 * COXA * CANELA), -1, 1))
          const qd = Math.atan2(f, h) + Math.acos(limita((COXA * COXA + D * D - CANELA * CANELA) / (2 * COXA * D), -1, 1))
          q.quadril = mix(q.quadril, qd, k)
          q.joelho = mix(q.joelho, jo, k)
          q.pe *= 1 - k
          q.baixo = mix(q.baixo, -h - 0.034, k)
        }
      }
      const bacia = mix(-Math.min(p[0].baixo, p[1].baixo), BACIA, plana)
      const ginga = 0.011 * Math.cos(o.passo - 0.9) * anda * (1 - plana)
      pernas.forEach((q, i) => {
        q.quadril.position.set(q.s * 0.034 + ginga * 0.7, bacia, 0)
        q.quadril.rotation.set(-p[i].quadril, 0, -q.s * 0.02 - ginga * 1.5)
        q.joelho.rotation.x = p[i].joelho
        q.pe.rotation.set(p[i].quadril - p[i].joelho - p[i].pe, q.s * 0.1, 0)
      })
      corpo.position.set(ginga, bacia - BACIA, 0)
      corpo.rotation.set(0.035 * anda + 0.5 * Math.max(0, anda - 1), 0.05 * Math.sin(o.passo) * anda, ginga * 1.2)
      cabeca.rotation.set(-0.03 * anda + plana * -0.62, -0.05 * Math.sin(o.passo) * anda, -ginga * 1.5)

      const cv = 0.68 * (o.curva ?? 0) + 0.42 * Math.sin(Math.PI * us)
      if (cv) {
        corpo.rotation.x += cv
        corpo.position.y += BACIA * (1 - Math.cos(cv))
        corpo.position.z = -BACIA * Math.sin(cv)
        cabeca.rotation.x += 0.32 * cv
      }
      if (o.olha) {
        cabeca.rotation.y -= 0.62 * o.olha
        cabeca.rotation.x += 0.16 * o.olha
      }
      const ac = o.aceno ?? 0
      aceno.visible = ac > 0.03
      if (aceno.visible) {
        const u = suave(ac)
        const onda = Math.sin(t * 7.2) * faixa(ac, 0.7, 1)
        cot.set(mix(0.07, 0.137, u), mix(0.66, 0.712, u), mix(0.03, 0.062, u))
        pul.set(mix(0.075, 0.168 + 0.03 * onda, u), mix(0.6, 0.86 - 0.006 * onda * onda, u), mix(0.06, 0.088, u))
        estica(partes[0], omb, cot)
        estica(partes[1], cot, pul)
        palmaA.position.copy(pul)
        palmaA.rotation.set(-0.08, 0.12, -0.1 - 0.3 * onda)
        palmaA.scale.setScalar(mix(0.4, 1.12, u))
        cabeca.rotation.z -= 0.09 * u
        cabeca.rotation.x -= 0.05 * u
      }
      giraG.rotation.set(plana * 0.85, o.rumo, o.inclina, "YXZ")
      raiz.updateMatrixWorld(true)
      cabI.copy(raiz.matrixWorld).invert()
      M.copy(cabI).multiply(corpo.matrixWorld)
      cabH.copy(cabI).multiply(cabeca.matrixWorld)
      const k = primeira ? 1 : 1 - Math.exp(-o.dt * 4)
      wx += (o.wx - wx) * k
      wz += (o.wz - wz) * k
      if (primeira) {
        fios.forEach((f) =>
          f.nos.forEach((n, i) => {
            n.applyAxisAngle(new V3(0, 1, 0), o.rumo + Math.PI)
            f.ant[i].copy(n)
          }),
        )
        for (let i = 0; i < 260; i++) {
          passoFisico(1, 0.3)
        }
      }
      primeira = false
      sobra = Math.min(0.05, sobra + o.dt)
      while (sobra >= 1 / 90) {
        passoFisico(t, o.forca)
        sobra -= 1 / 90
      }
      relogio += o.dt
      rumoC = o.dt ? rumoC + Math.atan2(Math.sin(o.rumo - rumoC), Math.cos(o.rumo - rumoC)) * (1 - Math.exp(-o.dt * 6)) : o.rumo
      desenhaEixo(plana)
      desenhaCorpo()
      desenhaMechas(o.forca)

      const c = Math.cos(o.rumo)
      const s = Math.sin(o.rumo)
      const lx = wx * c - wz * s
      const lz = wx * s + wz * c
      const dg = Math.atan2(Math.sin(o.rumo - rumoA), Math.cos(o.rumo - rumoA))
      rumoA = o.rumo
      medePernas()
      const b = {
        t,
        dt: Math.min(0.05, o.dt),
        wx: lx,
        wz: lz + 1.5 * Math.sin(cv),
        forca: o.forca,
        giro: dg,
        senta: faixa(us, 0.45, 0.95),
        banco: BACIA - bacia + ASSENTO,
      }
      veste(saia, b)
      veste(barra, { ...b, sob: saia })
      veste(capa, { ...b, sobre: saia })
      {
        const y = 0.492
        const a = -1.42
        const bl = capa.bal[Math.round(limita((capa.y0[0] - y) / (capa.y0[0] - capa.y0[capa.V])) * capa.V)]
        const R0 = amostra(capa, a, y)
        const la = Math.max(R0, ...[-0.38, -0.2, 0.2, 0.38].map((da) => amostra(capa, a + da, y - 0.02) * Math.cos(da)))
        const R1 = Math.max(R0 + 0.014, la + 0.017 + 0.008 * faixa(anda, 0.9, 1.3))
        const va = Math.sin(o.passo) * 0.02 * anda
        const b2 = capa.bal[Math.round(limita((capa.y0[0] - y + 0.08) / (capa.y0[0] - capa.y0[capa.V])) * capa.V)]
        const cai =
          Math.max(
            ...[-0.5, -0.3, 0, 0.3, 0.5].map(
              (da) => amostra(capa, a + da, y - 0.08) * Math.cos(da) + (b2.x - bl.x) * Math.sin(a) + (b2.z - bl.z) * Math.cos(a),
            ),
          ) +
          0.02 +
          0.014 * faixa(anda, 0.9, 1.3) -
          R1
        const alvo = limita(Math.atan2(cai, 0.08), 0.06, 0.9)
        inclinaC = o.dt && inclinaC >= 0 ? inclinaC + (alvo - inclinaC) * (1 - Math.exp(-o.dt * 12)) : alvo
        mao.position.set(bl.x + Math.sin(a) * R1, y, bl.z + Math.cos(a) * R1 * capa.achata + va)
        mao.rotation.y = Math.PI + 0.12
        leva.rotation.set(-0.28 + va * 6 + plana * 0.5, 0, inclinaC + 0.03 * Math.sin(t * 1.3))

        const yf = 0.632
        const bf = capa.bal[Math.round(limita((capa.y0[0] - yf) / (capa.y0[0] - capa.y0[capa.V])) * capa.V)]
        const af = a + 0.06
        const Rf = amostra(capa, af, yf)
        const Rb = amostra(capa, af, yf - 0.05)
        const Rc = amostra(capa, af, yf + 0.05)
        const sf = Math.sin(af)
        const cf = Math.cos(af) * capa.achata
        fenda.position.set(bf.x + sf * (Rf + 0.0015), yf, bf.z + cf * (Rf + 0.0015))
        fenda.rotation.set(0, 0, 0)
        fenda.rotation.order = "YXZ"
        fenda.rotation.y = af
        fenda.rotation.x = -Math.atan2(Rb - Rc, 0.1)
        cot.set(bf.x + sf * (Rf - 0.012), yf + 0.012, bf.z + cf * (Rf - 0.012))
        pul.set(mao.position.x, mao.position.y + 0.012, mao.position.z)
        estica(braco, cot, pul)
      }
      medeManto()
    },
  }
}
