import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { LivroAberto } from "../../base/livro"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { FerramentasMaquiavel } from "./ferramentas"
import type { Punhado } from "../../tipos"
import { limita, mix } from "../../../util/conta"

export function* montaArqueiros(
  cenario: Base &
    Terreno &
    Materiais &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    LivroAberto &
    Moldes &
    Letreiros &
    Gente &
    FerramentasMaquiavel,
) {
  const {
    passeio,
    site,
    calmo,
    poe,
    matriz,
    reserva,
    V3,
    livre,
    punhado,
    lugarNovo,
    tinge,
    guardaGeo,
    caixaGeo,
    noChao,
    escuro,
    escuroL,
    vivos,
    fixa,
    luzM,
    acasoPlantas,
    tingeF,
    arvore,
    rubro,
    rubroL,
    ouro,
    ouroL,
    funde,
    livroAoVento,
    cipreste,
    lateS,
    criaGente,
    madeiraM,
    panosM,
  } = cenario
  const { som } = site
  const g = lugarNovo(300, 440)
  const Pl = punhado(...tinge("#e6c67f", "#94692c"))
  const Ma = punhado(...madeiraM)
  const Ru = punhado(rubro, rubroL)
  const Br = punhado(...tinge("#fbf4e4", "#b3a792"))
  const Ou = punhado(ouro, ouroL)
  const Ha = punhado(...tinge("#8fa35e", "#3f5a33", true), true)
  const Pp = [punhado(...tinge("#e05a43", "#8a1f22", true), true), punhado(...tinge("#8f74c4", "#3f2f72", true), true)]
  const TIRO = [
    [337.5, -6.6, 353, -11.8],
    [344.5, 6.8, 361, 12.2],
    [357.5, -6.8, 373, -12.6],
    [364.5, 7, 381, 12.8],
  ] as const
  const setas: {
    o: THREE.Group
    a: THREE.Vector3
    b: THREE.Vector3
    d: number
    u: number
    h: number
    l: number
    bateu: boolean
  }[] = []

  const seta1 = funde([
    [guardaGeo(new THREE.CylinderGeometry(0.018, 0.018, 1, 7).rotateX(Math.PI / 2))],
    [guardaGeo(new THREE.ConeGeometry(0.045, 0.14, 8).rotateX(Math.PI / 2)), matriz(0, 0, 0.56)],
  ])
  const pena1 = funde(
    [0, 1, 2].map(
      (k) =>
        [
          caixaGeo(0.012, 0.11, 0.24),
          matriz(0, 0, 0)
            .multiply(matriz(0, 0, -0.4, 0, 1, 0, (k * Math.PI * 2) / 3))
            .multiply(matriz(0, 0.06, 0)),
        ] as [THREE.BufferGeometry, THREE.Matrix4],
    ),
  )

  TIRO.forEach(([da, la, db, lb], i) => {
    const pa = noChao(da, la)
    const pb = noChao(db, lb)
    const ry = Math.atan2(pb.x - pa.x, pb.z - pa.z)
    const B = matriz(pb.x, pb.y, pb.z, ry + Math.PI)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const eixo2 = (r0: number, h: number) => guardaGeo(new THREE.CylinderGeometry(r0, r0, h, 34).rotateX(Math.PI / 2))
    reserva(pb.x, pb.z, 1.8)
    reserva(pa.x, pa.z, 1.1)
    Pl.por(eixo2(1.32, 0.5), c(0, 1.75, 0), { angulo: 50 })
    for (const [r0, w, Q] of [
      [1.12, 0.27, Br],
      [0.84, 0.29, Ru],
      [0.56, 0.31, Br],
      [0.28, 0.33, Ou],
    ] as [number, number, Punhado][]) {
      Q.por(eixo2(r0, 0.02), c(0, 1.75, w), { angulo: 60 })
    }
    for (const x of [-0.95, 0.95]) {
      Ma.por(guardaGeo(new THREE.CylinderGeometry(0.07, 0.09, 3, 8)), c(x, 1.35, -0.36, 0, 1, 0.1), { angulo: 60 })
    }
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.06, 0.08, 3.2, 8)), c(0, 1.35, -1.1, 0, 1, 0.4), { angulo: 60 })
    const o = new THREE.Group()
    const gt = criaGente()
    const R1 = punhado(...tinge(...panosM[(i * 2 + 1) % 6]))
    const Ch = punhado(...tinge(...panosM[i % 6]))
    const Ar = punhado(...madeiraM)
    const Co = punhado(escuro, escuroL)
    gt.por(R1, matriz(0, 0, 0, 0, 1.12), i * 2, 1)
    Ch.por(
      lateS(
        [
          [0, 0.12],
          [0.2, 0.1],
          [0.26, 0.0],
          [0.2, -0.05],
          [0, -0.03],
        ],
        18,
      ),
      matriz(0, 1.98, -0.03, 0, 1, -0.16),
      { angulo: 90 },
    )
    {
      const M = matriz(0, 1.5, 0.3, -Math.PI / 2, 1, 0, 0.45)
      Ar.por(
        guardaGeo(new THREE.TorusGeometry(0.78, 0.028, 7, 30, 2.5).rotateZ(-1.25)),
        M.clone().multiply(matriz(-0.42, 0, 0)),
        { angulo: 80 },
      )
      Co.por(guardaGeo(new THREE.CylinderGeometry(0.008, 0.008, 1.48, 5)), M.clone().multiply(matriz(-0.18, 0, 0)), {
        angulo: 90,
      })
    }
    for (const k of [R1, gt.pele, gt.fio, Ch, Ar, Co]) {
      k.fecha(o)
    }
    o.position.copy(pa)
    o.rotation.y = ry
    o.userData.quem = "arqueiro"
    g.add(o)
    for (let k = 0; k < 3; k++) {
      const q = new THREE.Group()
      q.add(poe(seta1, ...madeiraM, 60), poe(pena1, ...(k % 2 ? ([rubro, rubroL] as const) : ([ouro, ouroL] as const))))
      g.add(q)
      const n = new V3(Math.sin(ry), 0, Math.cos(ry))
      const alvo1 = pb
        .clone()
        .add(new V3((k - 1) * 0.16 * n.z, 1.75 + [0.03, 0.36, -0.3][k], -(k - 1) * 0.16 * n.x))
        .addScaledVector(n, -0.62)
      setas.push({
        o: q,
        a: pa
          .clone()
          .add(new V3(0, 1.62, 0))
          .addScaledVector(n, 0.8),
        b: alvo1,
        d: da - 7 + k * 3.2,
        u: 0,
        h: 5.6 + k * 0.5,
        l: la,
        bateu: false,
      })
    }
  })

  const pS = new V3()
  const qS = new V3()
  const eixoZ = new V3(0, 0, 1)

  vivos.push((_t, dt) => {
    if (!g.visible) {
      return
    }
    for (const q of setas) {
      const vai1 = passeio.metroGuia > q.d
      if (vai1) {
        if (!q.u && dt && passeio.metroGuia - q.d < 6) {
          som.current?.flecha(limita((passeio.naTela(passeio.vetor.copy(q.a)).x / passeio.largura) * 2 - 1, -1, 1) * 0.7)
        }
        q.u = calmo.matches || passeio.metroGuia - q.d > 26 ? 1 : Math.min(1, q.u + dt / 1.7)
      } else if (passeio.metroGuia < q.d - 2) {
        q.u = 0
      }
      const onde1 = (u: number, w: THREE.Vector3) => w.lerpVectors(q.a, q.b, u).setY(mix(q.a.y, q.b.y, u) + q.h * 4 * u * (1 - u))
      onde1(q.u, q.o.position)
      onde1(Math.min(1, q.u + 0.01), pS)
      onde1(Math.min(0.99, q.u), qS)
      pS.sub(qS).normalize()
      q.o.quaternion.setFromUnitVectors(eixoZ, pS)
      q.o.visible = q.u > 0
    }
  })

  yield

  const talo = guardaGeo(new THREE.CylinderGeometry(0.01, 0.014, 1, 4, 1, true).translate(0, 0.5, 0))
  const copo = guardaGeo(new THREE.ConeGeometry(0.13, 0.13, 7, 1, true).rotateX(Math.PI).translate(0, 0.05, 0))
  const iris1 = funde(
    [0, 1, 2].flatMap((k) => {
      const f = new THREE.Shape()
      f.moveTo(0, 0)
      f.quadraticCurveTo(0.09, 0.09, 0, 0.21)
      f.quadraticCurveTo(-0.09, 0.09, 0, 0)
      const q = guardaGeo(new THREE.ShapeGeometry(f, 3))
      return [
        [q, matriz(0, 0, 0, k * 2.09, 1, 0.3)],
        [q, matriz(0, 0, 0, k * 2.09 + 1.05, 1, 2.1)],
      ] as [THREE.BufferGeometry, THREE.Matrix4][]
    }),
  )

  for (let i = 0, k = 0; k < 620 && i < 1200; i++) {
    const dd = 330 + acasoPlantas() * 72
    const s = i % 2 ? 1 : -1
    const l = s * (2.7 + Math.pow(acasoPlantas(), 1.3) * 17)
    const h = 0.45 + acasoPlantas() * 0.45
    if (!livre(dd, l, 0.25)) {
      continue
    }
    const b = fixa(dd, l, -0.04, acasoPlantas() * 6)
    const w = (_x: number, y: number) => 0.13 * y * y * h
    const ir = Math.sin(dd * 0.35) + Math.sin(l * 0.6) > 0.5
    Ha.por(talo, b.clone().multiply(matriz(0, 0, 0, 0, [1, h, 1])), { peso: w, angulo: 90 })
    Pp[ir ? 1 : 0].por(ir ? iris1 : copo, b.clone().multiply(matriz(0, h, 0, 0, 0.9 + acasoPlantas() * 0.5, 0.2)), {
      peso: () => 0.13 * h,
      angulo: 90,
    })
    k++
    if (k % 140 === 139) {
      yield
    }
  }

  const T2 = punhado(escuro, escuroL)
  const C2 = punhado(tingeF("#6f8a5c", "#2b4434"), null, true)
  const C3 = punhado(tingeF("#c2b562", "#6d6a34"), null, true)
  for (const [dd, l, h] of [
    [332, -14, 6.4],
    [334.5, -17, 7.4],
    [340, 16, 6.8],
    [349, -18, 7],
    [352, 17.5, 7.8],
    [368, 18, 6.6],
    [371, 20.5, 7.6],
    [384, -16, 7],
    [387, -19, 6.2],
  ]) {
    cipreste(T2, C2, dd, l, h)
  }
  for (const [dd, l] of [
    [346, -17],
    [360, 19],
    [366, -18],
    [378, 17],
    [391, 15],
  ]) {
    arvore(T2, C3, dd, l, 3.4 + acasoPlantas() * 1.2, 2.1)
  }

  {
    const B = fixa(393.5, -4.5, 0, 0.6)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const Lz = punhado(luzM, null)
    const [Pp2, Pp2L] = tinge("#8f3a3a", "#451a24")
    Ma.por(caixaGeo(3, 0.14, 1.5), c(0, 1.12, 0))
    for (const x of [-1.15, 1.15]) {
      Ma.por(caixaGeo(0.16, 1.1, 1.1), c(x, 0.55, 0))
      Ma.por(caixaGeo(0.34, 0.12, 1.4), c(x, 0.06, 0))
    }
    Ma.por(caixaGeo(1.4, 0.1, 0.5), c(-0.1, 0.62, 1.4))
    for (const x of [-0.6, 0.4]) {
      Ma.por(caixaGeo(0.12, 0.6, 0.42), c(x, 0.3, 1.4))
    }
    ;[Ru, Ou, Ma].forEach((Q, k) => Q.por(caixaGeo(0.9 - k * 0.08, 0.17, 0.66), c(-1.05, 1.28 + k * 0.18, -0.2, 0.2 * k)))
    Ou.por(
      lateS(
        [
          [0, 0],
          [0.2, 0],
          [0.22, 0.04],
          [0.05, 0.08],
          [0.05, 0.2],
          [0.09, 0.24],
          [0, 0.24],
        ],
        18,
      ),
      c(1, 1.19, -0.1),
      { angulo: 70 },
    )
    Br.por(guardaGeo(new THREE.CylinderGeometry(0.06, 0.07, 0.5, 12)), c(1, 1.67, -0.1), { angulo: 60 })
    const p = lugar(393.5, -4.5, 0)
    reserva(p.x, p.z, 2.2)

    let sopraM = 0
    const cha = new THREE.Group()
    Lz.por(guardaGeo(new THREE.SphereGeometry(0.07, 12, 10).scale(0.8, 1.9, 0.8).translate(0, 0.12, 0)), matriz(0, 0, 0), {
      d: -372,
      angulo: 90,
    })
    Lz.fecha(cha)
    c(1, 1.92, -0.1).decompose(cha.position, cha.quaternion, cha.scale)
    const de1 = cha.quaternion.clone()
    const vira1 = new THREE.Quaternion()
    const eixo = new V3(0, 0, 1)
    g.add(cha)
    livroAoVento(g, c(-0.1, 1.215, 0.1, 0.06, 1.55), Pp2, Pp2L, (r) => (sopraM = r))
    vivos.push((t) => {
      if (g.visible) {
        cha.quaternion.copy(de1).multiply(vira1.setFromAxisAngle(eixo, 0.95 * sopraM + 0.05 * Math.sin(t * 5.3)))
        cha.scale.y = 1 - 0.28 * sopraM + 0.06 * Math.sin(t * 9.1)
      }
    })
  }

  for (const k of [Pl, Ma, Ru, Br, Ou, Ha, ...Pp, T2, C2, C3]) {
    k.fecha(g)
    yield
  }
  yield
}
