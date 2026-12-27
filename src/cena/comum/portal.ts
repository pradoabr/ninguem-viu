import * as THREE from "three"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { PORTAIS } from "../../pensadores/portais"
import { COMUM } from "../../pintura/shaders"

export function montaPortal(cenario: Base & Terreno & Materiais & Plantio & Ferramentas) {
  const { lixo, cena, uniformes, poe, emCreditos, tinge } = cenario
  const ARCO = { r: 2.15, reto: 3.5 }
  const arcoTotal = 2 * ARCO.reto + Math.PI * ARCO.r + 0.8

  const noArco2 = (k: number, p: THREE.Vector3) => {
    const x = k * arcoTotal - 0.4
    const q = Math.PI * ARCO.r
    if (x < ARCO.reto) {
      return p.set(-ARCO.r, x, 0)
    }
    if (x < ARCO.reto + q) {
      const a = Math.PI - (x - ARCO.reto) / ARCO.r
      return p.set(Math.cos(a) * ARCO.r, ARCO.reto + Math.sin(a) * ARCO.r, 0)
    }
    return p.set(ARCO.r, ARCO.reto - (x - ARCO.reto - q), 0)
  }

  const portalC = emCreditos
    ? null
    : (() => {
        const g = new THREE.Group()
        const forma = new THREE.Shape()
        forma.moveTo(-ARCO.r, -0.4)
        forma.lineTo(-ARCO.r, ARCO.reto)
        forma.absarc(0, ARCO.reto, ARCO.r, Math.PI, 0, true)
        forma.lineTo(ARCO.r, -0.4)
        forma.closePath()
        const bocaM = new THREE.ShaderMaterial({
          side: THREE.DoubleSide,
          transparent: true,
          uniforms: { ...uniformes, uJan: { value: null }, uF: { value: 0 } },
          vertexShader: `
varying vec2 vP;
  void main() {
    vP=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
          fragmentShader: `
${COMUM} uniform sampler2D uJan;
  uniform float uF;
  varying vec2 vP;
  void main() {
    vec4 k=texture2D(uJan,gl_FragCoord.xy/uTela);
    float e=length((vP-vec2(0.,2.7))*vec2(1.,.66))/2.5+(rd(vP*.05).x-.5)*.85+(rd(vP*.19).y-.5)*.3;
    float t=uF*2.1-.45-e, a=uF>=1.?1.:smoothstep(0.,.13,t);
    vec3 c=mix(k.rgb,k.rgb*k.rgb,(uF>=1.?0.:1.)*(1.-smoothstep(.0,.3,t))*.75);
    gl_FragColor=vec4(c,a>.999?k.a:a);
  }
`,
        })
        const boca = new THREE.Mesh(new THREE.ShapeGeometry(forma, 24), bocaM)
        boca.renderOrder = 4
        boca.frustumCulled = false

        const N = 90
        const pos2 = new Float32Array((N + 1) * 9)
        const uv2 = new Float32Array((N + 1) * 6)
        const ix: number[] = []
        const c0 = new THREE.Vector3()
        const c1 = new THREE.Vector3()
        const tn = new THREE.Vector3()
        for (let i = 0; i <= N; i++) {
          const k = i / N
          noArco2(Math.max(0, k - 0.004), c0)
          noArco2(Math.min(1, k + 0.004), c1)
          tn.copy(c1).sub(c0).normalize()
          noArco2(k, c0)
          const larg = 0.46 * (1 + 0.13 * Math.sin(k * 9 + 1) + 0.07 * Math.sin(k * 23))
          const sai = 0.05 * Math.sin(k * 13)
          for (let j = 0; j < 3; j++) {
            const w = (j - 1) * larg + sai
            pos2.set([c0.x - tn.y * w, c0.y + tn.x * w, 0.04], (i * 3 + j) * 3)
            uv2.set([k, j / 2], (i * 3 + j) * 2)
          }
          if (i < N) {
            for (let j = 0; j < 2; j++) {
              const a = i * 3 + j
              ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4)
            }
          }
        }
        const fitaG = new THREE.BufferGeometry()
        fitaG.setAttribute("position", new THREE.BufferAttribute(pos2, 3))
        fitaG.setAttribute("uv", new THREE.BufferAttribute(uv2, 2))
        fitaG.setIndex(ix)
        const cores = ["confucio", "kant", "schopenhauer", "nietzsche", "maquiavel", "montaigne", "platao", "sartre"].map(
          (n) => new THREE.Color(PORTAIS.find((p) => p.id === n)!.cor[0]),
        )
        const fitaM = new THREE.ShaderMaterial({
          side: THREE.DoubleSide,
          transparent: true,
          depthWrite: false,
          uniforms: { ...uniformes, uK: { value: 0 }, uCores: { value: cores } },
          vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
          fragmentShader: `
${COMUM} uniform float uK;
  uniform vec3 uCores[8];
  varying vec2 vUv;
  void main() {
    float s=vUv.x, y=vUv.y, w=abs(y-.5)*2., lo=rd(vec2(s*.62,y*.05)).x-.5, cer=rd(vec2(s*.30,y*1.35)).y-.5, gr=rd(vec2(s*3.1,y*.42)).z-.5;
    float x=clamp(s*8.-.5+lo*1.1+cer*1.5,0.,7.);
    vec3 c=uCores[0];
    for(int i=1;i<8;i++) c=mix(c,uCores[i],smoothstep(.40,.60,x-float(i-1)));
    float beira=w+lo*.75+cer*.38+gr*.10, a=smoothstep(.93,.89,beira)*smoothstep(-.004,.010,uK*1.05-s+cer*.075*(1.-step(1.,uK)));
    a*=smoothstep(.0,.035,s-.012+cer*.075)*smoothstep(.0,.045,1.-s-.012+cer*.10);
    float falha=smoothstep(.20,.30,cer)*smoothstep(.10,.55,fract(s*2.3+.2));
    float agua=smoothstep(-.28,.30,gr+lo*.8);
    c=mix(c*c*.62+c*.30,c,.35+.65*agua);
    c=mix(c,vec3(.97,.95,.90),.30*smoothstep(.10,.42,gr-lo*.5));
    c*=1.-.42*smoothstep(.70,.88,beira)*step(beira,.95);
    gl_FragColor=vec4(vira(c)*(1.+grao()*.09),a*(.96-.62*falha));
  }
`,
        })
        const fita = new THREE.Mesh(fitaG, fitaM)
        fita.renderOrder = 5
        fita.frustumCulled = false
        const pincel = new THREE.Group()
        const pe2 = (q: THREE.BufferGeometry, y: number, [m, l]: readonly [THREE.Material, THREE.Material]) => {
          q.translate(0, y, 0)
          lixo.push(q)
          const o = poe(q, m as THREE.ShaderMaterial, l as THREE.ShaderMaterial, 40)
          pincel.add(o)
        }
        pe2(new THREE.SphereGeometry(0.17, 14, 12).scale(1, 2.1, 1), 0.3, tinge("#6b5144", "#2b1d1a"))
        pe2(new THREE.CylinderGeometry(0.13, 0.15, 0.42, 14), 0.74, tinge("#d9c28a", "#8a6a35"))
        pe2(new THREE.CylinderGeometry(0.055, 0.12, 2.3, 14), 2.08, tinge("#b8503f", "#6a2430"))
        g.add(boca, fita, pincel)
        g.visible = false
        cena.add(g)
        lixo.push(bocaM, boca.geometry, fitaM, fitaG)
        return { g, boca, bocaM, fitaM, pincel }
      })()

  return { ARCO, noArco2, portalC }
}

export type Portal = ReturnType<typeof montaPortal>
