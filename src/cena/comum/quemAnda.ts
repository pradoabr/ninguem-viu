import * as THREE from "three"
import { lugar } from "../../caminho/trilho"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Base, Entrega } from "../contexto"
import { criaMenina } from "../../figuras/menina"
import { COMUM } from "../../pintura/shaders"

export function* montaQuemAnda(cenario: Base & Terreno & Materiais & Plantio) {
  const { mundo, passeio, lixo, cena, relevo, cam, ACHADOS, uniformes, molda, marcos, semear } = cenario
  const menina = criaMenina(uniformes, lixo)
  passeio.andante = new THREE.Group()
  menina.o.scale.setScalar(1.64)
  passeio.andante.add(menina.o)
  cena.add(passeio.andante)
  passeio.andante.userData.quem = "menina"

  if (location.search.includes("depura")) {
    ;((window as never as { nv: Record<string, object> }).nv ??= {})[mundo] = {
      cena,
      relevo,
      marcos,
      lugar,
      cam: () => cam.position.toArray(),
      ela: () => {
        const q = passeio.naTela(passeio.andante.position.clone())
        return [q.x, q.y, q.prof, passeio.andante.rotation.y, passeio.euler.y]
      },
      d: () => passeio.metro,
      cais: () => {
        const b = cena.children.find((o) => o.userData.quem === "Balu")
        return [...passeio.andante.position.toArray(), ...(b?.position.toArray() ?? [0, 0, 0]), passeio.banco.u, passeio.banco.b]
      },
      paraY: (x: number) => passeio.paraY(x),
      passo: () => passeio.posB,
      achados: ACHADOS.map((a) => a.d),
      paradasDe: () => ACHADOS.filter((a) => a.p === undefined).map((a) => passeio.paraEm(a)),
    }
  }

  const sombraM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -8,
    uniforms: { ...uniformes, uF: { value: 1 } },
    vertexShader: `
varying vec2 vUv;
  void main() {
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform float uF;
  varying vec2 vUv;
  void main() {
    vec2 p=(vUv-.5)*2.;
    float e=length(p)+(rd(vUv*.3).x-.5)*.5;
    gl_FragColor=vec4(vira(mix(uSombra,uTraco,.45)),smoothstep(.85,.25,e)*.5*uF);
  }
`,
  })

  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9).rotateX(-Math.PI / 2), sombraM)
  lixo.push(sombraM, sombra.geometry)
  cena.add(sombra)
  yield
  for (const f of molda) {
    yield* f()
    yield
  }
  yield* semear()
  molda.length = 0
  return { menina, sombraM, sombra }
}

export type QuemAnda = Entrega<typeof montaQuemAnda>
