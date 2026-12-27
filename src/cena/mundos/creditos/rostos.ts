import * as THREE from "three"
import type { Punhado } from "../../tipos"
import * as creditos from "../../../pensadores/creditos"
import { PENSA_D, PENSA_G, eixoP, giro, nosPensa } from "../../../caminho/trilho"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"
import type { Totens } from "../kant/totens"
import { PINTOR, misto2 } from "../../../pintura/emblemas"
import { COMUM } from "../../../pintura/shaders"
import { faixa, limita, mix, suave } from "../../../util/conta"

export function* montaRostos(
  cenario: Base & Terreno & Materiais & Pecas & Totens & Plantio & Crescimento & Ferramentas & Letreiros & LuzDosCreditos,
) {
  const {
    passeio,
    relevo,
    lixo,
    calmo,
    uniformes,
    extruda,
    emPe0,
    matriz,
    punhado,
    lugarNovo,
    guardaGeo,
    tinge,
    caixaGeo,
    vivos,
    lateS,
    luzB2,
  } = cenario

  const g = lugarNovo(286, 366)
  const noP = (v: number, l: number, y = 0) => {
    const p = nosPensa(v, l, 0)
    p.y = Math.max(0, relevo(p.x, p.z)) + y
    return p
  }
  const giroP = (v: number) => giro(PENSA_D) + eixoP(v).t

  const quanto = [...creditos.QUEM.map(() => 0), 0]
  const malhas: THREE.Mesh[] = []
  const esc = emPe0 ? 0.8 : 1
  const pocaG = guardaGeo(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2))

  ;[...creditos.QUEM, "vago"].forEach((id, i) => {
    const vago9 = i === creditos.QUEM.length
    const [clara, escura] = vago9 ? ["#f3cf86", "#9a5f2c"] : PINTOR(id).cor
    const v0 = vago9 ? 267 : creditos.ROSTO_V + 25 * i
    const uC1 = { value: new THREE.Color(clara) }
    const uC2 = { value: new THREE.Color(escura) }
    const uSobe = { value: 0 }
    const uQual = { value: i * 0.37 }
    const m = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { ...uniformes, uC1, uC2, uSobe, uQual },
      vertexShader: `
attribute float aS,aC;
  varying vec3 vN,vL,vP,vW;
  varying float vS,vD,vC;
  void main() {
    vP=position;
    vL=normal;
    vS=aS;
    vC=aC;
    vN=normalize(mat3(modelMatrix)*normal);
    vec4 w=modelMatrix*vec4(position,1.);
    vW=w.xyz;
    vec4 v=viewMatrix*w;
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} uniform vec3 uC1,uC2;
  uniform float uPerto,uSobe,uQual;
  varying vec3 vN,vL,vP,vW;
  varying float vS,vD,vC;
  void main() {
    vec3 n=normalize(vN), o=normalize(vL);
    vec2 q=vec2(vP.x+vP.z*.7,vP.y);
    vec4 m=rd(q*.34+uQual), k=rd(q*1.1+uQual*2.), h=rd(q*3.7);
    float bo=(m.x-.5)*.20+(k.y-.5)*.10+(h.x-.5)*.03, f=uSobe*1.34-.12-(vP.y+bo), pe=vP.y-.075+bo*.8;
    if(f<0.||pe<0.) discard;
    float l=dot(o,normalize(vec3(.62,.42,.66)))*.5+.5, s=vS*2.-1.;
    float pg=smoothstep(.42,.86,vC+(k.w-.5)*.16+(h.y-.5)*.10);
    float z=(.02+1.02*smoothstep(.22,.96,l)-.46*pg-.30*max(s,0.)+.24*(m.y-.5)+.15*(k.x-.5)+.05*(h.y-.5))*3.6, fz=fract(z), t=(floor(z)+smoothstep(.22,.78,fz))/3.6;
    vec3 claro=mix(mix(uC1,vec3(1.,.96,.88),.66),uC1,.7*pg), meio=mix(uC1,uC2,.20+.34*pg), fundo=mix(uC2,uC1,.10);
    vec3 c=mix(fundo,meio,smoothstep(-.02,.42,t));
    c=mix(c,claro,smoothstep(.40,.88,t));
    c*=1.-.07*smoothstep(.12,0.,abs(fz-.22));
    float su=s+(k.w-.5)*.10+(h.z-.5)*.16;
    c=mix(c,mix(meio,fundo,.55),.62*smoothstep(.10,.24,su));
    c=mix(c,fundo*.86,.72*smoothstep(.34,.52,su));
    c=mix(c,mix(claro,vec3(1.),.25),.45*smoothstep(.08,.5,-s)*smoothstep(.35,.7,t));
    float be=abs(dot(n,normalize(cameraPosition-vW)));
    c=mix(c,fundo*.7,.75*(1.-smoothstep(.10,.30,be+(k.z-.5)*.2)));
    c=mix(c,mix(uC2,uC1,.25),.6*(1.-smoothstep(0.,.045,f))*step(uSobe,.995));
    c=mix(c,mix(uC1,uB,.55),.7*(1.-smoothstep(0.,.14,pe)));
    c=mix(c,ceuBase(gl_FragCoord.xy),.92*pow(smoothstep(16.,uPerto,vD),.9));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.08),.6);
  }
`,
    })
    lixo.push(m)
    const p = noP(v0, creditos.ladoR(i, emPe0), -0.42)
    const o = new THREE.Mesh(new THREE.BufferGeometry(), m)
    o.position.copy(p)
    o.rotation.y = giroP(v0) + (emPe0 ? (creditos.ladoR(i, true) > 0 ? -0.4 : 0.3) : 0.42)
    o.visible = false
    o.userData.id = id
    g.add(o)
    malhas.push(o)
    if (vago9) {
      const q = guardaGeo(new THREE.TorusGeometry(1, 0.1, 22, 110))
      const a = q.attributes.position as THREE.BufferAttribute
      const S = new Float32Array(a.count)
      const C = new Float32Array(a.count)
      for (let k = 0; k < a.count; k++) {
        const x = a.getX(k)
        const y = a.getY(k)
        const r = Math.hypot(x, y) || 1
        const an = Math.atan2(y, x)
        const f = 1 + 0.028 * Math.cos(an * 26) * faixa(r, 1.02, 1.1)
        const topo = 0.13 * Math.exp(-(((an - Math.PI / 2) / 0.2) ** 2)) * faixa(r, 1, 1.1)
        a.setXYZ(k, x * (f + topo) * 0.36, 0.5 + y * (f + topo) * 0.5, a.getZ(k) * 0.62)
        S[k] = 0.5 + 0.22 * (1 - faixa(Math.abs(r - 0.97), 0, 0.035))
        C[k] = 0
      }
      q.setAttribute("aS", new THREE.BufferAttribute(S, 1))
      q.setAttribute("aC", new THREE.BufferAttribute(C, 1))
      q.computeVertexNormals()
      o.geometry = q
      o.scale.setScalar(5 * esc)
      o.userData.pronto = true
    }
    const poca = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...uniformes, uC1, uC2, uSobe, uQual },
      vertexShader: `
varying vec2 vU;
  varying float vD;
  void main() {
    vU=position.xz;
    vec4 v=modelViewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} uniform vec3 uC1,uC2;
  uniform float uPerto,uSobe,uQual;
  varying vec2 vU;
  varying float vD;
  void main() {
    float r=length(vU)+(rd(vU*.34+uQual).x-.5)*.75+(rd(vU*1.2+uQual).y-.5)*.24, b=.80*smoothstep(0.,.55,uSobe);
    if(r>b||b<.01) discard;
    float beira=smoothstep(b-.14,b-.01,r);
    vec3 c=mix(mix(uC1,uB,.30),mix(uC1,uC2,.45),beira*.8+(rd(vU*.8+uQual).z-.5)*.5);
    c=mix(c,ceuBase(gl_FragCoord.xy),.9*pow(smoothstep(16.,uPerto,vD),.9));
    gl_FragColor=vec4(vira(c),(.50+.3*beira)*smoothstep(b,b-.03,r));
  }
`,
    })
    lixo.push(poca)
    const c = new THREE.Mesh(pocaG, poca)
    c.position.copy(p).setY(p.y + 0.5)
    c.scale.setScalar(4.6 * esc)
    g.add(c)

    const j = new THREE.Group()
    const v1 = v0 + 1.5
    j.position.copy(noP(v1, emPe0 ? (i === 4 || i === 5 ? 8.6 : 4.4) : 7.2))
    j.rotation.y = giroP(v1) - 0.35
    g.add(j)
    const [a1, a2] = [
      punhado(...tinge(clara, escura)),
      punhado(...tinge(misto2(clara, "#fff2d8", 0.6), misto2(clara, escura, 0.5))),
    ]
    const a3 = punhado(...tinge(misto2(clara, escura, 0.55), misto2(escura, "#1b1830", 0.45)))
    const Lu = punhado(luzB2, null)
    const n0 = { n: [0, 0] as [number, number] }
    const cil = (r1: number, r2: number, h: number, l = 18) => guardaGeo(new THREE.CylinderGeometry(r1, r2, h, l))
    const bola = (r: number) => guardaGeo(new THREE.SphereGeometry(r, 18, 14))
    const red = { ...n0, angulo: 90 }
    const tubo = { ...n0, angulo: 60 }
    if (i === 0) {
      for (let k = 0; k < 9; k++) {
        const x = 1.2 + Math.sin(k * 2.3) * 1.5
        const zz = Math.cos(k * 1.7) * 1.3
        const alto = 4 + (k % 4) * 0.7
        for (let w = 0; w < alto / 0.8; w++) {
          a1.por(cil(0.085, 0.095, 0.76, 9), matriz(x + w * 0.03, 0.4 + w * 0.8, zz), tubo)
        }
        for (let w = 0; w < 7; w++) {
          a3.por(
            guardaGeo(new THREE.ConeGeometry(0.075, 0.9, 5)),
            matriz(
              x + 0.1 + Math.cos(w * 2.4) * 0.4,
              alto - 0.3 - w * 0.36,
              zz + Math.sin(w * 2.4) * 0.4,
              w * 2.4,
              [1, 1, 0.3],
              0,
              -1.9,
            ),
            n0,
          )
        }
      }
      a2.por(cil(0.22, 0.32, 1.2, 8), matriz(-1.4, 0.6, 0.8), n0)
      a2.por(caixaGeo(0.95, 0.16, 0.95), matriz(-1.4, 1.26, 0.8), n0)
      Lu.por(caixaGeo(0.5, 0.5, 0.5), matriz(-1.4, 1.6, 0.8), n0)
      for (const [x, zz] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ]) {
        a2.por(caixaGeo(0.12, 0.52, 0.12), matriz(-1.4 + x * 0.33, 1.6, 0.8 + zz * 0.33), n0)
      }
      a3.por(guardaGeo(new THREE.ConeGeometry(0.92, 0.55, 4).rotateY(Math.PI / 4)), matriz(-1.4, 2.12, 0.8), n0)
      a3.por(bola(0.12), matriz(-1.4, 2.46, 0.8), red)
    }
    if (i === 1) {
      for (const [x, zz, h] of [
        [-1.5, 0, 3.6],
        [0.2, -1, 2.2],
      ]) {
        a2.por(caixaGeo(1.2, 0.24, 1.2), matriz(x, 0.12, zz), n0)
        a2.por(cil(0.4, 0.48, h, 14), matriz(x, 0.24 + h / 2, zz), n0)
        if (h > 3) {
          a2.por(cil(0.66, 0.42, 0.26, 18), matriz(x, h + 0.36, zz), tubo)
          a2.por(caixaGeo(1.4, 0.2, 1.4), matriz(x, h + 0.58, zz), n0)
        }
      }
      a2.por(cil(0.4, 0.4, 2, 14), matriz(-0.3, 0.42, 1.5, 0.5, 1, 0, Math.PI / 2), n0)
      a3.por(cil(0.14, 0.3, 2.4, 9), matriz(2.3, 1.2, 0, 0, 1, 0, 0.1), tubo)
      for (let k = 0; k < 9; k++) {
        a1.por(
          bola(0.62),
          matriz(2.2 + Math.cos(k * 2.4) * 0.85, 2.7 + (k % 3) * 0.42, Math.sin(k * 2.4) * 0.75, 0, [1, 0.72, 1]),
          red,
        )
      }
    }
    if (i === 2) {
      for (const [x, zz, h] of [
        [0.6, -0.8, 5],
        [2, 0.2, 4],
        [3.2, -1, 4.6],
      ]) {
        a3.por(cil(0.1, 0.14, 0.6, 7), matriz(x, 0.3, zz), tubo)
        a1.por(
          lateS(
            [
              [0, 0.3],
              [0.5, 0.75],
              [0.52, h * 0.4],
              [0.26, h * 0.78],
              [0, h],
            ],
            16,
          ),
          matriz(x, 0, zz),
          tubo,
        )
      }
      a2.por(caixaGeo(1.7, 0.9, 1.1), matriz(-1.5, 0.45, 0.6), n0)
      a3.por(
        lateS(
          [
            [0, 0],
            [0.3, 0],
            [0.33, 0.22],
            [0.14, 0.36],
            [0.17, 0.44],
            [0, 0.44],
          ],
          20,
        ),
        matriz(-1.7, 0.9, 0.6),
        tubo,
      )
      {
        const s = new THREE.Shape()
        s.moveTo(0, 0)
        s.quadraticCurveTo(0.42, 0.9, 0.12, 1.9)
        s.quadraticCurveTo(-0.3, 1.1, 0, 0)
        a2.por(guardaGeo(extruda(s, 0.03)), matriz(-1.7, 1.2, 0.6, 0.2, 1, 0, -0.35), n0)
      }
    }
    if (i === 3) {
      for (const [x, zz, n1] of [
        [-1.7, 0.7, 7],
        [-0.3, 1.2, 4],
        [0.9, 0.6, 9],
      ] as const) {
        for (let k = 0, y = 0; k < n1; k++) {
          const h = 0.17 + ((k * 7) % 4) * 0.045
          const w = 1.15 - ((k * 5) % 4) * 0.09
          ;[a1, a3, a2][k % 3].por(
            caixaGeo(w, h, 0.8),
            matriz(x + Math.sin(k * 2.1) * 0.08, y + h / 2, zz, Math.sin(k * 3.3) * 0.32),
            n0,
          )
          a2.por(
            caixaGeo(w * 0.94, h * 0.62, 0.8),
            matriz(x + Math.sin(k * 2.1) * 0.08 + 0.05, y + h / 2, zz + 0.03, Math.sin(k * 3.3) * 0.32),
            n0,
          )
          y += h
        }
      }
      a2.por(cil(0.95, 1.12, 3.8, 20), matriz(3.1, 1.9, -1), n0)
      a3.por(guardaGeo(new THREE.ConeGeometry(1.3, 1.4, 20)), matriz(3.1, 4.5, -1), n0)
      Lu.por(caixaGeo(0.36, 0.6, 0.1), matriz(2.95, 2.7, 0.02), n0)
    }
    if (i === 4) {
      a3.por(caixaGeo(1.5, 0.4, 0.9), matriz(0, 0.2, 0), n0)
      a1.por(caixaGeo(1, 2.7, 0.66), matriz(0, 1.7, 0), n0)
      a1.por(caixaGeo(1.4, 1.35, 0.8), matriz(0, 3.6, 0), n0)
      a3.por(guardaGeo(new THREE.ConeGeometry(1.12, 0.7, 4).rotateY(Math.PI / 4)), matriz(0, 4.6, 0, 0, [1, 1, 0.62]), n0)
      Lu.por(cil(0.52, 0.52, 0.06, 32), matriz(0, 3.6, 0.42, 0, 1, Math.PI / 2), tubo)
      a3.por(guardaGeo(new THREE.TorusGeometry(0.54, 0.055, 9, 34)), matriz(0, 3.6, 0.44), red)
      for (let k = 0; k < 12; k++) {
        a3.por(
          caixaGeo(0.035, 0.1, 0.02),
          matriz(Math.sin(k * 0.5236) * 0.43, 3.6 + Math.cos(k * 0.5236) * 0.43, 0.46, 0, 1, 0, -k * 0.5236),
          n0,
        )
      }
      a3.por(caixaGeo(0.05, 0.3, 0.03), matriz(0.1, 3.7, 0.47, 0, 1, 0, -0.8), n0)
      a3.por(caixaGeo(0.035, 0.4, 0.03), matriz(-0.02, 3.78, 0.47, 0, 1, 0, 0.1), n0)
      a3.por(caixaGeo(0.62, 1.7, 0.04), matriz(0, 1.75, 0.33), n0)
      Lu.por(cil(0.2, 0.2, 0.05, 24), matriz(0, 1.4, 0.37, 0, 1, Math.PI / 2), tubo)
      a2.por(caixaGeo(0.03, 1.1, 0.03), matriz(0, 2, 0.36), n0)
      a2.por(cil(0.05, 0.05, 1.9, 8), matriz(1.7, 0.95, 0.5, 0, 1, 0, -0.12), tubo)
      a3.por(guardaGeo(new THREE.TorusGeometry(0.17, 0.05, 8, 20, Math.PI)), matriz(1.98, 1.88, 0.5), red)
    }
    if (i === 5) {
      const M = matriz(-0.4, 0, 0.6, 0.55, 1.3)
      const por = (q: Punhado, r: number, x: number, y: number, zz: number, e: number | [number, number, number] = 1) =>
        q.por(bola(r), M.clone().multiply(matriz(x, y, zz, 0, e)), red)
      por(a1, 0.42, 0.34, 1.12, 0, [1, 1, 0.95])
      por(a2, 0.3, -0.3, 1.02, 0, [1.35, 0.86, 0.85])
      for (const [x, zz] of [
        [0.42, 0.18],
        [0.42, -0.18],
        [-0.52, 0.17],
        [-0.52, -0.17],
      ]) {
        a2.por(cil(0.07, 0.07, 0.95, 9), M.clone().multiply(matriz(x, 0.5, zz)), tubo)
        por(a1, 0.16, x, 0.26, zz)
        por(a2, 0.09, x + 0.05, 0.07, zz, [1.3, 0.7, 1])
      }
      a2.por(cil(0.14, 0.18, 0.5, 12), M.clone().multiply(matriz(0.6, 1.55, 0, 0, 1, 0, -0.3)), tubo)
      por(a2, 0.2, 0.74, 1.84, 0)
      por(a2, 0.11, 1, 1.78, 0, [1.7, 0.72, 0.8])
      por(a3, 0.05, 1.19, 1.8, 0)
      por(a1, 0.25, 0.68, 2.08, 0, [1, 0.9, 1])
      for (const s of [-1, 1]) {
        por(a1, 0.15, 0.62, 1.74, s * 0.23, [0.85, 1.6, 0.6])
        por(a3, 0.03, 0.9, 1.9, s * 0.1)
      }
      a2.por(cil(0.035, 0.05, 0.5, 8), M.clone().multiply(matriz(-0.78, 1.36, 0, 0, 1, 0, 0.5)), tubo)
      por(a1, 0.17, -0.94, 1.66, 0)
      a3.por(cil(0.34, 0.26, 0.2, 20), matriz(1.7, 0.1, 1.2), tubo)
    }
    if (i === 6) {
      const monte = (r: number, h: number, de: number, s0: number) => {
        const nu = 44
        const nv = 16
        const P: number[] = []
        const I: number[] = []
        for (let v = 0; v <= nv; v++) {
          for (let u = 0; u <= nu; u++) {
            const an = (u / nu) * Math.PI * 2
            const y0 = de ? de + 0.1 * Math.sin(an * 5 + s0) + 0.06 * Math.sin(an * 11 + s0 * 2) : 0
            const y = mix(y0, 1, v / nv)
            const q =
              r *
                Math.pow(1 - y, 0.86) *
                (1 + (0.2 * Math.sin(an * 3 + s0 + y * 2.4) + 0.13 * Math.sin(an * 7 + s0 * 3 - y * 4)) * (1 - y * 0.5)) +
              (de ? 0.02 : 0)
            P.push(Math.cos(an) * q, y * h, Math.sin(an) * q)
            if (v < nv && u < nu) {
              const a = v * (nu + 1) + u
              I.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2)
            }
          }
        }
        const g1 = guardaGeo(new THREE.BufferGeometry())
        g1.setAttribute("position", new THREE.Float32BufferAttribute(P, 3))
        g1.setIndex(I)
        g1.computeVertexNormals()
        return g1
      }
      for (const [x, zz, h, r] of [
        [-1.5, -0.4, 2.7, 1.9],
        [0.9, -1.4, 4.5, 2.7],
        [3.3, -0.3, 2.3, 1.7],
      ]) {
        a1.por(monte(r, h, 0, x), matriz(x, -0.05, zz), red)
        a2.por(monte(r, h, 0.62, x), matriz(x, -0.04, zz), red)
      }
      a3.por(cil(0.045, 0.06, 2.6, 8), matriz(-1.9, 1.3, 1.5, 0, 1, 0, 0.14), tubo)
      a3.por(bola(0.11), matriz(-2.08, 2.62, 1.5), red)
    }
    if (i === 7) {
      a2.por(cil(0.95, 0.95, 0.08, 34), matriz(0, 1.5, 0.3), tubo)
      a3.por(cil(0.06, 0.06, 1.45, 10), matriz(0, 0.75, 0.3), tubo)
      a3.por(cil(0.2, 0.52, 0.09, 24), matriz(0, 0.05, 0.3), tubo)
      a1.por(
        lateS(
          [
            [0, 0],
            [0.13, 0],
            [0.2, 0.16],
            [0.22, 0.3],
            [0.18, 0.3],
            [0, 0.26],
          ],
          24,
        ),
        matriz(-0.36, 1.57, 0.55),
        tubo,
      )
      a1.por(cil(0.34, 0.28, 0.04, 26), matriz(-0.36, 1.56, 0.55), tubo)
      a1.por(guardaGeo(new THREE.TorusGeometry(0.09, 0.025, 8, 18)), matriz(-0.15, 1.72, 0.55), red)
      a1.por(caixaGeo(0.56, 0.05, 0.74), matriz(0.34, 1.57, 0.35, -0.4), n0)
      a2.por(caixaGeo(0.5, 0.03, 0.68), matriz(0.34, 1.605, 0.35, -0.4), n0)
      a3.por(cil(0.018, 0.018, 0.5, 6), matriz(0.4, 1.65, 0.4, 0.4, 1, 0, 1.5), tubo)
      a1.por(cil(0.5, 0.5, 0.09, 26), matriz(1.75, 0.95, 0.2), tubo)
      for (let k = 0; k < 4; k++) {
        a3.por(
          cil(0.035, 0.035, 0.95, 7),
          matriz(1.75 + Math.cos(k * 1.57 + 0.8) * 0.36, 0.48, 0.2 + Math.sin(k * 1.57 + 0.8) * 0.36),
          tubo,
        )
      }
      a3.por(
        guardaGeo(new THREE.TorusGeometry(0.46, 0.04, 8, 26, Math.PI * 1.1)),
        matriz(2.16, 1.32, 0.2, Math.PI / 2, [1, 1.35, 1]),
        red,
      )
    }
    for (const q of [a1, a2, a3, Lu]) {
      q.fecha(j)
    }
    vivos.push((_, dt) => {
      if (!g.visible) {
        return
      }
      const longe = PENSA_D + v0 - passeio.posB
      const quer = !passeio.volteiaP ? 0 : 1 - faixa(longe, 27, 33)
      quanto[i] += (quer - quanto[i]) * (dt && !calmo.matches ? 1 - Math.exp(-dt * 1.15) : 1)
      if (Math.abs(quer - quanto[i]) < 0.002) {
        quanto[i] = quer
      }
      uSobe.value = quanto[i]
      j.visible = quanto[i] > 0.02
      j.scale.set(1, Math.max(0.02, suave(faixa(quanto[i], 0.1, 0.95))), 1)
      c.visible = quanto[i] > 0.02
      o.visible = quanto[i] > 0.02 && !!o.userData.pronto
    })
  })

  const seixo = guardaGeo(new THREE.SphereGeometry(0.2, 10, 7).scale(1.2, 0.55, 1))
  const Se = creditos.QUEM.map((id) => {
    const [a, b] = PINTOR(id).cor
    return punhado(...tinge(misto2(a, "#fff2d8", 0.3), b))
  })

  for (let k = 0; k < 208; k++) {
    const v = 9 + k * 1.32
    if (v > PENSA_G - 9) {
      break
    }
    for (const s of [-1, 1]) {
      const q = noP(v + (s > 0 ? 0.5 : 0), s * 2.1, 0.03)
      Se[v > 222 ? (k * 3 + (s > 0 ? 4 : 0)) % 8 : limita(Math.floor((v - 14) / 25), 0, 7)].por(
        seixo,
        matriz(q.x, q.y, q.z, k * 1.3, 0.8 + (k % 3) * 0.2),
        { angulo: 90, n: [0, 0] },
      )
    }
  }
  Se.forEach((q) => q.fecha(g))

  fetch(new URL("./bustos.bin", import.meta.url).href)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
    .then((b) => {
      const tam = new DataView(b).getUint32(0, true)
      const cab = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, tam))) as [string, number, number, number][]
      let p = 4 + tam
      for (const [id, nv, nf, lim] of cab) {
        const o = malhas.find((x) => x.userData.id === id)
        const P = new Float32Array(nv * 3)
        const I16 = new Int16Array(b, p, nv * 3)
        p += nv * 6
        for (let k = 0; k < P.length; k++) {
          P[k] = (I16[k] / 32767) * lim
        }
        const N8 = new Int8Array(b, p, nv * 3)
        p += nv * 3
        const N = new Float32Array(nv * 3)
        for (let k = 0; k < N.length; k++) {
          N[k] = N8[k] / 127
        }
        const S = new Uint8Array(b, p, nv)
        p += nv
        const C = new Uint8Array(b, p, nv)
        p += nv
        p += p % 2
        const F = new Uint16Array(b, p, nf * 3)
        p += nf * 6
        p += (4 - (p % 4)) % 4
        if (!o) {
          continue
        }
        const q = guardaGeo(o.geometry)
        q.setAttribute("position", new THREE.BufferAttribute(P, 3))
        q.setAttribute("normal", new THREE.BufferAttribute(N, 3))
        q.setAttribute("aS", new THREE.BufferAttribute(S, 1, true))
        q.setAttribute("aC", new THREE.BufferAttribute(C, 1, true))
        q.setIndex(new THREE.BufferAttribute(F, 1))
        q.computeBoundingSphere()
        o.scale.setScalar(creditos.ROSTO * esc)
        o.userData.pronto = true
      }
    })
    .catch(() => {})

  yield
}
