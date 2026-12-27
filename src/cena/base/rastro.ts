import * as THREE from "three"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { limita, mix, sorteio, suave } from "../../util/conta"

export function montaRastro(cenario: Base & Terreno) {
  const { passeio, site, base, lixo, raizEl, renderizador, cam } = cenario
  const { frases, abertura, pontos, portais } = site
  const rt = (base.rt ??= new THREE.WebGLRenderTarget(480, 270, { depthBuffer: false }))
  const MAXR = 180
  const pg = new THREE.InstancedBufferGeometry()
  const pP = new THREE.InstancedBufferAttribute(new Float32Array(MAXR * 4), 4)
  const pQ = new THREE.InstancedBufferAttribute(new Float32Array(MAXR * 4), 4)
  const pM = new THREE.InstancedBufferAttribute(new Float32Array(MAXR * 2), 2)
  pg.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
  pg.setIndex([0, 1, 2, 0, 2, 3])
  pg.setAttribute("aP", pP)
  pg.setAttribute("aQ", pQ)
  pg.setAttribute("aM", pM)

  const pm = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: THREE.CustomBlending,
    blendEquation: THREE.MaxEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    uniforms: { uAsp: { value: 1 } },
    vertexShader: `
attribute vec4 aP,aQ;
  attribute vec2 aM;
  uniform float uAsp;
  varying vec2 vP;
  varying vec4 vS,vQ;
  varying vec2 vM;
  void main() {
    vS=aP;
    vQ=aQ;
    vM=aM;
    vec2 lo,hi;
    if(aM.x<.5) {
      float g=max(aQ.x,aQ.y)*2.2;
      lo=min(aP.xy,aP.zw)-g;
      hi=max(aP.xy,aP.zw)+g;
    } else {
      lo=aP.xy-aP.zw*1.3;
      hi=aP.xy+aP.zw*1.3;
    }
    vP=mix(lo,hi,position.xy*.5+.5);
    gl_Position=vec4(vP.x/uAsp*2.-1.,1.-vP.y*2.,0.,1.);
  }
`,
    fragmentShader: `
varying vec2 vP;
  varying vec4 vS,vQ;
  varying vec2 vM;
  void main() {
    if(vM.x<.5) {
      vec2 a=vP-vS.xy, b=vS.zw-vS.xy;
      float h=clamp(dot(a,b)/max(dot(b,b),1e-8),0.,1.), e=length(a-b*h)/mix(vQ.x,vQ.y,h);
      gl_FragColor=vec4(mix(vQ.z,vQ.w,h)*(1.-smoothstep(0.,vM.y,e)),0.,0.,1.);
    } else {
      vec2 a=abs(vP-vS.xy)/vS.zw;
      a*=a;
      a*=a;
      float o=vQ.x*(1.-smoothstep(.62,1.26,pow(a.x+a.y,.25)));
      gl_FragColor=vec4(0.,o*vQ.y,o,1.);
    }
  }
`,
  })

  const pc = new THREE.Scene()
  const pr = new THREE.Mesh(pg, pm)
  pr.frustumCulled = false
  pc.background = new THREE.Color(0, 0, 0)
  pc.add(pr)
  lixo.push(pg, pm)
  const SECA = 3800
  const ABRE = 2100
  const rastro = base.rastro
  const acaso = sorteio(5)
  let molhado = true
  const temTexto = () => frases.current.some((n) => n && Number(n.style.opacity) > 0.02)
  let fala = 1
  let tFala = 0

  const pincela = (agora: number) => {
    const dtF = Math.min(0.1, (agora - tFala) / 1000) / 0.4
    tFala = agora
    fala = limita(fala + (raizEl.classList.contains("nv-cruzando") ? -dtF : dtF))
    while (rastro.length && agora - rastro[0].t > SECA) {
      rastro.shift()
    }
    const ha = rastro.length > 0 || temTexto()
    if (!ha && !molhado) {
      return
    }
    molhado = ha
    const asp = passeio.largura / passeio.altura
    const R0 = Math.min(asp, 1.1) * 0.05
    let n = 0

    const em = rastro.map((p, i) => {
      const idade = agora - p.t
      const abre = suave(limita(idade / ABRE))
      return {
        abre,
        r: Math.max(0.0016, R0 * mix(0.15, p.g, abre) * Math.min(1, 0.4 + (rastro.length - i) / 6)),
        v: Math.min(0.92, 0.6 * mix(2.4, 0.92, Math.sqrt(abre)) * Math.min(1, (1 - idade / SECA) * 2.1)),
      }
    })
    for (let i = 1; i < rastro.length && n < MAXR; i++) {
      const a = rastro[i - 1]
      const b = rastro[i]
      if (b.t - a.t > 160 || em[i].v < 0.012) {
        continue
      }
      pP.setXYZW(n, a.x * asp, a.y, b.x * asp, b.y)
      pQ.setXYZW(n, em[i - 1].r, em[i].r, Math.max(0, em[i - 1].v), em[i].v)
      pM.setXY(n++, 0, mix(1.25, 2.15, em[i].abre))
    }

    const poupa = [
      ...(abertura.current?.children ?? []),
      ...frases.current,
      ...pontos.current,
      ...portais.current,
    ] as (HTMLElement | null)[]
    for (const e of poupa) {
      if (!e || n >= MAXR) {
        continue
      }
      const dono = e.parentElement === abertura.current ? abertura.current! : e
      const o = Number(dono.style.opacity || 0) * fala
      if (o < 0.05) {
        continue
      }
      let b = e.getBoundingClientRect()
      if (e.tagName === "BUTTON") {
        const u = e.querySelector("span")!.getBoundingClientRect()
        const w = e.querySelector("small")!.getBoundingClientRect()
        b = new DOMRect(Math.min(u.left, w.left), u.top, Math.max(u.width, w.width), w.bottom - u.top)
      }
      pP.setXYZW(
        n,
        (b.left + b.width / 2) / passeio.altura,
        (b.top + b.height / 2) / passeio.altura,
        b.width / 2 / passeio.altura + 0.05,
        b.height / 2 / passeio.altura + 0.039,
      )
      pQ.setXYZW(n, o, e.classList.contains("nv-frase") ? 1 : 0, 0, 0)
      pM.setXY(n++, 1, 0)
    }
    pg.instanceCount = n
    pP.needsUpdate = pQ.needsUpdate = pM.needsUpdate = true
    pm.uniforms.uAsp.value = asp
    const antes = renderizador.getRenderTarget()
    renderizador.setRenderTarget(rt)
    renderizador.render(pc, cam)
    renderizador.setRenderTarget(antes)
  }

  passeio.cursor = { x: -9, y: -9, t: 0 }

  const pinga = (x: number, y: number) => {
    const p = { x: x / passeio.largura, y: y / passeio.altura, t: performance.now() }
    const u = rastro[rastro.length - 1]
    if (u && p.t - u.t < 160 && Math.hypot(p.x - u.x, p.y - u.y) < 0.02) {
      return
    }
    const passada = u ? Math.hypot(p.x - u.x, p.y - u.y) : 0
    rastro.push({ ...p, g: limita(0.62 + acaso() * 0.62 - passada * 1.6, 0.4, 1.2) })
    passeio.cursor = p
    if (rastro.length > 120) {
      rastro.shift()
    }
  }

  return { rt, pincela, pinga }
}

export type Rastro = ReturnType<typeof montaRastro>
