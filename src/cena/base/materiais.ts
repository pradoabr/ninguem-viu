import * as THREE from "three"
import * as creditos from "../../pensadores/creditos"
import type { Brotos } from "./brotos"
import type { Rastro } from "./rastro"
import type { Ruido } from "./ruido"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import { PINTOR, misto2 } from "../../pintura/emblemas"
import { pintaFolhas } from "../../pintura/folhas"
import { LINHA_F, NOME, PINTURA_F, PINTURA_V } from "../../pintura/shaders"

type Op = { folha?: boolean; mole?: boolean; bicho?: boolean; tinta?: string[]; chao?: boolean; alfa?: boolean; escuro?: number }

export function* montaMateriais(cenario: Base & Terreno & Ruido & Rastro & Brotos) {
  const { TONS, base, lixo, ruido, rt, brotoT } = cenario

  const uniformes: Record<string, { value: any }> = {
    uRuido: { value: ruido },
    uRastro: { value: rt.texture },
    uPapel: { value: new THREE.Color() },
    uTela: { value: new THREE.Vector2() },
    uOlhar: { value: new THREE.Vector2() },
    uDisco: { value: new THREE.Vector3() },
    uD: { value: 0 },
    uH: { value: 1 },
    uPerto: { value: 120 },
    uTempo: { value: 0 },
    uVento: { value: 0 },
    uHoriz: { value: 0 },
    uPe: { value: new THREE.Vector4() },
    uBroto: { value: brotoT },
  }

  const corP = creditos.QUEM.map((id) => {
    const [a, b] = PINTOR(id).cor
    const c = (x: string, y: string, k: number) => new THREE.Color(misto2(x, y, k))
    return [
      c(a, "#ffffff", 0.18),
      c(a, "#fbf3e2", 0.72),
      c(a, b, 0.15),
      c(a, "#fff8ea", 0.86),
      c(a, "#ffffff", 0.32),
      c(b, a, 0.2),
      c(b, "#141a30", 0.45),
    ]
  })

  const noiteN = ["#382c66", "#5b4480", "#2c2154", "#8a6796", "#4d3b76", "#251a48", "#120b28"].map((h) => new THREE.Color(h))
  const paleta = TONS.map(([d, l]) => ({ d, c: l.map((h) => new THREE.Color(h)) }))
  NOME.forEach((n) => (uniformes[n] = { value: new THREE.Color() }))
  const branco = new THREE.Color("#fff")
  const folhas = (base.folhas ??= pintaFolhas())
  yield

  const pinta = (o: Op = {}, linha = false) => {
    const m = new THREE.ShaderMaterial({
      defines: { ...(o.mole ? { MOLE: 1 } : {}), ...(o.folha ? { FOLHA: 1 } : {}), ...(o.bicho ? { BICHO: 1 } : {}) },
      uniforms: {
        ...uniformes,
        ...(o.folha ? { uFolha: { value: folhas } } : {}),
        uT1: { value: new THREE.Color(o.tinta?.[0] ?? "#fff") },
        uT2: { value: new THREE.Color(o.tinta?.[1] ?? "#000") },
        uTinta: { value: o.tinta ? 1 : 0 },
        uAlfa: { value: 1 },
        uEsc: { value: o.escuro ?? 0 },
        uChao: { value: o.chao ? 1 : 0 },
      },
      vertexShader: linha ? PINTURA_V.replace("normalize(mat3(modelMatrix)*normal)", "vec3(0.)") : PINTURA_V,
      fragmentShader: linha ? LINHA_F : PINTURA_F,
      transparent: linha || !!o.alfa || !o.chao,
      depthWrite: !linha,
      side: linha ? THREE.FrontSide : THREE.DoubleSide,
    })
    lixo.push(m)
    return m
  }

  const pedra = pinta()
  const traco = pinta({}, true)
  const bordas = new Map<THREE.BufferGeometry, { h: THREE.BufferGeometry; a: number; ok: boolean }>()
  const molda: (() => Generator<void, void>)[] = []

  const borda = (g: THREE.BufferGeometry, a: number) => {
    let b = bordas.get(g)
    if (!b) {
      bordas.set(g, (b = { h: new THREE.BufferGeometry(), a, ok: false }))
      lixo.push(g, b.h)
    }
    return b
  }

  const risca = (g: THREE.BufferGeometry) => {
    const b = borda(g, 24)
    if (b.ok) {
      return false
    }
    b.ok = true
    b.h.setAttribute("position", new THREE.EdgesGeometry(g, b.a).attributes.position)
    return true
  }

  const poe = (g: THREE.BufferGeometry, m = pedra, t = traco, angulo = 24) => {
    if (!bordas.has(g)) {
      molda.push(function* () {
        risca(g)
      })
    }
    const malha = new THREE.Mesh(g, m)
    const fio = new THREE.LineSegments(borda(g, angulo).h, t)
    malha.add(fio)
    return malha
  }

  yield
  return { uniformes, corP, noiteN, paleta, branco, pinta, pedra, traco, bordas, molda, borda, risca, poe }
}

export type Materiais = Entrega<typeof montaMateriais>
