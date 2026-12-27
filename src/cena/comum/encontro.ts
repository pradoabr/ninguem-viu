import * as THREE from "three"
import { giro, lugar } from "../../caminho/trilho"
import type { Arvores } from "../base/arvores"
import type { Crescimento } from "../base/crescimento"
import type { Esculturas } from "../base/esculturas"
import type { Ferramentas } from "../base/ferramentas"
import type { Letreiros } from "../base/letreiros"
import type { Materiais } from "../base/materiais"
import type { Pecas } from "../base/pecas"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"
import { faixa, limita, mix, suave } from "../../util/conta"

export function* montaEncontro(
  cenario: Base & Terreno & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros,
) {
  const {
    mundo,
    passeio,
    site,
    cena,
    lixo,
    calmo,
    pedra,
    traco,
    uniformes,
    poe,
    pinta,
    extruda,
    arcoForma,
    AGUA,
    matriz,
    latPasso,
    DECK,
    punhado,
    luzM,
    escuro,
    escuroL,
    fazLugar,
    guardaGeo,
    caixaGeo,
    tinge,
    vivos,
    acasoPlantas,
    ouro,
    loft,
    lateS,
  } = cenario
  const { som } = site
  const encontro = new THREE.Group()

  if (mundo !== "creditos") {
    const D0 = 434.6
    const g = encontro
    const q = lugar(D0, -0.4, AGUA)
    const P = punhado(pedra, traco)
    const Lz = punhado(luzM, null)
    const Es = punhado(escuro, escuroL)
    g.position.copy(q)
    g.rotation.y = giro(D0)
    cena.add(g)
    passeio.lugares.push(fazLugar(g, 372, 999))
    P.por(guardaGeo(extruda(arcoForma(3.1, 4.5, 1.9, 3.5, 0.12), 0.7)), matriz(0, 0.42, 0))
    for (const [w, y, zz] of [
      [3.6, 0.32, 0.2],
      [3.1, 0.2, 1],
      [2.7, 0.08, 1.7],
    ]) {
      P.por(caixaGeo(w, 0.2, w === 3.6 ? 1.5 : 0.8), matriz(0, y, zz))
    }
    for (const s of [-1, 1]) {
      Es.por(caixaGeo(0.07, 0.07, 0.3), matriz(s * 1.28, 2.75, 0.45))
      Lz.por(guardaGeo(new THREE.CylinderGeometry(0.12, 0.15, 0.36, 8)), matriz(s * 1.28, 2.5, 0.58), { d: -404 })
    }
    for (const k of [P, Lz, Es]) {
      k.fecha(g)
    }
    const luzP = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: { ...uniformes, uK: { value: 0 } },
      vertexShader: `
varying vec3 vP;
  void main() {
    vP=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
      fragmentShader: `
${COMUM} uniform float uK;
  varying vec3 vP;
  void main() {
    vec4 a=rd(vP.xy*.24+.2), b=rd(vP.xy*.9);
    float r=length((vP.xy-vec2(0.,1.5))*vec2(.8,.5))+(a.x-.5)*.5;
    vec3 c=mix(vec3(1.,.95,.78),vec3(.98,.72,.38),smoothstep(.2,1.3,r));
    c*=.94+.12*b.y;
    gl_FragColor=vec4(vira(mix(uTraco,c,.25+.75*uK))*(1.+grao()*.05),1.);
  }
`,
    })
    const fundoP = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(3, 4.3).translate(0, 2.15, 0)), luzP)
    fundoP.position.set(0, 0.42, -1.1)
    g.add(fundoP)
    lixo.push(luzP)

    const tapM = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...uniformes, uK: { value: 0 } },
      vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
      fragmentShader: `
${COMUM} uniform float uK,uTempo;
  varying vec2 vUv;
  void main() {
    vec4 a=rd(vec2(vUv.x*.5,vUv.y*1.6-uTempo*.01));
    float larg=mix(.2,.46,1.-vUv.y), x=abs(vUv.x-.5)+(a.x-.5)*.16;
    float f=smoothstep(larg,larg*.35,x)*smoothstep(0.,.35,vUv.y)*smoothstep(1.02,.9,vUv.y)*(.65+.5*(a.y-.5));
    gl_FragColor=vec4(vira(vec3(1.,.83,.52)),f*.62*uK);
  }
`,
    })
    const tap = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(7, 13).rotateX(-Math.PI / 2)), tapM)
    tap.position.set(0, 0.05, 8.4)
    tap.renderOrder = 0.2
    g.add(tap)
    lixo.push(tapM)
    const meia = (s: number) => {
      const f = new THREE.Shape()
      f.moveTo(0, 0)
      f.lineTo(0, 3.5)
      f.absarc(0, 2.55, 0.95, Math.PI / 2, s < 0 ? Math.PI : 0, s > 0)
      f.lineTo(s * 0.95, 0)
      f.closePath()
      return guardaGeo(extruda(f, 0.09))
    }
    const folhasP = [-1, 1].map((s) => {
      const o = new THREE.Group()
      const f = poe(meia(s), ...tinge("#b9604e", "#5c2731"))
      o.position.set(s * 0.95, 0.42, 0.12)
      f.position.x = -s * 0.95
      o.add(f)
      const mb = new THREE.Mesh(guardaGeo(new THREE.SphereGeometry(0.055, 12, 9)), ouro)
      mb.position.set(-s * 0.8, 1.5, 0.09)
      o.add(mb)
      g.add(o)
      return { o, s }
    })

    const gente = new THREE.Group()
    const roupa = pinta({ tinta: ["#7f9a86", "#35524a"] })
    const peleP = pinta({ tinta: ["#d9a682", "#8a5644"] })
    const ad2 = (q2: THREE.BufferGeometry, m: THREE.ShaderMaterial, x: number, y: number, zz: number) => {
      const o = new THREE.Mesh(q2, m)
      o.position.set(x, y, zz)
      gente.add(o)
      return o
    }
    ad2(
      lateS(
        [
          [0.3, 0],
          [0.33, 0.06],
          [0.17, 0.92],
          [0.24, 1.2],
          [0.21, 1.34],
          [0.07, 1.44],
          [0, 1.45],
        ],
        24,
      ),
      roupa,
      0,
      0,
      0,
    )
    ad2(guardaGeo(new THREE.SphereGeometry(0.155, 20, 16).scale(0.92, 1.15, 0.95)), peleP, 0, 1.6, 0.02)
    ad2(guardaGeo(new THREE.SphereGeometry(0.18, 20, 14, 0, 7, 0, 1.7)), escuro, 0, 1.62, -0.02).rotation.x = -0.35
    ad2(guardaGeo(new THREE.SphereGeometry(0.1, 14, 10)), escuro, 0, 1.76, -0.12)
    ;[-1, 1].map((s) => {
      const o = ad2(
        loft(
          [
            [0, 0, 0.062],
            [0.16, -0.22, 0.052],
            [0.38, -0.12, 0.042],
            [0.44, -0.09, 0.01],
          ],
          8,
        ),
        roupa,
        s * 0.2,
        1.24,
        0.02,
      )
      o.rotation.y = -Math.PI / 2 + s * 0.5
      return o
    })
    gente.position.set(0.1, 0.42, -0.1)
    g.add(gente)

    const Td = tinge("#a87f58", "#4c3428")
    const Pt = tinge("#6f5340", "#2b201f")
    const tabG = [0, 1, 2].map((k) => caixaGeo(2.05 + k * 0.12, 0.1, 0.56))
    const postG = guardaGeo(new THREE.CylinderGeometry(0.07, 0.085, 1.5, 8).translate(0, -0.28, 0))
    const topoG = guardaGeo(new THREE.SphereGeometry(0.1, 10, 8).scale(1, 0.7, 1))
    const gt = new THREE.Group()
    const tabuas = Array.from({ length: 45 }, (_, i) => {
      const dd = 404.7 + i * 0.63
      const o = new THREE.Group()
      const tb = poe(tabG[(i * 7) % 3], ...Td)
      tb.rotation.y = (acasoPlantas() - 0.5) * 0.05
      tb.position.x = (acasoPlantas() - 0.5) * 0.1
      o.add(tb)
      if (i % 5 === 1) {
        for (const s1 of [-1, 1]) {
          const p = poe(postG, ...Pt, 60)
          const c = poe(topoG, ...Pt, 60)
          p.position.set(s1 * 1.12, 0, 0)
          c.position.set(s1 * 1.12, 0.48, 0)
          o.add(p, c)
        }
      }
      const q1 = lugar(dd, latPasso(dd), 0)
      o.position.set(q1.x, 0, q1.z)
      o.rotation.y = giro(dd)
      gt.add(o)
      return { o, dd, u: 0, tomba: (acasoPlantas() - 0.5) * 0.9, som: false }
    })
    cena.add(gt)
    passeio.lugares.push(fazLugar(gt, 380, 999))
    vivos.push((_t, dt) => {
      if (!gt.visible) {
        return
      }
      const ve = passeio.metroGuia > 396
      for (const q of tabuas) {
        const falta = q.dd - passeio.metroGuia
        const quer = ve && falta < 6.4
        q.u = calmo.matches
          ? ve
            ? 1
            : 0
          : quer
            ? Math.min(1, Math.max(q.u + dt / 0.85, faixa(-falta, -3.2, -1.6)))
            : falta > 8.5 || !ve
              ? Math.max(0, q.u - dt / 0.6)
              : q.u
        if (quer && dt && !q.som && q.u > 0.55) {
          q.som = true
          if (falta > 1) {
            som.current?.tabua(
              limita((passeio.naTela(passeio.vetor.copy(q.o.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.6,
            )
          }
        } else if (!q.u) {
          q.som = false
        }
        const k = suave(q.u)
        q.o.visible = q.u > 0
        q.o.position.y = mix(-1.35, DECK - 0.05, k) + 0.07 * Math.sin(Math.PI * faixa(q.u, 0.62, 1))
        q.o.rotation.z = q.tomba * (1 - faixa(q.u, 0, 0.92))
      }
    })
    vivos.push(() => {
      const k = faixa(passeio.metro, 402, 409.5)
      luzP.uniforms.uK.value = k
      tapM.uniforms.uK.value = k
      folhasP.forEach((f) => (f.o.rotation.y = -f.s * 1.9 * k))
      gente.visible = k > 0.05
      gente.position.z = mix(-0.14, 0.42, k)
    })
  }

  yield
}
