import * as THREE from "three"
import { giro, lugar, trilho } from "../../caminho/trilho"
import type { Bichos } from "./bichos"
import type { Ferramentas } from "./ferramentas"
import type { Gatos } from "./gatos"
import type { Materiais } from "./materiais"
import type { Ovelhas } from "./ovelhas"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import { COMUM } from "../../pintura/shaders"
import { faixa, limita, mix } from "../../util/conta"

export function* montaGentilezas(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Bichos & Ovelhas & Gatos) {
  const {
    passeio,
    site,
    lixo,
    calmo,
    relevo,
    cam,
    uniformes,
    reserva,
    AGUA,
    V3,
    tinge,
    guardaGeo,
    noChao,
    curiosos,
    vivos,
    sopro2,
    passarinho,
    roda2,
    sombraOv,
    sombraOvM,
    criaGato,
  } = cenario
  const { som } = site
  yield
  const perto2 = (dd: number, a = 36, b = -4) => dd - passeio.metro < a && dd - passeio.metro > b
  const ladoDe = (p: THREE.Vector3) => limita((passeio.naTela(passeio.vetor.copy(p)).x / passeio.largura) * 2 - 1, -1, 1) * 0.6

  const cor1 = (a: string, b: string) => tinge(a, b)[0]
  const junto = (pai: THREE.Object3D, q: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, zz = 0) => {
    const o = new THREE.Mesh(q, m)
    o.position.set(x, y, zz)
    pai.add(o)
    return o
  }

  const esf = (r1: number, x = 1, y = 1, zz = 1) => guardaGeo(new THREE.SphereGeometry(r1, 14, 10).scale(x, y, zz))
  const grupoSolto = (dd = 0) => {
    const o = new THREE.Group()
    o.rotation.order = "YXZ"
    o.visible = false
    passeio.palco.add(o)
    if (dd) {
      o.position.copy(noChao(dd, 0))
    }
    return o
  }

  const sombraNoPe = (o: THREE.Object3D, r1: number) => {
    const s = new THREE.Mesh(sombraOv, sombraOvM)
    s.position.y = 0.025
    s.scale.set(r1, 1, r1 * 0.6)
    o.add(s)
  }

  const guarda1 = (p: THREE.Vector3, r1 = 0.8) => {
    reserva(p.x, p.z, r1)
    return p
  }
  const repara = (p: THREE.Vector3, vale: () => boolean) => curiosos.push({ p, vale })

  const fumaca = (p: THREE.Vector3, dd: number, tam = 1, n = 4, tom = "") => {
    for (let k = 0; k < n; k++) {
      const o = sopro2(k + dd)
      if (tom) {
        ;(o.material.uniforms.uC1.value as THREE.Color).setStyle(tom, THREE.LinearSRGBColorSpace)
      }
      vivos.push((t) => {
        o.visible = perto2(dd, 62, -2)
        if (!o.visible) {
          return
        }
        const u = (t * 0.085 + k / n + dd * 0.37) % 1
        o.position.set(p.x - u * u * 1.5 * tam + 0.12 * Math.sin(u * 7 + dd), p.y + u * 2.5 * tam, p.z)
        o.scale.setScalar((0.2 + u * 0.75) * tam)
        o.rotation.y = passeio.euler.y
        o.material.uniforms.uO.value = 0.55 * Math.sin(Math.sqrt(u) * Math.PI)
      })
    }
  }

  const pousado = (
    p: THREE.Vector3,
    rumo1: number,
    foge: THREE.Vector3,
    dd: number,
    raio: number,
    cores: [string, string, string?],
    belisca: boolean,
    tam: number,
  ) => {
    let foi = false
    passarinho(
      p,
      rumo1,
      foge,
      () => {
        if (dd - passeio.metro > 40 || dd - passeio.metro < -14) {
          foi = false
        } else if (!foi && Math.hypot(passeio.andante.position.x - p.x, passeio.andante.position.z - p.z) < raio) {
          foi = true
          som.current?.voam(ladoDe(p))
        }
        return !foi && dd - passeio.metro < 64 && dd - passeio.metro > -4
      },
      cores,
      belisca,
      tam,
    )
  }

  const pombos = (lista: number[][], raio: number) =>
    lista.forEach(([dd, l], i) => {
      const p = guarda1(noChao(dd, l, 0.02), 0.6)
      const tons = [
        ["#a9b0bd", "#4d5566", "#8f86a8"],
        ["#d9d6d0", "#7d7a80", "#b9b0ac"],
        ["#8b8f9e", "#3b4152", "#7fa093"],
      ][i % 3] as [string, string, string]
      pousado(
        p,
        giro(dd) + i * 1.9,
        noChao(dd + 9 + i, l + Math.sign(l) * (7 + (i % 3) * 2), 7 + (i % 2) * 2),
        dd,
        raio + (i % 3) * 0.7,
        tons,
        true,
        1.35,
      )
      if (!i) {
        repara(p, () => perto2(dd, 20))
      }
    })

  const vagalumes = (de: number, ate: number, n: number, l0: number, l1: number, desde: number) => {
    const P: number[] = []
    const S: number[] = []
    for (let i = 0; i < n; i++) {
      const dd = mix(de, ate, (i + 0.5) / n)
      const p = noChao(dd, (i % 2 ? 1 : -1) * mix(l0, l1, (i * 0.618) % 1), 0.5 + ((i * 0.377) % 1) * 1.5)
      P.push(p.x, Math.max(p.y, AGUA + 0.6), p.z)
      S.push((i * 0.731) % 1)
    }
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(P, 3))
    q.setAttribute("aF", new THREE.Float32BufferAttribute(S, 1))
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...uniformes, uA1: { value: 0 } },
      vertexShader: `
attribute float aF;
  uniform float uTempo,uH,uA1;
  varying float vK;
  void main() {
    float t=uTempo*(.22+aF*.16)+aF*40.;
    vec3 p=position+vec3(sin(t*1.7)*.9+sin(t*.7)*.7,sin(t*2.3+aF*6.)*.35,cos(t*1.3)*.9);
    vec4 v=viewMatrix*vec4(p,1.);
    vK=uA1*smoothstep(1.5,4.,-v.z)*(1.-smoothstep(24.,38.,-v.z));
    gl_PointSize=uH*.3/max(1.,-v.z);
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} varying float vK;
  void main() {
    float r=length(gl_PointCoord-.5)*2.;
    float a=smoothstep(.22,.12,r)+.5*pow(max(0.,1.-r),2.4);
    if(a*vK<.01) discard;
    gl_FragColor=vec4(mix(vec3(1.,.80,.42),vec3(1.,.96,.78),smoothstep(.3,.1,r)),a*vK);
  }
`,
    })
    lixo.push(m)
    const o = new THREE.Points(q, m)
    o.frustumCulled = false
    o.renderOrder = 4
    passeio.palco.add(o)
    vivos.push(() => {
      const k = faixa(passeio.metro, desde, desde + 12) * (1 - faixa(passeio.metro, 424, 430))
      m.uniforms.uA1.value = k
      o.visible = k > 0.01
    })
  }

  const goteja = (p: THREE.Vector3, alto: number, dd: number, cada: number, cor: string) => {
    const o = new THREE.Mesh(esf(0.05, 0.8, 1.25, 0.8), cor1("#dff1f4", "#7fa9b8"))
    const r1 = roda2(cor)
    const cai1 = Math.sqrt(alto / 4.9)
    o.visible = false
    passeio.palco.add(o)
    r1.o.position.copy(p)
    r1.o.scale.setScalar(0.62)
    let volta1 = -1
    let soou = 0
    vivos.push((t, dt) => {
      const ve = perto2(dd, 30) && dt > 0 && !calmo.matches
      if (!ve) {
        o.visible = r1.o.visible = false
        soou = 0
        return
      }
      const c = t / cada + dd * 0.31
      const u = (c % 1) * cada
      const w = u - 1.4
      o.visible = w < cai1
      o.scale.setScalar(faixa(u, 0, 1.4))
      o.position.set(p.x, p.y + alto - 4.9 * Math.max(0, w) ** 2, p.z)
      r1.k((w - cai1) / 1.9)
      if (w >= cai1 && volta1 !== Math.floor(c)) {
        volta1 = Math.floor(c)
        if (w - cai1 < 0.3 && soou++ < 3) {
          som.current?.pinga(0.5, ladoDe(p))
        }
      }
    })
  }

  const pegadas = (de: number, ate: number, forca: number) => {
    const N1 = 44
    const q = guardaGeo(new THREE.BufferGeometry())
    const P = new Float32Array(N1 * 12)
    const U: number[] = []
    const K = new Float32Array(N1 * 4)
    const ix: number[] = []
    for (let i = 0; i < N1; i++) {
      U.push(-1, -1, 1, -1, -1, 1, 1, 1)
      const b = i * 4
      ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2)
    }
    const aP = new THREE.BufferAttribute(P, 3)
    const aK = new THREE.BufferAttribute(K, 1)
    q.setAttribute("position", aP)
    q.setAttribute("aU", new THREE.Float32BufferAttribute(U, 2))
    q.setAttribute("aK", aK)
    q.setIndex(ix)
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -8,
      uniforms: uniformes,
      vertexShader: `
attribute vec2 aU;
  attribute float aK;
  varying vec2 vU;
  varying float vK;
  void main() {
    vU=aU;
    vec4 v=viewMatrix*vec4(position,1.);
    vK=aK*(1.-smoothstep(18.,34.,-v.z));
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} varying vec2 vU;
  varying float vK;
  void main() {
    vec2 p=vU;
    float sola=length((p-vec2(0.,.30))/vec2(.62,.62)), salto=length((p-vec2(0.,-.66))/vec2(.48,.30));
    float a=smoothstep(1.,.72,min(sola,salto))*vK*${forca.toFixed(2)};
    if(a<.01) discard;
    gl_FragColor=vec4(vira(mix(uSombra,uTraco,.35)),a);
  }
`,
    })
    lixo.push(m)
    const o = new THREE.Mesh(q, m)
    o.frustumCulled = false
    o.renderOrder = 1
    passeio.palco.add(o)
    let ult = NaN
    let n = 0
    const nasce1 = new Float32Array(N1).fill(-99)
    vivos.push((t, dt) => {
      o.visible = passeio.metro > de - 14 && passeio.metro < ate + 4
      if (!o.visible) {
        ult = NaN
        return
      }
      if (Number.isNaN(ult) || Math.abs(passeio.metroGuia - ult) > 5) {
        ult = passeio.metroGuia
      }
      if (Math.abs(passeio.metroGuia - ult) >= 0.92 && passeio.metroGuia > de && passeio.metroGuia < ate) {
        const s = n % 2 ? 1 : -1
        const i = n % N1
        const f = trilho(ult)
        const c = lugar(ult, passeio.desvioGuia + s * 0.2, 0)
        const vai = Math.sign(passeio.metroGuia - ult)
        for (const [k, a, b] of [
          [0, -1, -1],
          [1, 1, -1],
          [2, -1, 1],
          [3, 1, 1],
        ]) {
          const x = c.x + (-f.tz * a * 0.12 + f.tx * b * 0.25 * vai)
          const zz = c.z + (f.tx * a * 0.12 + f.tz * b * 0.25 * vai)
          P.set([x, relevo(x, zz) + 0.035, zz], (i * 4 + k) * 3)
        }
        nasce1[i] = n
        n++
        ult = passeio.metroGuia
        aP.needsUpdate = true
        for (let j = 0; j < N1; j++) {
          K.fill(limita((nasce1[j] - n + N1) / 26), j * 4, j * 4 + 4)
        }
        aK.needsUpdate = true
      } else if (passeio.metroGuia <= de || passeio.metroGuia >= ate) {
        ult = passeio.metroGuia
      }
    })
  }

  const sopraFlor = (dd: number, l: number, alto: number) => {
    const p = guarda1(noChao(dd, l), 0.5)
    const s = Math.sign(l)
    const P: number[] = []
    const D1: number[] = []
    const S: number[] = []
    const topo = new V3(p.x + 0.06, p.y + alto, p.z)
    for (let i = 0; i < 46; i++) {
      const y = 1 - ((i + 0.5) / 46) * 1.75
      const a = i * 2.39996
      const r1 = Math.sqrt(1 - y * y)
      P.push(topo.x, topo.y, topo.z)
      D1.push(Math.cos(a) * r1, y, Math.sin(a) * r1)
      S.push((i * 0.618) % 1)
    }
    const q = guardaGeo(new THREE.BufferGeometry())
    q.setAttribute("position", new THREE.Float32BufferAttribute(P, 3))
    q.setAttribute("aV1", new THREE.Float32BufferAttribute(D1, 3))
    q.setAttribute("aF", new THREE.Float32BufferAttribute(S, 1))
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...uniformes, uVai: { value: 0 }, uS: { value: s } },
      vertexShader: `
attribute vec3 aV1;
  attribute float aF;
  uniform float uVai,uS,uH,uTempo;
  varying float vK,vD;
  void main() {
    float v=max(0.,uVai*1.45-aF*.45);
    vec3 p=position+aV1*(.15+v*.5);
    p.x+=uS*(v*2.6+sin(v*8.+aF*20.)*.35*v);
    p.y+=v*(1.1+aF*1.6)+sin(uTempo*1.3+aF*30.)*.10*min(1.,v*4.);
    p.z-=v*(1.5+aF*2.);
    vec4 w=viewMatrix*vec4(p,1.);
    vD=-w.z;
    vK=(1.-smoothstep(.72,1.,v))*smoothstep(.8,2.4,-w.z)*(1.-smoothstep(16.,26.,-w.z));
    gl_PointSize=uH*.105/max(1.,-w.z);
    gl_Position=projectionMatrix*w;
  }
`,
      fragmentShader: `
${COMUM} varying float vK,vD;
  void main() {
    vec2 p=(gl_PointCoord-.5)*2.;
    float r=length(p), a=atan(p.y,p.x), raio=smoothstep(.35,.95,abs(cos(a*3.)));
    float k=(smoothstep(.2,.1,r)+raio*smoothstep(1.,.2,r)*.75)*vK;
    if(k<.02) discard;
    gl_FragColor=vec4(vira(mix(vec3(1.,.99,.95),uTraco,.10)),min(1.,k));
  }
`,
    })
    lixo.push(m)
    const o = new THREE.Points(q, m)
    o.frustumCulled = false
    o.renderOrder = 3
    passeio.palco.add(o)
    const cabo = junto(
      passeio.palco,
      guardaGeo(new THREE.CylinderGeometry(0.014, 0.02, alto, 6)),
      cor1("#9db06f", "#4b6238"),
      p.x + 0.03,
      p.y + alto / 2,
      p.z,
    )
    const miolo = junto(passeio.palco, esf(0.045), cor1("#b69a6c", "#6b5236"), topo.x, topo.y, topo.z)
    let vai = 0
    vivos.push((_t, dt) => {
      const ve = perto2(dd, 34, -8)
      cabo.visible = miolo.visible = ve
      if (!ve) {
        o.visible = false
        if (dd - passeio.metro > 24) {
          vai = 0
        }
        return
      }
      if (Math.hypot(passeio.andante.position.x - p.x, passeio.andante.position.z - p.z) < Math.abs(l) + 1.6 || vai) {
        vai = Math.min(1, vai + dt / 5.5)
      }
      m.uniforms.uVai.value = vai
      o.visible = vai < 1
    })
  }

  const gatinho = (p: THREE.Vector3, ry: number, dd: number, a: string, b: string, e = 0.8) => {
    const q = criaGato(a, b)(e)
    q.o.position.copy(p)
    q.o.rotation.y = ry
    q.o.userData.quem = "gato"
    passeio.palco.add(q.o)
    vivos.push((t, dt) => {
      q.o.visible = perto2(dd, 46)
      if (q.o.visible) {
        q.olha(passeio.andante.position, t, dt)
      }
    })
    repara(p.clone(), () => perto2(dd, 20))
    return q
  }

  const cadente = (desde: number, ate: number) => {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { ...uniformes, uA1: { value: 0 } },
      vertexShader: `
varying vec2 vU;
  void main() {
    vU=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
      fragmentShader: `
uniform float uA1;
  varying vec2 vU;
  void main() {
    float a=pow(vU.x,2.4)*smoothstep(.5,.0,abs(vU.y-.5)*mix(1.,1.,vU.x))*uA1;
    if(a<.01) discard;
    gl_FragColor=vec4(1.,.97,.86,a);
  }
`,
    })
    const o = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(17, 0.95).translate(-8.5, 0, 0)), m)
    lixo.push(m)
    o.visible = false
    o.renderOrder = 4
    o.frustumCulled = false
    passeio.palco.add(o)
    let ini1 = -1
    vivos.push((t, dt) => {
      if (passeio.metro < desde || passeio.metro > ate || !dt || calmo.matches) {
        ini1 = -1
        o.visible = false
        return
      }
      if (ini1 < 0) {
        ini1 = t
      }
      const x = (t - ini1 - 2.4) % 19
      const k = Math.floor((t - ini1 - 2.4) / 19) % 2
      const u = x / 1.5
      o.visible = t - ini1 > 2.4 && u < 1
      if (!o.visible) {
        return
      }
      const lado = k ? 1 : -1
      const largo = Math.min(1, cam.aspect)
      passeio.vetor
        .set(lado * (34 - 30 * u) * largo, 44 - 17 * u, -100)
        .applyQuaternion(cam.quaternion)
        .add(cam.position)
      o.position.copy(passeio.vetor)
      o.quaternion.copy(cam.quaternion)
      o.rotateZ(lado > 0 ? Math.PI + 0.52 : -0.52)
      o.scale.x = 0.35 + u
      m.uniforms.uA1.value = 0.95 * Math.sin(Math.PI * Math.min(1, u * 1.02))
    })
  }

  yield
  return {
    perto2,
    ladoDe,
    cor1,
    junto,
    esf,
    grupoSolto,
    sombraNoPe,
    guarda1,
    repara,
    fumaca,
    pombos,
    vagalumes,
    goteja,
    pegadas,
    sopraFlor,
    gatinho,
    cadente,
  }
}

export type Gentilezas = Entrega<typeof montaGentilezas>
