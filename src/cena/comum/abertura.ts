import * as THREE from "three"
import type { Chao } from "../base/chao"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base, Entrega } from "../contexto"
import type { Totens } from "../mundos/kant/totens"
import { CONTO, DESCE, relogio } from "../../pensadores/conto"
import { PORTAIS } from "../../pensadores/portais"
import { COMUM } from "../../pintura/shaders"
import { faixa, mix, suave } from "../../util/conta"

export function* montaAbertura(cenario: Base & Terreno & Materiais & Chao & Totens) {
  const { passeio, site, cena, lixo, outro, cam, cv, uniformes, fundoG, alvosPortal } = cenario
  const { prologo, capaRef, som, contoRef, setFase, adianta } = site

  const veuM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: { ...uniformes, uCor: { value: new THREE.Color() }, uVeu: { value: 0 }, uC: { value: new THREE.Vector4() } },
    vertexShader: `
void main() {
    gl_Position=vec4(position.xy,0.,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform vec3 uCor;
  uniform float uVeu;
  uniform vec4 uC;
  void main() {
    vec2 p=gl_FragCoord.xy/uTela;
    vec2 q=gl_FragCoord.xy/uH;
    float e=length((p-uC.xy)/uC.zw)+(rd(q*.3+uC.x).x-.5)*.55+(rd(q*1.1).y-.5)*.16;
    float t=uVeu*1.12-e;
    float a=smoothstep(0.,.34,t)*.93+smoothstep(0.,.03,t)*(1.-smoothstep(.03,.16,t))*.1;
    gl_FragColor=vec4(uCor*(1.+grao()*.05),a*smoothstep(0.,.12,uVeu));
  }
`,
  })

  const veu = new THREE.Mesh(fundoG, veuM)
  veu.frustumCulled = false
  veu.renderOrder = 50
  cena.add(veu)
  lixo.push(veuM)
  yield

  const manchas = Array.from({ length: 10 }, () => new THREE.Vector4())
  const agua8 = new Float32Array(10)
  const pro =
    outro || !prologo.current
      ? null
      : (() => {
          const cores = ["#d99a5b", "#2f5d86", ...PORTAIS.map((p) => p.cor[0])].map((h) => new THREE.Color(h))
          const m = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            depthTest: false,
            uniforms: { ...uniformes, uS: { value: manchas }, uW: { value: agua8 }, uC: { value: cores } },
            vertexShader: `
void main() {
    gl_Position=vec4(position.xy,0.,1.);
  }
`,
            fragmentShader: `
${COMUM} uniform vec4 uS[10];
  uniform float uW[10];
  uniform vec3 uC[10];
  void main() {
    vec2 p=(gl_FragCoord.xy-.5*uTela)/uH;
    vec3 c=vec3(0.);
    float A=0.;
    for(int i=0;i<10;i++) {
      vec4 s=uS[i];
      if(s.w<.004||s.z<.001) continue;
      vec2 q=(p-s.xy)/s.z;
      float l=length(q);
      if(l>1.9) continue;
      float k=float(i)*.37, w=uW[i], fina=smoothstep(.012,.05,s.z);
      vec4 a=rd(q*.105+k), b=rd(q*.42+k*1.7), g=rd(q*1.5+k);
      float e=l+((a.x-.5)*1.05+(b.y-.5)*.42+(g.z-.5)*.10)*mix(.25,1.,fina);
      float corpo=smoothstep(1.,mix(.955,.15,w),e), beira=smoothstep(.70,.965,e)*corpo*(1.-w);
      float pig=(.40+.42*smoothstep(.30,.72,a.y+.25*(b.x-.5))+.20*(g.x-.5)+.34*beira)*corpo*s.w*mix(1.25,1.,fina);
      pig=clamp(pig,0.,.96);
      vec3 t=mix(uC[i],uC[i]*uC[i],.30*beira+.35*smoothstep(.45,.75,b.z));
      t=mix(t,vec3(1.,.98,.93),.22*smoothstep(.55,.8,a.w));
      float N=A+pig-A*pig;
      c=(c*A*(1.-pig)+t*pig)/max(N,.001);
      A=N;
    }
    if(A<.004) discard;
    gl_FragColor=vec4(vira(c)*(1.+grao()*.07),A);
  }
`,
          })
          const tinta = new THREE.Mesh(fundoG, m)
          tinta.frustumCulled = false
          tinta.renderOrder = 57
          cena.add(tinta)
          const g = new THREE.PlaneGeometry(1, 1.3, 26, 34)
          const linhas = new Float32Array(7)
          const some7 = new Float32Array(7).fill(1)
          const fm = new THREE.ShaderMaterial({
            side: THREE.DoubleSide,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            uniforms: {
              ...uniformes,
              uAlfa: { value: 0 },
              uOnda: { value: 0 },
              uT: { value: 0 },
              uLi: { value: linhas },
              uSo: { value: some7 },
            },
            vertexShader: `
uniform float uOnda,uT;
  varying vec2 vUv;
  varying vec3 vP;
  void main() {
    vUv=uv;
    vec3 p=position;
    float a=p.x*1.1+p.y*2.6;
    p.z+=uOnda*(.13*sin(a*1.6+uT*1.25)+.05*sin(a*3.1-uT*1.7));
    p.x+=uOnda*.03*sin(p.y*4.+uT);
    vec4 v=modelViewMatrix*vec4(p,1.);
    vP=v.xyz;
    gl_Position=projectionMatrix*v;
  }
`,
            fragmentShader: `
${COMUM} uniform float uAlfa,uLi[7],uSo[7];
  varying vec2 vUv;
  varying vec3 vP;
  void main() {
    vec2 p=vUv;
    vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
    if(n.z<0.) n=-n;
    float l=clamp(dot(n,normalize(vec3(-.4,.7,.7))),0.,1.);
    vec2 bo=min(p,1.-p)*vec2(1.,1.3)+(rd(p*.55).xy-.5)*.022;
    float b=min(bo.x,bo.y);
    if(b<.004) discard;
    float g=rd(p*.30+.1).x*.6+rd(p*.9).y*.4;
    vec3 c=mix(vec3(.80,.78,.84),vec3(.985,.95,.875),smoothstep(.30,.80,l+(g-.5)*.4));
    c*=.95+.09*g;
    c*=1.-.16*smoothstep(.022,.004,b);
    float t=0.;
    for(int i=0;i<7;i++) {
      float k=float(i), y=.86-k*.112, x0=.12, x1=i==6?.40:i==5?.62:.88-.10*rd(vec2(k*.31,.4)).x;
      if(i==6) y-=.02;
      float x=(p.x-x0)/(x1-x0);
      if(x<0.||x>uLi[i]) continue;
      float am=.0125*(.35+1.3*rd(vec2(p.x*.75+k*.21,k*.17)).x), fr=96., fa=p.x*fr+30.*rd(vec2(p.x*.33,k*.23)).y+1.6*sin(p.x*37.+k*2.);
      float dy=(p.y-y-am*sin(fa)-.004*sin(p.x*21.+k))*1.3, d=abs(dy)/sqrt(1.+pow(am*fr*cos(fa)*1.3,2.));
      float vao=smoothstep(.40,.44,rd(vec2(p.x*.62+k*.19,k*.41)).z);
      t=max(t,smoothstep(.0052,.0016,d)*vao*uSo[i]*(.72+.5*rd(p*1.4).x));
    }
    c=mix(c,vec3(.17,.30,.45),clamp(t,0.,.92));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.05),uAlfa);
  }
`,
          })
          const folhaO = new THREE.Mesh(g, fm)
          folhaO.frustumCulled = false
          folhaO.renderOrder = 56
          cena.add(folhaO)
          lixo.push(m, g, fm)
          return { tinta, folhaO, fm, linhas, some7 }
        })()

  let tocouP = -1
  const eP = new THREE.Euler()
  const qP = new THREE.Quaternion()
  const pA = new THREE.Vector3()
  const pB = new THREE.Vector3()

  const conta0 = (t: number, dt: number) => {
    const p = prologo.current
    if (!pro) {
      return
    }
    if (!p) {
      return void (pro.tinta.visible = pro.folhaO.visible = false)
    }
    if (p.pula > 0) {
      p.pula += dt
      p.salta = 0
    }
    if (!p.capa) {
      p.S += dt * (p.S < p.salta ? 7 : 1 + 2.8 * faixa(p.pula, 0.3, 0.9))
    }

    if (p.pula > 0.5) {
      p.S = Math.max(p.S, relogio(DESCE[0], 1, 0))
    }
    capaRef.current?.parentElement?.classList.toggle("nv-pulando", p.pula > 0)
    const S = p.S
    const T = (p.T = relogio(S))
    const foge = 1 - faixa(p.pula, 0, 0.5)
    const ma = (i: number, x: number, y: number, r: number, a: number, w = 0) => {
      manchas[i].set(x, y, r, a * foge)
      agua8[i] = w
    }
    const bal = (s: number, k: number) => Math.sin(t * 0.37 + s) * k
    const px = 2 * 6 * Math.tan((cam.fov * Math.PI) / 360) * (uniformes.uH.value / cv.height)
    const alto = passeio.emPe ? 0.17 : 0.14

    const nasce = faixa(T, 0.6, 3)
    const vai1 = faixa(T, 3.4, 8)
    const longe = faixa(T, 4, 9)
    ma(
      0,
      -0.115 - 0.05 * longe + bal(0, 0.006),
      alto + 0.03 + 0.1 * longe + bal(2, 0.006),
      0.165 * (0.35 + 0.65 * nasce) * (1 + 1.1 * vai1),
      nasce * Math.pow(1 - vai1, 1.6),
      vai1,
    )

    const L7 = pro.linhas
    const S7 = pro.some7
    const chega = faixa(T, 8, 10.4)
    const H = passeio.emPe ? 0.42 : 0.45
    const larg = H / 1.3
    const tenta = (a: number, b: number, ate: number) => ate * faixa(T, a, b)
    L7.fill(0)
    S7.fill(1)
    const uma = T < 12 ? 1 : 2
    const TORTA = [0.7, 0.82, 0.44]
    const torta = faixa(S, 28.2, 28.9) * (1 - faixa(S, 33.4, 34.2))
    const qual = S < 30.4 ? 0 : S < 31.9 ? 1 : 2
    if (T < 15.4) {
      L7[0] = uma === 1 ? tenta(10.3, 11.3, 0.62) : tenta(12.4, 13.2, 0.36)
      S7[0] = uma === 1 ? 1 - faixa(T, 11.4, 12) : 1 - faixa(T, 13.4, 14.3)
    } else if (S < 27.6) {
      for (let i = 0; i < 7; i++) {
        L7[i] = faixa(T, 16.6 + i * 0.5, 17.8 + i * 0.5)
      }
    } else {
      for (let i = 0; i < 7; i++) {
        L7[i] = S < 28.5 ? 1 : i < 3 ? TORTA[i] * faixa(S, 28.9 + i * 1.5, 30.3 + i * 1.5) : 0
        S7[i] = S < 28.5 ? 1 - faixa(S, 27.6, 28.4) : 1
      }
    }
    if (S > 14.8 && S < 19.6) {
      for (let i = 0; i < 2; i++) {
        L7[i] = 0.86 - i * 0.3
        S7[i] = faixa(S, 15.4, 15.9) * (1 - faixa(S, 18.4, 19.2))
      }
    }
    const solta = faixa(T, 22.4, 24.6)
    const voo2 = faixa(T, 31.6, 38.4)
    pro.fm.uniforms.uT.value = t
    pro.fm.uniforms.uOnda.value = 0.12 + 0.88 * solta
    pro.fm.uniforms.uAlfa.value = chega * foge * (1 - faixa(T, 37.6, 38.8))
    pro.folhaO.visible = pro.fm.uniforms.uAlfa.value > 0.004

    const fy = alto + 0.015 + 0.05 * (1 - chega) + solta * (0.02 + bal(1, 0.014)) + (passeio.emPe ? 0.03 : 0)
    eP.set(
      -0.1 + solta * (0.22 * Math.sin(t * 0.7) - 0.2),
      0.12 + solta * 0.5 * Math.sin(t * 0.43),
      -0.035 + solta * 0.14 * Math.sin(t * 0.56 + 1) + voo2 * 2.2,
    )
    pA.set(solta * bal(3, 0.03) * px, fy * px, -6)
      .applyQuaternion(cam.quaternion)
      .add(cam.position)
    pB.copy(passeio.andante.position)
    pB.y += 1.55
    pB.x += 0.45
    const sv2 = suave(voo2)
    pro.folhaO.position.lerpVectors(pA, pB, sv2)
    pro.folhaO.position.y += Math.sin(sv2 * Math.PI) * 0.8
    pro.folhaO.quaternion.copy(cam.quaternion).multiply(qP.setFromEuler(eP))
    pro.folhaO.scale.setScalar(mix(larg * px, 0.42, sv2))

    const pena = faixa(T, 8.8, 10.2)
    const lx = (k: number) => (-0.5 + 0.12 + 0.7 * k) * larg
    const ly = (i: number) => fy + (0.86 - i * 0.112 - 0.5) * H
    const escreve = L7[0] * (T < 15.4 ? 1 : 0)
    const sossega = faixa(T, 14.6, 16.4)
    const gx = mix(mix(0.115, lx(T < 11.9 || T >= 12.3 ? escreve : 0), pena), larg * 0.5 + 0.075, sossega)
    const gy = mix(
      mix(alto - 0.01, ly(0) + 0.012, pena) +
        0.03 * pena * (1 - faixa(T, 10, 10.3)) +
        0.02 * faixa(T, 11.5, 11.9) * (1 - faixa(T, 12, 12.4)),
      ly(5.6),
      sossega,
    )
    ma(
      1,
      mix(gx, lx(L7[qual]), torta) + bal(4, 0.005) * (1 - pena),
      mix(gy, ly(qual) + 0.012 + 0.004 * Math.sin(S * 7) * torta, torta) + bal(5, 0.005) * (1 - pena),
      mix(0.15 * (0.35 + 0.65 * faixa(T, 1.2, 3.6)), mix(0.0115, 0.019, sossega), pena),
      faixa(T, 1.2, 3) * (1 - faixa(T, 22.4, 23.8)),
    )

    const ordem = [3, 2, 4, 5, 1, 6, 0, 7]
    PORTAIS.forEach((_, j) => {
      const o = ordem[j]
      const n = faixa(T, 28.4 + o * 0.42, 30 + o * 0.42)
      const a = (o - 3.5) / 3.5
      const L0 = Math.min(0.62, (cv.width / uniformes.uH.value) * 0.4)
      const q = passeio.naTela(pA.copy(alvosPortal[j]).setY(alvosPortal[j].y + (j ? 5.6 : 9) * (passeio.emPe ? 0.6 : 1)))
      const k = faixa(T, 32.4 + o * 0.16, 37.4 + o * 0.16)
      const pr = cv.width / passeio.largura
      const de3 = o < 4 ? -1 : 1
      const x0 = (passeio.emPe ? a * L0 : de3 * (0.29 + 0.145 * (o < 4 ? 3 - o : o - 4))) + bal(o, 0.006)
      const y0 = alto + (passeio.emPe ? 0.35 - 0.13 * a * a : 0.12 - 0.065 * (o < 4 ? 3 - o : o - 4)) + bal(o + 3, 0.007)
      const x1 = (q.x * pr - cv.width / 2) / uniformes.uH.value
      const y1 = (cv.height / 2 - q.y * pr) / uniformes.uH.value
      ma(
        j + 2,
        mix(x0, x1, k),
        mix(y0, y1, k),
        (passeio.emPe ? 0.045 : 0.066) * (0.3 + 0.7 * n) * (1 + 1.1 * faixa(T, 35.6 + o * 0.16, 39 + o * 0.16)),
        n * 0.92 * (1 - faixa(T, 36 + o * 0.16, 39 + o * 0.16)),
        faixa(T, 35.6 + o * 0.16, 38.6 + o * 0.16),
      )
      if (n > 0.02 && tocouP < o && T < 34 && !p.pula) {
        tocouP = o
        som.current?.acende([0, 1, 2, 3, 4, 5, 6, 7][o])
      }
    })
    pro.tinta.visible = !p.capa

    CONTO.forEach((f, i) => {
      const n = contoRef.current[i]
      if (!n) {
        return
      }
      const a = faixa(S, f.de, f.de + 1.7)
      const b = faixa(S, f.ate - 0.8, f.ate)
      const o = Math.min(a * 1.6, 1) * (1 - b) * foge
      passeio.mostra(n, o)
      n.style.setProperty("--k", (a * 100).toFixed(1) + "%")
      n.style.transform = `translate(-50%,${((1 - a) * 14 - b * 10).toFixed(1)}px)`
    })
    if (T >= DESCE[1]) {
      prologo.current = null
      setFase("fim")
      tocouP = -1
    }
  }

  adianta.current = () => {
    const p = prologo.current
    if (!p || p.capa || p.pula || p.S < p.salta) {
      return
    }
    const q = CONTO.find((f) => f.de - 0.7 > p.S)
    if (q) {
      p.salta = q.de - 0.6
    }
  }

  yield
  return { veuM, veu, pA, conta0 }
}

export type Abertura = Entrega<typeof montaAbertura>
