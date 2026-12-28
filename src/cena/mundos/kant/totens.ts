import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Bocas } from "../../base/bocas"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { PORTAIS } from "../../../pensadores/portais"
import { COMUM } from "../../../pintura/shaders"
import { faixa, mix, suave } from "../../../util/conta"

type Totem = { g: THREE.Group; boca: THREE.Mesh; m: THREE.ShaderMaterial; abre: (k: number) => void; z: number; topo?: number }

export function montaTotens(cenario: Base & Terreno & Materiais & Pecas & Bocas) {
  const { passeio, lixo, relevo, subidas, uniformes, pinta, poe, extruda, arcoForma, bocaG, tunel, breuG } = cenario
  const alvosPortal: THREE.Vector3[] = []
  const alvosNome: THREE.Vector3[] = []
  const totens: (Totem | null)[] = []
  const paraJuntar: THREE.Group[] = []

  const fazBoca = (forma: THREE.BufferGeometry, topo: number) => {
    const m = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: { ...uniformes, uJan: { value: null }, uF: { value: 0 }, uTopo: { value: topo } },
      vertexShader: `
varying vec2 vP;
  varying float vD;
  void main() {
    vP=position.xy;
    vec4 v=modelViewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} uniform sampler2D uJan;
  uniform float uF,uTopo,uPerto;
  varying vec2 vP;
  varying float vD;
  void main() {
    vec4 k=texture2D(uJan,gl_FragCoord.xy/uTela);
    float f=.8*pow(smoothstep(14.,uPerto,vD),.9);
    vec3 c=mix(k.rgb,vira(ceuBase(gl_FragCoord.xy)),f);
    float a=uF;
    if(uTopo>0.) a*=smoothstep(uTopo,uTopo-3.4,vP.y+3.*(rd(vP*.06).x-.5));
    gl_FragColor=vec4(c,a>.999?k.a:a);
  }
`,
    })
    const q = new THREE.Mesh(forma, m)
    q.renderOrder = 4
    q.visible = false
    lixo.push(m, forma)
    return q
  }

  const emPe0 = innerWidth < innerHeight

  PORTAIS.forEach((k, i) => {
    const g = new THREE.Group()
    const m = pinta({ tinta: k.cor })
    const t = pinta({ tinta: k.cor }, true)
    if (k.id === "kant") {
      passeio.kantG = g
      g.add(poe(extruda(arcoForma(8.4, 8.8, 5, 7.4), 3), m, t))
      const an = extruda(arcoForma(2, 2.7, 1.2, 2.1), 1.7)
      ;[4, 3, 2, 1].forEach((n, a) => {
        for (let j = 0; j < n; j++) {
          const q = poe(an, m, t)
          q.position.set((j - (n - 1) / 2) * 2.05, 8.8 + a * 2.7, 0)
          g.add(q)
        }
      })
      const pt = poe(new THREE.ConeGeometry(0.5, 4, 14), m, t)
      pt.position.y = 21.5
      g.add(pt)
    }
    if (k.id === "platao") {
      g.add(poe(bocaG(2.3, 4.6, 8, 12.5, 8, 2), m, t, 42))
    }
    if (k.id === "nietzsche") {
      for (const [ra, tu] of [
        [4.6, 0.62],
        [3.3, 0.2],
        [2.3, 0.1],
      ]) {
        const an = poe(new THREE.TorusGeometry(ra, tu, 14, 80), m, t, 60)
        an.position.y = 10.6
        an.rotation.y = (4.6 - ra) * 0.28
        g.add(an)
      }
      const roda = g.children.slice() as THREE.Mesh[]
      const boca = fazBoca(new THREE.CircleGeometry(4.25, 48), 0)
      boca.position.set(0, 10.6, -1.6)
      boca.scale.setScalar(1.08)
      g.add(boca)
      const pe = poe(
        new THREE.LatheGeometry(
          [
            [1.5, 0],
            [1.5, 0.5],
            [0.8, 1],
            [0.6, 3],
            [0.95, 3.1],
            [0.95, 3.4],
            [0.55, 3.5],
            [0.5, 5.6],
            [1.1, 5.9],
            [1.1, 6.1],
            [0, 6.2],
          ].map(([x, y]) => new THREE.Vector2(x, y)),
          24,
        ),
        m,
        t,
      )
      g.add(pe)

      totens[i] = {
        g,
        boca,
        m: boca.material as THREE.ShaderMaterial,
        z: 0,
        abre: (k) => {
          pe.position.y = -7.5 * k
          boca.position.y = mix(10.6, 3.5, k)
          boca.position.z = -1.6 * (1 - k)
          boca.scale.setScalar(mix(1.08, 1, k))
          roda.forEach((q, j) => {
            q.position.y = boca.position.y
            q.scale.setScalar(mix(1, 4.6 / [4.6, 3.3, 2.3][j], k))
            q.rotation.y = [0, 0.364, 0.644][j] * (1 - k)
          })
        },
      }
    }
    if (k.id === "sartre") {
      const folhasP: THREE.Mesh[] = []
      const boca = fazBoca(new THREE.PlaneGeometry(1, 14).translate(0, 3.6, 0), 10.6)
      g.add(boca)

      totens[i] = {
        g,
        boca,
        m: boca.material as THREE.ShaderMaterial,
        z: 0,
        topo: 10.6,
        abre: (k) => {
          const x = mix(0.75, 1.9, k)
          folhasP.forEach((q, j) => (q.position.x = (j ? 1 : -1) * x))
          boca.scale.x = 2 * x + 0.9
        },
      }
      for (const s of [-1, 1]) {
        const f = new THREE.Shape()
        f.moveTo(0, 0)
        f.lineTo(3, 0)
        f.lineTo(2.6, s < 0 ? 15 : 12)
        f.lineTo(0.2, s < 0 ? 13.2 : 10.4)
        f.closePath()
        const q = poe(extruda(f, 2), m, t)
        q.scale.x = s
        q.position.x = s * 0.75
        q.rotation.y = s * 0.16
        g.add(q)
        folhasP.push(q)
      }
      totens[i]!.abre(0)
    }
    if (k.id === "montaigne") {
      const cil = (a: number, b: number, h: number, y: number, x = 0, zz = 0, n = 28) => {
        const q = poe(new THREE.CylinderGeometry(a, b, h, n), m, t)
        q.position.set(x, y, zz)
        g.add(q)
      }
      cil(3.5, 3.8, 10.4, 5.2)
      cil(3.85, 3.6, 0.7, 10.5)
      cil(0.02, 4.5, 4.8, 13.2)
      cil(1.35, 1.5, 8.6, 4.3, 3.7, -1.3, 18)
      cil(0.02, 1.8, 2.6, 9.9, 3.7, -1.3, 18)
      const jan = pinta({ tinta: ["#ffdf9a", "#c98a3c"] })
      const marco = poe(extruda(arcoForma(4.7, 7.7, 3.5, 6.5), 1.1), m, t)
      marco.position.z = 3.65
      g.add(marco)
      for (const a of [-0.62, 0.62]) {
        const q = poe(new THREE.BoxGeometry(0.75, 1.3, 0.2), jan, t)
        q.position.set(Math.sin(a) * 3.58, 8.9, Math.cos(a) * 3.58)
        q.rotation.y = a
        g.add(q)
      }
      const arco = (x0: number, x1: number) => {
        const f = new THREE.Shape()
        f.moveTo(x0, -0.4)
        f.lineTo(x1, -0.4)
        for (let n = 0; n <= 16; n++) {
          const x = mix(x1, x0, n / 16)
          f.lineTo(x, 4.75 + Math.sqrt(Math.max(0, 1.75 * 1.75 - x * x)))
        }
        f.closePath()
        return f
      }
      const boca = fazBoca(new THREE.PlaneGeometry(3.7, 7.1).translate(0, 3.15, 0), 0)
      boca.position.z = 3.98
      g.add(boca)
      const mad = pinta({ tinta: ["#a5694a", "#4f2822"] })
      const folhasM = [-1, 1].map((l) => {
        const e = new THREE.Group()
        const q = poe(extruda(arco(l < 0 ? -1.74 : 0.01, l < 0 ? -0.01 : 1.74), 0.14), mad, t)
        q.position.x = -l * 1.75
        e.add(q)
        e.position.set(l * 1.75, 0, 4.12)
        for (const y of [1, 3.6]) {
          const f = poe(new THREE.BoxGeometry(1.3, 0.16, 0.08), t, t)
          f.position.set(-l * 0.72, y, 0.1)
          e.add(f)
        }
        g.add(e)
        return e
      })
      totens[i] = {
        g,
        boca,
        m: boca.material as THREE.ShaderMaterial,
        z: 3.98,
        abre: (q) => folhasM.forEach((e, n) => (e.rotation.y = (n ? 1 : -1) * 1.95 * q)),
      }
    }
    if (k.id === "schopenhauer") {
      for (const l of [-1, 1]) {
        const q = poe(
          new THREE.LatheGeometry(
            [
              [0.62, 0],
              [0.62, 0.3],
              [0.34, 0.6],
              [0.24, 1.2],
              [0.2, 11],
              [0.36, 11.3],
              [0.36, 11.6],
              [0, 12.5],
            ].map(([x, y]) => new THREE.Vector2(x, y)),
            18,
          ),
          m,
          t,
        )
        q.position.x = l * 3.35
        g.add(q)
      }
      const barra = poe(new THREE.CylinderGeometry(0.15, 0.15, 7.6, 12).rotateZ(Math.PI / 2), m, t)
      barra.position.y = 10.4
      g.add(barra)
      const boca = fazBoca(new THREE.PlaneGeometry(6.4, 10.9).translate(0, 4.95, 0), 0)
      g.add(boca)
      const pg2 = new THREE.PlaneGeometry(3.25, 9.7, 60, 12).translate(1.62, -4.85, 0)
      const a = pg2.attributes.position as THREE.BufferAttribute
      for (let n = 0; n < a.count; n++) {
        const x = a.getX(n)
        const y = a.getY(n)
        a.setZ(n, 0.35 + 0.17 * Math.sin(x * 7.2 + 0.4 * Math.sin(y * 0.4)))
        if (y > -0.1) {
          a.setY(n, -0.1 * Math.abs(Math.sin(x * 2.9)))
        }
      }
      pg2.computeVertexNormals()
      const pn = pinta({ tinta: ["#c9b9e6", "#5b4794"] })
      const panos = [-1, 1].map((l) => {
        const q = new THREE.Mesh(pg2, pn)
        lixo.push(pg2)
        const e = new THREE.Group()
        e.add(q)
        e.position.set(l * 3.25, 10.4, 0)
        if (l > 0) {
          q.scale.x = -1
        }
        g.add(e)
        return e
      })
      totens[i] = {
        g,
        boca,
        m: boca.material as THREE.ShaderMaterial,
        z: 0,
        abre: (q) => panos.forEach((e) => (e.scale.x = mix(1.01, 0.16, q))),
      }
    }
    if (k.id === "confucio") {
      const palha = pinta({ tinta: ["#e6cf96", "#8f7040"] })
      const palha2 = pinta({ tinta: ["#d8bb7c", "#7f6035"] })
      const corda1 = pinta({ tinta: ["#c9574a", "#6d2024"] })
      const tiraG = new THREE.BoxGeometry(0.56, 10.4, 0.16)
      const fundoG = new THREE.BoxGeometry(0.56, 1, 0.16)
      const risco = pinta({ tinta: ["#3b4a4a", "#1c2628"] })

      for (const l of [-1, 1]) {
        const q = poe(new THREE.CylinderGeometry(0.98, 0.98, 10.9, 30), m, t, 60)
        q.position.set(l * 4.15, 5.4, 0)
        g.add(q)
        for (const y of [2.6, 8]) {
          const c = poe(new THREE.TorusGeometry(1.0, 0.09, 8, 34).rotateX(Math.PI / 2), corda1, t, 90)
          c.position.set(l * 4.15, y, 0)
          g.add(c)
        }
        for (const y of [0.1, 10.9]) {
          const c = poe(new THREE.CylinderGeometry(0.6, 0.6, 0.3, 24), palha, t, 60)
          c.position.set(l * 4.15, y, 0)
          g.add(c)
        }
        for (let n = 0; n < 9; n++) {
          const a = -1.2 + n * 0.3
          const c = poe(new THREE.BoxGeometry(0.03, 10.6, 0.03), t, t, 90)
          c.position.set(l * 4.15 + Math.sin(a) * 0.985, 5.4, Math.cos(a) * 0.985)
          g.add(c)
        }
      }

      for (let n = 0; n < 11; n++) {
        const x = (n - 5) * 0.6
        const alto2 = Math.abs(x) > 2.05 ? 10.4 : 2.1
        const q = poe(fundoG, n % 2 ? palha : palha2, t)
        q.scale.y = alto2
        q.position.set(x, 10.6 - alto2 / 2, -0.12)
        g.add(q)
        if (alto2 < 3) {
          const c = poe(new THREE.BoxGeometry(0.6, 0.12, 0.22), corda1, t, 90)
          c.position.set(x, 9.6, -0.1)
          g.add(c)
        }
      }
      const boca = fazBoca(new THREE.PlaneGeometry(4.3, 8.9).translate(0, 4.05, 0), 0)
      boca.position.z = 0
      g.add(boca)
      const tiras = Array.from({ length: 8 }, (_, n) => {
        const e = new THREE.Group()
        const x = (n - 3.5) * 0.6
        const s = Math.sign(x)
        const ordem1 = Math.floor(Math.abs(x) / 0.6)
        const q = poe(tiraG, n % 2 ? palha2 : palha, t)
        q.position.y = 5.2
        e.add(q)
        for (const y of [2.6, 8]) {
          const c = poe(new THREE.BoxGeometry(0.62, 0.12, 0.24), corda1, t, 90)
          c.position.y = y
          e.add(c)
        }
        for (let w = 0; w < 9; w++) {
          if ((w * 7 + n * 3) % 5 === 0) {
            continue
          }
          const c = poe(new THREE.BoxGeometry(0.16 + ((w * 3 + n) % 3) * 0.05, 0.05, 0.02), risco, risco, 90)
          c.position.set(0.02 * ((w + n) % 3), 3.2 + w * 0.5, 0.09)
          c.rotation.z = (((w * 5 + n * 2) % 5) - 2) * 0.09
          e.add(c)
        }
        e.position.set(x, 0, 0.22)
        g.add(e)
        return { e, x, s, k: ordem1 }
      })
      totens[i] = {
        g,
        boca,
        m: boca.material as THREE.ShaderMaterial,
        z: 0,
        abre: (q) =>
          tiras.forEach(({ e, x, s, k: o1 }) => {
            const u = suave(faixa(q, (3 - o1) * 0.12, 0.64 + (3 - o1) * 0.12))
            e.position.x = mix(x, s * (2.42 + o1 * 0.17), u)
            e.position.z = 0.22 + 0.17 * u * (4 - o1) * 0.6
            e.rotation.y = s * 0.5 * Math.sin(u * Math.PI)
          }),
      }
      totens[i]!.abre(0)
    }
    if (k.id === "maquiavel") {
      const arcoP = (larg: number, alto: number, vao: number, vaoA: number) => {
        const f = new THREE.Shape()
        f.moveTo(-larg / 2, 0)
        f.lineTo(-larg / 2, alto)
        f.lineTo(larg / 2, alto)
        f.lineTo(larg / 2, 0)
        f.lineTo(vao / 2, 0)
        f.lineTo(vao / 2, vaoA - vao / 2)
        f.absarc(0, vaoA - vao / 2, vao / 2, 0, Math.PI, false)
        f.lineTo(-vao / 2, 0)
        f.closePath()
        return f
      }
      const bl = (w: number, h: number, dd: number, x: number, y: number, zz = 0, mm = m) => {
        const q = poe(new THREE.BoxGeometry(w, h, dd), mm, t)
        q.position.set(x, y, zz)
        g.add(q)
        return q
      }
      const ameia = (larg: number, y: number, zz: number, n: number, e: number, x0 = 0) => {
        for (let n1 = 0; n1 < n; n1++) {
          for (const s of [-1, 1]) {
            bl(e, e * 1.35, 0.3, x0 + (n1 - (n - 1) / 2) * (larg / n), y, s * zz)
          }
        }
      }
      g.add(poe(extruda(arcoP(9.4, 9.6, 3.9, 7.2), 3.2), m, t))
      bl(10.2, 0.4, 4, 0, 9.7)
      for (let n = 0; n < 9; n++) {
        for (const s of [-1, 1]) {
          bl(0.34, 0.8, 0.5, (n - 4) * 1.14, 9.3, s * 1.75)
        }
      }
      bl(10.2, 1, 4, 0, 10.4)
      ameia(10.2, 11.45, 1.85, 7, 0.84)

      bl(2.5, 7.4, 2.3, 1.7, 13.6)
      bl(3.2, 0.9, 3, 1.7, 17.6)
      ameia(3.2, 18.4, 1.35, 4, 0.5, 1.7)
      for (const x of [-0.8, 0.8]) {
        for (const zz of [-0.7, 0.7]) {
          bl(0.28, 1.9, 0.28, 1.7 + x, 18.9, zz)
        }
      }
      const pt = poe(new THREE.ConeGeometry(1.7, 1.7, 4).rotateY(Math.PI / 4), m, t)
      pt.position.set(1.7, 20.6, 0)
      g.add(pt)

      for (let n = 0; n < 11; n++) {
        const a = ((n + 0.5) / 11) * Math.PI
        const q = bl(0.62, 0.98, 0.3, Math.cos(a) * 2.42, 5.25 + Math.sin(a) * 2.42, 1.66)
        q.rotation.z = a - Math.PI / 2
      }
      for (const s of [-1, 1]) {
        for (let n = 0; n < 5; n++) {
          bl(n % 2 ? 0.8 : 1.12, 0.92, 0.3, s * (n % 2 ? 2.4 : 2.56), 0.5 + n * 1, 1.66)
        }
      }
      const jan = pinta({ tinta: ["#ffdf9a", "#c98a3c"] })
      for (const x of [-3.3, 3.3]) {
        bl(0.85, 1.5, 0.14, x, 6.6, 1.62, jan)
        bl(1.15, 0.2, 0.4, x, 5.75, 1.7)
        bl(0.1, 1.5, 0.2, x, 6.6, 1.64)
      }
      const boca = fazBoca(new THREE.PlaneGeometry(4.1, 7.6).translate(0, 3.4, 0), 0)
      boca.position.z = 0
      g.add(boca)
      const ferro = pinta({ tinta: ["#5b5a66", "#20202c"] })
      const grade = new THREE.Group()
      const barra1 = new THREE.CylinderGeometry(0.085, 0.085, 7.2, 8)
      const ponta1 = new THREE.ConeGeometry(0.14, 0.42, 8).rotateX(Math.PI)
      for (let n = 0; n < 7; n++) {
        const x = (n - 3) * 0.56
        const q = poe(barra1, ferro, t, 60)
        const c = poe(ponta1, ferro, t, 60)
        q.position.set(x, 3.8, 0)
        c.position.set(x, 0.05, 0)
        grade.add(q, c)
      }
      for (let n = 0; n < 7; n++) {
        const q = poe(new THREE.BoxGeometry(3.9, 0.12, 0.14), ferro, t)
        q.position.y = 0.8 + n * 1.02
        grade.add(q)
      }
      grade.position.z = 0.9
      g.add(grade)
      totens[i] = {
        g,
        boca,
        m: boca.material as THREE.ShaderMaterial,
        z: 0,
        abre: (q) => {
          grade.position.y = 6.75 * q
          grade.scale.y = 1
          grade.children.forEach((c) => (c.visible = c.position.y + grade.position.y < 9.2))
        },
      }
    }
    const p = lugar(k.d[emPe0 ? 1 : 0], k.lado[emPe0 ? 1 : 0], 0)
    g.position.set(p.x, relevo(p.x, p.z) - 0.2, p.z)
    if (i) {
      g.rotation.y = -Math.atan2(p.x, 60) * 0.8
    }
    if (emPe0 && i) {
      g.scale.setScalar(i > 5 ? 0.38 : i > 3 ? 0.44 : 0.64)
    }
    passeio.palco.add(g)
    if (/kant|montaigne|confucio|maquiavel/.test(k.id)) {
      paraJuntar.push(g)
    }
    if (k.id === "platao") {
      tunel(g)
      const boca = fazBoca(breuG(2.95, 5.4, -3), 0)
      boca.position.z = -1
      g.add(boca)
      totens[i] = { g, boca, m: boca.material as THREE.ShaderMaterial, z: -1, abre: () => {} }
    }
    const sb = emPe0 ? undefined : subidas.find((q) => q.id === k.id)
    alvosNome.push(
      sb
        ? new THREE.Vector3(sb.x + sb.nx * (sb.pe + 1), 0.1, sb.z + sb.nz * (sb.pe + 1))
        : new THREE.Vector3(p.x, g.position.y + 0.2, p.z + 2),
    )
    alvosPortal.push(new THREE.Vector3(p.x, g.position.y + (i ? 0.2 : 0.2), p.z + 2))
  })

  return { alvosPortal, alvosNome, totens, paraJuntar, emPe0 }
}

export type Totens = ReturnType<typeof montaTotens>
