import * as THREE from "three"
import type { Chao } from "../base/chao"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { LEVE } from "../../figuras/menina"

export function montaAcabamento(cenario: Base & Terreno & Materiais & Chao) {
  const { passeio, base, lixo, cena, cam, renderizador, uniformes, fundoG } = cenario
  const simples = matchMedia("(pointer: coarse)").matches
  const olharB = { value: new THREE.Vector2() }
  const folha = (base.folha ??= new THREE.WebGLRenderTarget(4, 4, {
    samples: 4,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
  }))
  const janela = (base.janela ??= new THREE.WebGLRenderTarget(4, 4, { samples: 4 }))

  const banhoM = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    defines: simples ? {} : { CERDA: 1 },
    uniforms: { ...uniformes, uOlhar: olharB, uCena: { value: folha.texture } },
    vertexShader: `
void main() {
    gl_Position=vec4(position.xy,0.,1.);
  }
`,
    fragmentShader: `
uniform sampler2D uRuido,uCena;
  uniform vec2 uTela,uOlhar;
  uniform float uH;
  vec4 rd(vec2 p) {
    return texture2D(uRuido,p);
  }
  float lu(vec3 c) {
    return dot(c,vec3(.3,.55,.15));
  }
  void main() {
    vec2 q=gl_FragCoord.xy/uH, m=q+uOlhar*.6;
    vec2 o=(rd(q*1.5).xy-.5)*.0052+(rd(q*5.5+.3).yz-.5)*.0026;
    vec2 uv=gl_FragCoord.xy/uTela+o*uH/uTela;
    vec4 c4=texture2D(uCena,uv);
    vec3 c=c4.rgb;
    float ela=smoothstep(0.,.6,1.-c4.a);
#ifdef CERDA
    vec2 px=vec2(uH/820.)/uTela;
    vec3 S=vec3(0.);
    float W=0.;
    for(int i=0;i<4;i++) {
      vec2 s=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);
      vec3 a=c, b=c*c;
      for(int k=1;k<9;k++) {
        vec3 x=texture2D(uCena,uv+s*px*vec2(float(k%3),float(k/3))).rgb;
        a+=x;
        b+=x*x;
      }
      a/=9.;
      b=abs(b/9.-a*a);
      float w=1./(1.+pow(1100.*(b.r+b.g+b.b),2.));
      S+=a*w;
      W+=w;
    }
    c=mix(c,S/W,.88-.6*ela);
#endif
    vec3 b1=textureLod(uCena,uv,2.6).rgb, b2=textureLod(uCena,uv,4.6).rgb;
    float molha=smoothstep(.50,.72,rd(m*.55).x);
    c=mix(c,b1,.42*molha*(1.-.8*ela));
    float beira=clamp(lu(b1)-lu(c),0.,.16)*1.1+clamp(lu(b2)-lu(c),0.,.2)*.22;
    c*=1.-beira*.72;
    float g1=rd(m*.42+.2).y-.5, g2=rd(m*1.6).z-.5, pa=rd(gl_FragCoord.xy*.0061).w-.5;
    float dens=.86+g1*.46+g2*.26+pa*.34;
    c=c-(c-c*c)*(dens-1.);
    gl_FragColor=vec4(c,1.);
  }
`,
  })

  const banho = new THREE.Mesh(fundoG, banhoM)
  const cenaB = new THREE.Scene()
  banho.frustumCulled = false
  cenaB.add(banho)
  lixo.push(banhoM)
  passeio.miudas = []
  let vezM = 0
  passeio.metroPeneira = NaN
  const vM = new THREE.Vector3()

  const juntaMiudas = () => {
    passeio.miudas = []
    cena.traverse((o) => {
      const m = o as THREE.Mesh
      if (m.geometry && m.frustumCulled && !(o as THREE.InstancedMesh).isInstancedMesh) {
        passeio.miudas.push(m)
      }
    })
  }

  const peneira = () => {
    const salto = Math.abs(passeio.metro - passeio.metroPeneira) > 4
    const passo = salto || Number.isNaN(passeio.metroPeneira) ? 1 : 8
    const f = folha.height / 2 / Math.tan((cam.fov * Math.PI) / 360)
    passeio.metroPeneira = passeio.metro
    vezM++
    for (let i = passo === 1 ? 0 : vezM % passo; i < passeio.miudas.length; i += passo) {
      const m = passeio.miudas[i]
      const g = m.geometry
      if (!g.boundingSphere) {
        g.computeBoundingSphere()
      }
      const b = g.boundingSphere!
      vM.copy(b.center).applyMatrix4(m.matrixWorld)
      m.layers.mask =
        b.radius * m.matrixWorld.getMaxScaleOnAxis() * f <
        (!LEVE ? 1.1 : (m as unknown as THREE.Line).isLine ? 16 : 2.6) * vM.distanceTo(cam.position)
          ? 0
          : 1
    }
  }

  const pintaTudo = (extra = 0) => {
    peneira()
    olharB.value.copy(uniformes.uOlhar.value)
    olharB.value.x += extra
    renderizador.setRenderTarget(folha)
    renderizador.render(cena, cam)
    renderizador.setRenderTarget(null)
    renderizador.render(cenaB, cam)
  }

  return { simples, folha, janela, juntaMiudas, pintaTudo }
}

export type Acabamento = ReturnType<typeof montaAcabamento>
