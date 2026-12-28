import * as THREE from "three"
import { CHAO } from "../../caminho/trilho"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Acabamento } from "../comum/acabamento"
import type { Aguada } from "../comum/aguada"
import type { Base } from "../contexto"
import type { Ext, Inst } from "../motor"
import type { Camera } from "./camera"
import type { Caminhada } from "./caminhada"
import type { Laco } from "./laco"
import type { Leitura } from "./leitura"
import type { Medidas } from "./medidas"
import type { Passagem } from "./passagem"
import type { Ponteiro } from "./ponteiro"
import type { Teclas } from "./teclas"
import type { Viagens } from "./viagens"
import type { Quadro } from "../quadro/quadro"
import { GARFO_P } from "../../pensadores/garfos"
import { CHEGA } from "../../pensadores/portais"

export function* montaVida(
  cenario: Base &
    Terreno &
    Plantio &
    Aguada &
    Acabamento &
    Medidas &
    Caminhada &
    Camera &
    Quadro &
    Passagem &
    Laco &
    Viagens &
    Leitura &
    Teclas &
    Ponteiro,
): Generator<void, Inst> {
  const {
    mundo,
    passeio,
    site,
    raizEl,
    base,
    porta,
    cena,
    renderizador,
    cam,
    ACHADOS,
    FRASES,
    outro,
    cv,
    INI,
    calmo,
    relevo,
    lixo,
    emCreditos,
    AGUA,
    lava,
    lavaM,
    simples,
    juntaMiudas,
    pintaTudo,
    medir,
    alcance,
    olho,
    alvoV,
    zero,
    bifurca2,
    medeTrecho,
    pose,
    alvo,
    desl,
    pertinho,
    deslAlvo,
    quadro,
    recebe,
    zera,
    entrada,
    espia,
    tinta,
    conduz,
    voltaNav,
    laco,
    descobre,
    irAte,
    recomecar,
    atravessar,
    aPe,
    lendo,
    folheia,
    toques,
    tecla,
    avancar,
    seguirLado,
    trava,
    sobe,
    larga,
    mexe,
    toma,
    dedo,
    encosta,
    escolher,
    desce,
  } = cenario

  const {
    pontos,
    frases,
    setVista,
    abreAchado,
    irPara,
    recomeca,
    atravessa,
    avanca,
    escolhe,
    bifurca,
    segueLado,
    setQualG,
    setLado,
    prologo,
    acabaPrologo,
    chegando,
    origem,
    aKant,
  } = site
  let ro: ResizeObserver

  passeio.mede = () => {
    const a0 = passeio.alcAntes
    const h0 = passeio.alturaAntes
    const s = passeio.yGuarda - raizEl.offsetTop
    base.tamanhos = new WeakMap()
    medir()
    base.prontos.forEach((x) => x !== passeio.este && x.medir())
    const a = (passeio.alcAntes = alcance())
    passeio.alturaAntes = innerHeight
    if (a0 && Math.abs(a - a0) > 4 && s > 1 && !passeio.passa && !base.passagem) {
      passeio.voo = null
      passeio.viagem = null
      scrollTo({
        top: raizEl.offsetTop + (s <= a0 ? (s * a) / a0 : a + ((s - a0) * innerHeight) / h0),
        behavior: "instant" as ScrollBehavior,
      })
    }
  }

  yield
  medir()
  passeio.pos = passeio.metro = porta

  {
    const fake: Ext = {
      o: olho.clone(),
      a: alvoV.clone(),
      z: 0,
      g: zero.clone(),
      rumo: 0,
      m: 0,
      dono: false,
      olhar: 0,
      mov: { passo: 0, anda: 0, plana: 0, rumo: 0, inclina: 0, t: 0, dt: 0.016, wx: 0, wz: 0, forca: 0 },
    }
    pose(porta, fake.o, fake.a)
    yield
    quadro(0, 0.016, fake)
    yield
    const tudo: THREE.Object3D[] = []
    cena.traverse((o) => {
      if ((o as THREE.Mesh).geometry) {
        tudo.push(o)
      }
    })
    const amostra = new THREE.WebGLRenderTarget(8, 8)
    const semParalelo = !renderizador.extensions.has("KHR_parallel_shader_compile")
    if (base.fundo) {
      const feitos = new Set<string>()
      let falta = 0
      for (const o of tudo) {
        const mt = (o as THREE.Mesh).material as THREE.ShaderMaterial
        const ch = JSON.stringify(mt.defines ?? 0) + mt.vertexShader + mt.fragmentShader + mt.side + o.type
        if (feitos.has(ch)) {
          continue
        }
        feitos.add(ch)
        falta++
        renderizador.setRenderTarget(amostra)
        renderizador.compileAsync(o, cam, cena).then(
          () => falta--,
          () => falta--,
        )
        renderizador.setRenderTarget(null)
        if (semParalelo) {
          const pronta = renderizador.properties.get(mt) as { currentProgram?: { getUniforms(): unknown } }
          pronta.currentProgram?.getUniforms()
          base.espera = true
        }
        yield
        base.espera = false
      }
      while (falta && base.fundo) {
        base.espera = true
        yield
      }
      base.espera = false
    }
    const LEVA = semParalelo && base.fundo ? 8 : !base.prontos.size || base.adianta ? 30 : simples ? 18 : 6
    for (let i = 0; i < tudo.length; i += LEVA) {
      const volta: (() => void)[] = []
      const leva = tudo.slice(i, i + LEVA)
      for (const o of leva) {
        const fc = o.frustumCulled
        const ca = o.layers.mask
        o.frustumCulled = false
        o.layers.set(3)
        volta.push(() => {
          o.frustumCulled = fc
          return (o.layers.mask = ca)
        })
        for (let p: THREE.Object3D | null = o; p; p = p.parent) {
          if (!p.visible) {
            const q = p
            q.visible = true
            volta.push(() => (q.visible = false))
          }
        }
      }
      cam.layers.set(3)
      renderizador.setRenderTarget(amostra)
      renderizador.render(cena, cam)
      renderizador.setRenderTarget(null)
      cam.layers.set(0)
      volta.forEach((q) => q())
      yield
    }
    amostra.dispose()
  }

  const ouve = [
    ["pointerup", sobe],
    ["pointercancel", larga],
    ["pointermove", mexe],
    ["wheel", toma],
    ["touchmove", toma],
    ["touchmove", dedo],
    ["touchstart", encosta],
    ["scroll", lendo],
    ["keydown", tecla],
    ["popstate", voltaNav],
  ] as [string, EventListener][]

  const ativa = () => {
    base.tamanhos = new WeakMap()
    document.fonts?.ready.then(() => (base.tamanhos = new WeakMap()))
    pontos.current.length = ACHADOS.length
    frases.current.length = FRASES.length
    juntaMiudas()
    passeio.metroPeneira = NaN
    if (!outro) {
      base.indo = false
    }
    try {
      const u = JSON.parse(sessionStorage.getItem("nv-caiu") || "{}")
      if (u.y > 40 && u.m === location.hash) {
        scrollTo({ top: u.y, behavior: "instant" as ScrollBehavior })
      }
      if (u.y) {
        sessionStorage.setItem("nv-caiu", JSON.stringify({ t: u.t, n: u.n }))
      }
    } catch {}
    base.ativo = mundo
    base.vai = undefined
    passeio.apontou = false
    passeio.pertoK = 0
    setVista(-1)
    passeio.passa = null
    passeio.pediu = 0
    passeio.partiu = false
    passeio.recomeco = null
    passeio.viagem = passeio.voo = null
    passeio.depois = 0
    passeio.chegou = true
    lava.visible = false
    passeio.antes = passeio.chegueiEm = performance.now()
    abreAchado.current = descobre
    irPara.current = irAte
    recomeca.current = recomecar
    atravessa.current = atravessar
    avanca.current = avancar
    escolhe.current = escolher
    bifurca.current = bifurca2
    segueLado.current = seguirLado
    passeio.escolhido = emCreditos ? null : (base.trilhas[mundo] ?? null)
    passeio.ladoV = passeio.escolhido === null ? 0 : passeio.escolhido ? 1 : -1
    passeio.volteia = passeio.volteiaP = passeio.confirmou = false
    passeio.qualG = 0
    if (emCreditos) {
      passeio.garfo = GARFO_P
    }
    setQualG(0)
    setLado(passeio.escolhido ?? -1)
    medeTrecho()
    requestAnimationFrame(lendo)
    raizEl.addEventListener("pointerdown", desce)
    if (prologo.current) {
      if (outro || scrollY > raizEl.offsetTop + 40) {
        acabaPrologo()
      } else {
        for (const n of ["wheel", "touchmove"]) {
          addEventListener(n, trava, { passive: false })
        }
      }
    }
    addEventListener("wheel", folheia, { passive: false })
    passeio.arrasto = null
    for (const [n, q] of toques) {
      addEventListener(n, q, { passive: false })
    }
    for (const [n, q] of ouve) {
      addEventListener(n, q, n === "keydown" || n === "popstate" ? undefined : { passive: true })
    }
    ro = new ResizeObserver(passeio.mede)
    ro.observe(cv)
    medir()
    raizEl.classList.remove("nv-lendo")
    const p = base.passagem
    base.passagem = null
    if (p) {
      passeio.clicou = !!p.auto
      if (p.portal) {
        scrollTo({ top: raizEl.offsetTop, behavior: "instant" as ScrollBehavior })
        raizEl.classList.remove("nv-indo")
        base.escolha = 0
        passeio.sobeCeu = passeio.foco = passeio.vFoco = passeio.abrindo = passeio.recua = 0
      }
      recebe(p)
      base.escolha = outro ? base.escolha : 0
      passeio.pos = INI + p.m
      passeio.metro = Math.max(porta, passeio.pos)
      if (outro && p.auto === "voa") {
        irAte(porta + 5.5, 11.5)
      } else if (outro && p.auto) {
        avancar(1)
        if (p.portal && passeio.viagem) {
          ;(passeio.viagem as { v: number }).v = 2.6
        }
      }
    } else if (chegando.current && aPe(mundo) && origem.current?.m !== mundo) {
      base.escolha = 0
      scrollTo({ top: raizEl.offsetTop + passeio.paraY(INI + 20), behavior: "instant" as ScrollBehavior })
      passeio.pos = alvo()
      passeio.metro = porta
      passeio.velocidade = passeio.sobeCeu = passeio.foco = passeio.vFoco = passeio.abrindo = 0
      passeio.olhaPara = passeio.sentido = 1
      passeio.aguadaEm = performance.now()
      raizEl.classList.remove("nv-indo")
      irAte(porta + 5.5, 9)
    } else {
      base.escolha = 0
      if (chegando.current) {
        scrollTo({
          top: raizEl.offsetTop + (origem.current?.m === mundo ? origem.current.y : porta > INI ? passeio.paraY(porta + 5.5) : 0),
          behavior: "instant" as ScrollBehavior,
        })
        lavaM.uniforms.uPara.value.set(CHEGA[mundo])
      } else if (porta > INI && scrollY < passeio.paraY(porta)) {
        scrollTo({ top: raizEl.offsetTop + passeio.paraY(porta + 5.5), behavior: "instant" as ScrollBehavior })
      }
      passeio.pos = alvo()
      passeio.metro = Math.max(porta, Math.min(passeio.pos, CHAO))
      passeio.velocidade = passeio.sobeCeu = passeio.foco = passeio.vFoco = passeio.abrindo = 0
      if (!outro) {
        if (passeio.pos < 0.6) {
          desl.copy(pertinho(deslAlvo))
        } else {
          desl.set(0, 0, 0)
          deslAlvo.set(0, 0, 0)
        }
      }
      quadro(0, 0.016)

      if (!calmo.matches) {
        lavaM.uniforms.uPonto.value.set(0.5, 1.1)
        lavaM.uniforms.uK.value = 0.9
        lava.visible = true
        pintaTudo()
        passeio.recomeco = { t0: performance.now(), la: true }
      }
    }
    if (mundo !== "creditos") {
      origem.current = null
    }
    raizEl.classList.add("nv-pronto")
    if (calmo.matches) {
      raizEl.classList.remove("nv-indo")
    }
    raizEl.classList.remove("nv-cruzando")
    if (!outro && chegando.current && aKant.current) {
      irAte(66, 11)
    }
    aKant.current = chegando.current = false
    passeio.quadroId = requestAnimationFrame(laco)
  }

  const para = () => {
    passeio.partiu = true
    for (const m of passeio.miudas) {
      m.layers.mask = 1
    }
    if (outro) {
      zera()
    }
    cancelAnimationFrame(passeio.quadroId)
    ro.disconnect()
    raizEl.removeEventListener("pointerdown", desce)
    for (const n of ["wheel", "touchmove"]) {
      removeEventListener(n, trava)
    }
    removeEventListener("wheel", folheia)
    for (const [n, q] of toques) {
      removeEventListener(n, q)
    }
    for (const [n, q] of ouve) {
      removeEventListener(n, q)
    }
  }

  passeio.este = {
    ativa,
    para,
    medir,
    entrada,
    espia,
    tinta,
    piso: (x, z) => Math.max(AGUA, relevo(x, z) + 0.03),
    morre: () => lixo.forEach((x) => x.dispose()),
    conduz: outro ? undefined : conduz,
  }
  return passeio.este
}
