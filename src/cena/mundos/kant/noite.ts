import * as THREE from "three"
import { CHAO, lugar } from "../../../caminho/trilho"
import type { Bocas } from "../../base/bocas"
import type { Terreno } from "../../base/terreno"
import type { Base, Entrega } from "../../contexto"
import type { Totens } from "./totens"

export function* montaNoite(cenario: Base & Terreno & Bocas & Totens) {
  const { passeio, lixo, acasoPedras, emPe0 } = cenario
  const estG = new THREE.BufferGeometry()

  {
    const p: number[] = []
    const s: number[] = []
    for (let i = 0; i < 900; i++) {
      const a = (acasoPedras() - 0.5) * 2.6
      const h = Math.pow(acasoPedras(), 1.3) * 1.25 + 0.03
      const R0 = 300
      p.push(Math.sin(a) * Math.cos(h) * R0, Math.sin(h) * R0, -Math.cos(a) * Math.cos(h) * R0)
      s.push(0.6 + Math.pow(acasoPedras(), 4) * 3)
    }
    estG.setAttribute("position", new THREE.Float32BufferAttribute(p, 3))
    estG.setAttribute("aT", new THREE.Float32BufferAttribute(s, 1))
  }

  const estM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uN: { value: 0 }, uP: { value: 1 } },
    vertexShader: `
attribute float aT;
  uniform float uP;
  varying float vT;
  void main() {
    vT=aT;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_PointSize=(1.2+aT)*uP;
  }
`,
    fragmentShader: `
uniform float uN;
  varying float vT;
  void main() {
    float d=length(gl_PointCoord-.5);
    gl_FragColor=vec4(.95,.96,.9,smoothstep(.5,.1,d)*uN*min(1.,.35+vT*.3));
  }
`,
  })

  const estrelas = new THREE.Points(estG, estM)
  estrelas.frustumCulled = false
  passeio.palco.add(estrelas)
  lixo.push(estG, estM)
  const constG = new THREE.BufferGeometry()
  const noG = new THREE.BufferGeometry()

  {
    const p: number[] = []
    const no: number[] = []
    const base = 26
    const u = 7.2
    ;[5, 4, 3, 2, 1].forEach((n, a) => {
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * u * 1.12
        const y = base + a * u * 1.12
        const w = u * 0.4
        const q = [
          [x - w, y],
          [x - w, y + u * 0.45],
        ]
        for (let j = 1; j <= 7; j++) {
          q.push([x - Math.cos((j / 8) * Math.PI) * w, y + u * 0.45 + Math.sin((j / 8) * Math.PI) * w])
        }
        q.push([x + w, y + u * 0.45], [x + w, y])
        for (let j = 1; j < q.length; j++) {
          p.push(q[j - 1][0], q[j - 1][1], 0, q[j][0], q[j][1], 0)
        }
        for (const j of [0, 1, 5, 9, 10]) {
          no.push(q[j][0], q[j][1], 0)
        }
      }
    })
    constG.setAttribute("position", new THREE.Float32BufferAttribute(p, 3))
    noG.setAttribute("position", new THREE.Float32BufferAttribute(no, 3))
    noG.setAttribute("aT", new THREE.Float32BufferAttribute(new Array(no.length / 3).fill(3.4), 1))
  }

  const constM = new THREE.LineBasicMaterial({ color: "#dfeaf0", transparent: true, opacity: 0.5, depthWrite: false })
  const noM = estM.clone()
  const constel = new THREE.Group()
  constel.add(new THREE.LineSegments(constG, constM), new THREE.Points(noG, noM))
  {
    const a = lugar(CHAO, 0, 0)
    const b = lugar(CHAO + 15, 0, 0)
      .sub(a)
      .normalize()
    constel.position.copy(a).addScaledVector(b, 125)
    constel.rotation.y = Math.atan2(-b.x, -b.z)
    constel.position.y = emPe0 ? 4 : -8
    constel.scale.setScalar(emPe0 ? 0.85 : 1)
  }
  passeio.palco.add(constel)
  lixo.push(constG, constM, noG, noM)
  yield
  return { estM, estrelas, constG, noG, constM, noM, constel }
}

export type Noite = Entrega<typeof montaNoite>
