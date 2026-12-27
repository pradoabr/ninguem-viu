import * as THREE from "three"
import { giro, lugar } from "../../caminho/trilho"
import type { Crescimento } from "./crescimento"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import type { Totens } from "../mundos/kant/totens"
import type { Lugar, Punhado } from "../tipos"
import { COMUM, NASCE_V, VIDA_V } from "../../pintura/shaders"
import { limita, mix } from "../../util/conta"

export function montaFerramentas(cenario: Base & Terreno & Materiais & Totens & Plantio & Crescimento) {
  const { passeio, porta, calmo, relevo, lixo, bordas, pinta, uniformes, paraJuntar, matriz, punhado, brota } = cenario
  passeio.lugares = []
  const fazLugar = (g: THREE.Group, de: number, ate: number): Lugar => ({
    g,
    de,
    ate,
    pecas: [],
    meus: new Set(),
    pronto: false,
    livre: de <= porta + 12,
    cedo: 1e9,
  })

  const lugarNovo = (de: number, ate: number) => {
    const g = new THREE.Group()
    const lu = fazLugar(g, de, ate)
    g.userData.lugar = lu
    passeio.palco.add(g)
    passeio.lugares.push(lu)
    return g
  }

  const curiosos: { p: THREE.Vector3; vale: () => boolean }[] = []
  const vivos: ((t: number, dt: number) => void)[] = []
  const voltaCurta = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

  const criaVolta = (seg = 5) => {
    let quer = 0
    let k = 0
    return (v1: number, dt: number) => {
      if (v1 < -0.3) {
        quer = 1
      } else if (v1 > 0.3) {
        quer = 0
      }
      k += (quer - k) * (dt ? 1 - Math.exp(-dt * seg) : 1)
      return k
    }
  }

  {
    const antes = passeio.anota
    const porTinta = new Map<string, { q: Punhado; pai: THREE.Object3D }>()
    passeio.anota = false
    for (const pai of paraJuntar) {
      for (const o of pai.children.slice() as THREE.Mesh[]) {
        const fio = o.children[0] as THREE.LineSegments | undefined
        const b = bordas.get(o.geometry)
        if (!o.isMesh || !o.visible || o.children.length !== 1 || !fio?.isLineSegments || !b) {
          continue
        }
        const ch = pai.id + (o.material as THREE.Material).uuid + (fio.material as THREE.Material).uuid
        if (!porTinta.has(ch)) {
          porTinta.set(ch, { q: punhado(o.material as THREE.ShaderMaterial, fio.material as THREE.ShaderMaterial), pai })
        }
        o.updateMatrix()
        porTinta.get(ch)!.q.por(o.geometry, o.matrix, { angulo: Math.min(b.a, 74) })
        pai.remove(o)
      }
    }
    porTinta.forEach(({ q, pai }) => q.fecha(pai))
    passeio.anota = antes
  }

  const saltador = (S: readonly (readonly [number, number])[]) => {
    let feitos = 0
    let desvio = 0
    let antes = -99
    let no: { i: number; x0: number; x1: number; w: number; vai: number } | null = null
    const conta = (x: number) => {
      let n = 0
      while (n < S.length && x > S[n][0]) {
        n++
      }
      return n
    }
    return {
      zera: () => {
        no = null
        desvio = 0
        antes = -99
      },
      anda: (m: number, veloz: number, dt: number) => {
        if (Math.abs(m - antes) > 5) {
          feitos = conta(m)
          desvio = 0
          no = null
        } else if (Math.abs(antes + desvio - m) > 2.6) {
          feitos = conta(m)
          no = null
        }
        const x = Math.abs(m - antes) > 5 ? m : antes + desvio
        antes = m
        let espera = false
        if (!no && dt) {
          if (feitos < S.length && m > S[feitos][0]) {
            no = { i: feitos, x0: x, x1: S[feitos][1], w: 0, vai: 1 }
          } else if (feitos && m < S[feitos - 1][0] - 0.25) {
            no = { i: feitos - 1, x0: x, x1: S[feitos - 1][0], w: 0, vai: -1 }
          }
        }
        const q = no
        if (q) {
          q.w = Math.min(1, q.w + dt * Math.max(1.6, (veloz * 1.25) / Math.max(0.6, Math.abs(q.x1 - q.x0))))
          desvio = mix(q.x0, q.x1, q.w) - m
          if (q.w === 1) {
            feitos += q.vai
            no = null
          }
        } else {
          const y = limita(
            m + desvio * Math.exp(-dt * 2.6),
            feitos ? S[feitos - 1][1] : -1e9,
            feitos < S.length ? S[feitos][0] : 1e9,
          )
          espera = Math.abs(y - m) > 0.04 && Math.abs(y - x) < 0.003
          desvio = y - m
        }
        return { desvio, espera, i: no ? no.i : -1, w: no ? (no.vai > 0 ? no.w : 1 - no.w) : 1 }
      },
    }
  }

  const vive = (t: number, dt: number) => {
    brota(dt)
    for (const f of vivos) {
      f(calmo.matches ? 1 : t, dt)
    }
  }
  const noChao = (d: number, l: number, y = 0) => {
    const p = lugar(d, l, 0)
    p.y = relevo(p.x, p.z) + y
    return p
  }

  const fixa = (d: number, l: number, y: number, ry = 0, e: number | [number, number, number] = 1) => {
    const p = noChao(d, l, y)
    return matriz(p.x, p.y, p.z, giro(d) + ry, e)
  }

  const mole = pinta({ mole: true })
  const moleL = pinta({ mole: true }, true)
  const tinge = (a: string, b: string, m = false) =>
    [pinta({ tinta: [a, b], mole: m }), pinta({ tinta: [a, b], mole: m }, true)] as const
  const escuro = pinta({ escuro: 1 })
  const escuroL = pinta({ escuro: 1 }, true)
  const caixaGeo = (x: number, y: number, z: number) => {
    const g = new THREE.BoxGeometry(x, y, z)
    lixo.push(g)
    return g
  }
  const guardaGeo = <T extends THREE.BufferGeometry>(g: T) => {
    lixo.push(g)
    return g
  }

  const luzM = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: uniformes,
    vertexShader: `
attribute float aD;
  uniform float uTempo,uVento;
  ${VIDA_V} ${NASCE_V} varying float vS;
  varying float vD;
  varying vec3 vW;
  void main() {
    vS=aD;
    vec4 w=modelMatrix*vec4(position,1.);
    vW=w.xyz;
    \n#ifdef GENTE\n w.xyz=vive(w.xyz);
    \n#endif\n vK=nasce();
    w.y-=(1.-vK)*aN.y;
    vec4 v=viewMatrix*w;
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
${COMUM} uniform float uPerto;
  varying float vS;
  varying float vD;
  varying vec3 vW;
  void main() {
    float k=vS>0.?1.-smoothstep(vS-2.5,vS,uD):smoothstep(-vS-3.,-vS,uD);
    vec3 c=mix(mix(uSombra,uTraco,.35),mix(vec3(1.,.80,.44),vec3(1.,.93,.72),rd(vW.xy*.2+vW.z*.1).x),k);
    float f=pow(smoothstep(14.,uPerto,vD),.9);
    c=mix(c,ceuBase(gl_FragCoord.xy),f*(1.-.45*k));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.06),1.);
  }
`,
  })

  lixo.push(luzM)
  return {
    fazLugar,
    lugarNovo,
    curiosos,
    vivos,
    voltaCurta,
    criaVolta,
    saltador,
    vive,
    noChao,
    fixa,
    mole,
    moleL,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    luzM,
  }
}

export type Ferramentas = ReturnType<typeof montaFerramentas>
