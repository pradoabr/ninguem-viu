import type { Mundo } from "../pensadores/tipos"
import {
  MUSICA_ABERTURA,
  MUSICA_CONFUCIO,
  MUSICA_CREDITOS,
  MUSICA_KANT,
  MUSICA_MAQUIAVEL,
  MUSICA_MONTAIGNE,
  MUSICA_NIETZSCHE,
  MUSICA_PLATAO,
  MUSICA_SARTRE,
  MUSICA_SCHOPENHAUER,
} from "./musicas"
import type { Piso } from "./piso"
import { faixa, limita, mix } from "../util/conta"

export function criaSom(ac: BaseAudioContext = new AudioContext()) {
  const sai = ac.createGain()
  const junta = ac.createDynamicsCompressor()
  sai.gain.value = 0
  junta.threshold.value = -14
  junta.ratio.value = 5
  junta.connect(sai).connect(ac.destination)
  let ligado = false
  const agora = () => ac.currentTime
  const ale = (a: number, b: number) => a + Math.random() * (b - a)

  const faz = (seg: number, f: (d: Float32Array) => void) => {
    const b = ac.createBuffer(1, ac.sampleRate * seg, ac.sampleRate)
    f(b.getChannelData(0))
    return b
  }

  const marrom = faz(6, (d) => {
    let b = 0
    for (let i = 0; i < d.length; i++) {
      d[i] = (b = b * 0.985 + (Math.random() * 2 - 1) * 0.015) * 5
    }
    for (let i = 0; i < 4000; i++) {
      d[i] = mix(d[d.length - 4000 + i], d[i], i / 4000)
    }
  })

  const branco = faz(2, (d) => {
    for (let i = 0; i < d.length; i++) {
      d[i] = Math.random() * 2 - 1
    }
  })

  const eco = ac.createConvolver()
  const manda = ac.createGain()
  {
    const b = ac.createBuffer(2, ac.sampleRate * 2.4, ac.sampleRate)
    for (const c of [0, 1]) {
      const d = b.getChannelData(c)
      let u = 0
      for (let i = 0; i < d.length; i++) {
        const k = i / d.length
        u += (Math.random() * 2 - 1 - u) * mix(0.7, 0.12, k)
        d[i] = u * Math.pow(1 - k, 3.2)
      }
    }
    eco.buffer = b
  }
  manda.gain.value = 0.1
  manda.connect(eco).connect(junta)
  const frente = ac.createGain()
  frente.gain.value = 2.1
  frente.connect(junta)
  frente.connect(manda)
  const saida = (lado = 0) => {
    const p = ac.createStereoPanner()
    p.pan.value = limita(lado || 0, -0.8, 0.8)
    p.connect(frente)
    return p
  }

  const sopra = (o: {
    t?: number
    vol: number
    f: number
    f2?: number
    q?: number
    tipo?: BiquadFilterType
    sobe?: number
    cai: number
    para: AudioNode
    fonte?: AudioBuffer
  }) => {
    const t = o.t ?? agora()
    const s = ac.createBufferSource()
    const f = ac.createBiquadFilter()
    const g = ac.createGain()
    const sobe = o.sobe ?? 0.002
    s.buffer = o.fonte ?? branco
    f.type = o.tipo ?? "bandpass"
    f.Q.value = o.q ?? 0.8
    f.frequency.setValueAtTime(o.f, t)
    if (o.f2) {
      f.frequency.exponentialRampToValueAtTime(o.f2, t + sobe + o.cai)
    }
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(o.vol, t + sobe)
    g.gain.exponentialRampToValueAtTime(0.0001, t + sobe + o.cai)
    s.connect(f).connect(g).connect(o.para)
    s.start(t, Math.random() * (s.buffer.duration - sobe - o.cai - 0.1))
    s.stop(t + sobe + o.cai + 0.03)
  }

  const nota = (o: {
    t?: number
    vol: number
    f: number
    f2?: number
    cai: number
    sobe?: number
    tipo?: OscillatorType
    para: AudioNode
    escorrega?: number
  }) => {
    const t = o.t ?? agora()
    const s = ac.createOscillator()
    const g = ac.createGain()
    const sobe = o.sobe ?? 0.003
    s.type = o.tipo ?? "sine"
    s.frequency.setValueAtTime(o.f, t)
    if (o.f2) {
      s.frequency.exponentialRampToValueAtTime(o.f2, t + (o.escorrega ?? o.cai))
    }
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(o.vol, t + sobe)
    g.gain.exponentialRampToValueAtTime(0.0001, t + sobe + o.cai)
    s.connect(g).connect(o.para)
    s.start(t)
    s.stop(t + sobe + o.cai + 0.03)
  }

  const sino = (f: number, vol: number, cai: number, para: AudioNode, t = agora()) => {
    for (const [r, v, c] of [
      [0.5, 0.35, 1],
      [1, 1, 0.8],
      [1.19, 0.5, 0.55],
      [1.5, 0.3, 0.45],
      [2, 0.45, 0.4],
      [2.74, 0.22, 0.22],
      [3.76, 0.12, 0.13],
    ]) {
      nota({ t, f: f * r, vol: vol * v * 0.4, cai: cai * c, para })
    }
  }

  const moedas = (n: number, vol: number, para: AudioNode, t = agora()) => {
    for (let i = 0; i < n; i++) {
      const f = ale(3100, 5600)
      const q = t + i * ale(0.035, 0.08)
      nota({ t: q, f, vol: vol * ale(0.5, 1), cai: ale(0.06, 0.2), para })
      nota({ t: q, f: f * 1.47, vol: vol * 0.4, cai: 0.07, para })
    }
  }

  const madeira = (f: number, vol: number, para: AudioNode, t = agora()) => {
    nota({ t, f, f2: f * 0.86, vol, cai: 0.09, tipo: "triangle", para })
    nota({ t, f: f * 2.6, vol: vol * 0.35, cai: 0.035, para })
    sopra({ t, f: f * 5, vol: vol * 0.5, cai: 0.02, para })
  }

  const range = (f: number, f2: number, seg: number, vol: number, para: AudioNode, t = agora()) => {
    for (let k = 0, q = 0; q < seg; k++) {
      sopra({
        t: t + q,
        f: mix(f, f2, q / seg) * ale(0.95, 1.05),
        q: 9,
        vol: vol * ale(0.5, 1) * Math.sin((q / seg) * Math.PI + 0.2),
        cai: 0.03,
        para,
      })
      q += ale(0.012, 0.03)
    }
  }

  const gota = (vol: number, para: AudioNode, t = agora()) => {
    const f = ale(520, 900)
    nota({ t, f, f2: f * ale(1.6, 2.3), vol, cai: 0.09, escorrega: 0.06, para })
  }

  const brilho = (vol: number, para: AudioNode, n = 5, base = 880) => {
    const e = [1, 1.125, 1.25, 1.5, 1.667, 2, 2.25, 2.5, 3]
    for (let i = 0; i < n; i++) {
      nota({
        t: agora() + i * 0.075,
        f: base * e[Math.min(8, i + Math.floor(ale(0, 2)))],
        vol: vol * (1 - i * 0.08),
        cai: 0.9,
        para,
      })
    }
  }

  const pia = ac.createGain()
  const felt = ac.createBiquadFilter()
  const piaEco = ac.createGain()
  felt.type = "lowpass"
  felt.frequency.value = 2600
  felt.Q.value = 0.3
  pia.gain.value = 1.15
  piaEco.gain.value = 0.34
  pia.connect(felt)
  felt.connect(junta)
  felt.connect(piaEco).connect(eco)

  const tecla = (m: number, vol: number, t = agora(), dura = 1) => {
    const f = 440 * Math.pow(2, (m - 69) / 12)
    const p = ac.createStereoPanner()
    const cai = limita(5.4 - (m - 40) * 0.075, 1.6, 5.4) * dura
    const claro = limita(vol * 9, 0.35, 1)
    p.pan.value = limita((m - 62) / 40, -0.45, 0.45)
    p.connect(pia)
    for (let n = 1; n <= 6; n++) {
      const g = f * n * Math.sqrt(1 + 0.00035 * n * n)
      if (g > 5200) {
        break
      }
      nota({
        t,
        f: g,
        vol: (vol * Math.pow(claro, n - 1)) / Math.pow(n, 1.55),
        cai: cai / Math.pow(n, 0.75),
        sobe: 0.006 + 0.004 / n,
        para: p,
      })
    }
    nota({ t, f: f * 1.0012, vol: vol * 0.4, cai: cai * 1.2, sobe: 0.012, para: p })
    sopra({ t, f: 480 + f * 0.5, q: 0.6, tipo: "lowpass", vol: vol * 0.5, cai: 0.035, para: p })
  }

  let casa = 0
  let passoM = 0
  let quando = 0
  let volta = 0
  let partitura = MUSICA_KANT
  const acorde = () => partitura[casa].a[Math.floor((passoM % 32) / 8)]

  const toca = (d: number, ritmo: number) => {
    const t = agora()
    if (quando < t) {
      quando = t + 0.12
    }
    while (quando < t + 0.4) {
      const x = passoM % 32
      if (x % 8 === 0) {
        const c = limita(Math.floor((d - 60) / 44), 0, 7)
        if (c !== casa) {
          casa = c
          passoM = 0
          volta = 0
        }
      }
      const i = passoM % 32
      const M = partitura[casa]
      const a = M.a[Math.floor(i / 8)]
      const k = i % 8
      const q = Math.max(t, quando + ale(-0.012, 0.018))
      const fase = volta % 3
      const sobe = 1 + 0.18 * Math.sin((i / 32) * Math.PI)
      if (k === 0) {
        tecla(a[0], 0.05 * sobe, q)
        tecla(a[0] + 12, 0.018, q + 0.01)
      }
      if (fase < 2 && M.m[i] && (fase === 0 || i % 16 < 8)) {
        tecla(M.m[i] + (fase === 1 && M.m[i] < 74 ? 12 : 0), (k ? 0.052 : 0.066) * sobe * (fase ? 0.62 : 1), q)
      }
      const anda = ritmo > 0.12 && fase < 2
      const n = anda ? [0, 1, 0, 2, 0, 3, 0, 2][k] : [0, 0, 1, 0, 0, 0, 3, 0][k]
      if (n) {
        tecla(a[n], (anda ? 0.026 : 0.022) * ale(0.8, 1.15), q)
      }
      if (fase === 2 && k === 4) {
        tecla(a[3] + 12, 0.024, q)
      }
      quando += M.t * (i > 27 ? 1.06 : 1)
      passoM++
      if (passoM % 32 === 0) {
        volta++
      }
    }
  }

  const doAcorde = (n: number, oitava = 1) => {
    const a = acorde().slice(1)
    return a[n % 3] + 12 * (oitava + Math.floor(n / 3))
  }

  const laco = (b: AudioBuffer, tipo: BiquadFilterType, f: number, q: number) => {
    const s = ac.createBufferSource()
    const fi = ac.createBiquadFilter()
    const g = ac.createGain()
    s.buffer = b
    s.loop = true
    if (b === marrom) {
      s.loopEnd = 6 - 4000 / ac.sampleRate
    }
    fi.type = tipo
    fi.frequency.value = f
    fi.Q.value = q
    g.gain.value = 0
    s.connect(fi).connect(g).connect(junta)
    s.start()
    return { f: fi, g }
  }

  const vento = laco(marrom, "bandpass", 420, 0.5)
  const folhas = laco(branco, "bandpass", 3800, 0.5)
  const agua = laco(branco, "bandpass", 1100, 0.7)
  const queda = laco(marrom, "lowpass", 900, 0.3)
  vento.g.gain.value = 0.1

  const ronco = laco(marrom, "lowpass", 200, 0.6)
  const chiado = laco(branco, "bandpass", 1200, 0.7)
  let entId = ""
  let entK = 0
  let entAnda = 0

  let proxGrilo = 0
  let cantou = 0

  const grilos = (quanto: number) => {
    if (quanto < 0.4) {
      return void (cantou = 0)
    }
    if (agora() < proxGrilo) {
      return
    }
    proxGrilo = agora() + ale(13, 24) + cantou * 6
    if (cantou++ > 3) {
      return
    }
    const p = saida(ale(-0.8, 0.8))
    const f = ale(3300, 3700)
    const n = 3 + Math.floor(ale(0, 2))
    for (let i = 0; i < n; i++) {
      nota({
        t: agora() + i * ale(0.07, 0.1),
        f: f * ale(0.985, 1.015),
        vol: 0.0035 * Math.sin(((i + 0.6) / n) * Math.PI),
        cai: 0.045,
        sobe: 0.012,
        para: p,
      })
    }
  }

  const passaro = (para: AudioNode, t = agora()) => {
    let q = t
    const f = ale(1900, 2700)
    const n = 2 + Math.floor(ale(0, 3.5))
    for (let i = 0; i < n; i++) {
      const a = f * ale(0.82, 1.2)
      const l = ale(0.05, 0.16)
      nota({
        t: q,
        f: a,
        f2: a * (Math.random() < 0.5 ? ale(1.1, 1.35) : ale(0.75, 0.92)),
        vol: 0.009 * ale(0.6, 1),
        cai: l,
        sobe: 0.018,
        para,
      })
      q += l + ale(0.05, 0.24)
    }
  }

  const vozes = [1, 1.5, 2, 3].map((r, i) => {
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = i ? "sine" : "triangle"
    g.gain.value = 0.009 / (i + 1)
    o.connect(g).connect(junta)
    o.start()
    return { o, r }
  })

  let ultimo = -1
  let proximo = 0

  return {
    liga: (v: boolean) => {
      ligado = v
      if ("resume" in ac) {
        ;(ac as AudioContext).resume()
      }
      sai.gain.setTargetAtTime(v ? 0.8 : 0, agora(), v ? 0.5 : 0.15)
    },

    lugar: (d: number, ritmo: number, sopro: number, plana: number, onde: Mundo | "abertura" = "kant") => {
      const mundo: Mundo = onde === "abertura" ? "kant" : onde
      const platao = mundo === "platao"
      if (!ligado || agora() - ultimo < 0.12) {
        return
      }
      ultimo = agora()
      const vai = (p: AudioParam, v: number, k = 0.5) => p.setTargetAtTime(v, ultimo, k)
      const dentro = (a: number, b: number) => faixa(d, a - 12, a) * (1 - faixa(d, b, b + 12))
      const nova = {
        kant: MUSICA_KANT,
        platao: MUSICA_PLATAO,
        nietzsche: MUSICA_NIETZSCHE,
        sartre: MUSICA_SARTRE,
        montaigne: MUSICA_MONTAIGNE,
        schopenhauer: MUSICA_SCHOPENHAUER,
        confucio: MUSICA_CONFUCIO,
        maquiavel: MUSICA_MAQUIAVEL,
        creditos: MUSICA_CREDITOS,
        abertura: MUSICA_ABERTURA,
      }[onde]
      if (nova !== partitura && (partitura !== MUSICA_ABERTURA || passoM % 8 === 0)) {
        partitura = nova
        passoM = 0
        volta = 0
        casa = 0
      }
      const calminha = partitura === MUSICA_ABERTURA
      vai(felt.frequency, calminha ? 1500 : 2600, 1.5)
      vai(pia.gain, calminha ? 0.95 : 1.15, 1.5)
      vai(piaEco.gain, calminha ? 0.6 : 0.34, 1.5)
      toca(d, ritmo)
      const base =
        mundo === "kant" && !calminha
          ? [98, 110, 87.3, 98, 82.4, 110, 73.4, 98][casa]
          : 440 * Math.pow(2, (partitura[casa].a[0][0] - 69) / 12)
      vozes.forEach((x) => vai(x.o.frequency, base * x.r, 1.6))
      const ar = limita(Math.abs(sopro) * 0.5 + plana)
      vai(vento.f.frequency, 340 + ritmo * 160 + ar * 520, 0.35)
      vai(vento.g.gain, 0.1 + ar * 0.3 + 0.1 * dentro(270, 326), 0.4)
      vai(folhas.g.gain, (0.004 + ar * 0.02) * Math.max(dentro(94, 190), dentro(330, 402)), 0.4)
      vai(agua.g.gain, 0.012 * dentro(148, 188) + 0.01 * faixa(d, 398, 410))
      vai(agua.f.frequency, 900 + 350 * Math.sin(ultimo * 1.7) + ale(-150, 150), 0.15)
      vai(queda.g.gain, 0.13 * dentro(268, 318), 0.8)
      grilos(faixa(d, 366, 388))
      vai(manda.gain, mix(0.07, 0.42, dentro(192, 246)) + 0.08 * dentro(56, 88), 0.8)
      if (mundo === "creditos") {
        vai(queda.g.gain, 0)
        vai(manda.gain, 0.16)
        vai(folhas.g.gain, (0.004 + ar * 0.02) * dentro(270, 400), 0.4)
        return grilos(faixa(d, 384, 402))
      }
      if (mundo === "confucio") {
        const lago = Math.max(dentro(204, 250), dentro(284, 322))
        const vila = 1 - faixa(d, 96, 110)
        vai(vento.g.gain, 0.04 + 0.03 * (1 - vila) + ar * 0.22, 0.5)
        vai(folhas.g.gain, (0.004 + ar * 0.02) * Math.max(dentro(108, 190), dentro(334, 402)), 0.4)
        vai(queda.g.gain, 0.02 * dentro(286, 320), 0.8)
        vai(agua.g.gain, 0.014 * lago + 0.01 * faixa(d, 396, 410))
        grilos(Math.max(vila * 0.6, faixa(d, 384, 402)))
        vai(manda.gain, mix(0.1, 0.42, Math.max(lago * 0.8, faixa(d, 390, 404) * 0.8)), 0.8)
        if (ultimo < proximo) {
          return
        }
        proximo = ultimo + ale(6, 13)
        const p = saida(ale(-0.7, 0.7))
        if (d < 104) {
          madeira(ale(190, 260), 0.045, p)
        } else if (d < 192) {
          passaro(p)
        } else if (d < 258) {
          gota(0.05, p)
        } else if (d > 284 && d < 322) {
          madeira(ale(130, 170), 0.05, p)
          gota(0.04, p, ultimo + 0.3)
        } else if (d > 334 && d < 388) {
          passaro(p)
        } else if (d >= 396) {
          sino(ale(330, 392), 0.02, 3, p)
        }
        return
      }
      if (mundo === "maquiavel") {
        const noite1 = 1 - faixa(d, 96, 110)
        const rio = dentro(280, 326)
        vai(vento.g.gain, 0.04 + 0.03 * (1 - noite1) + ar * 0.22, 0.5)
        vai(folhas.g.gain, (0.004 + ar * 0.02) * Math.max(dentro(150, 262), dentro(334, 402)), 0.4)
        vai(queda.g.gain, (0.05 + 0.06 * dentro(290, 306)) * rio, 0.8)
        vai(agua.g.gain, 0.016 * rio + 0.01 * faixa(d, 396, 410))
        grilos(Math.max(noite1 * 0.5, faixa(d, 384, 402)))
        vai(manda.gain, mix(0.12, 0.42, Math.max(noite1 * 0.8, faixa(d, 390, 404) * 0.8)), 0.8)
        if (ultimo < proximo) {
          return
        }
        proximo = ultimo + ale(6, 13)
        const p = saida(ale(-0.7, 0.7))
        if (d < 104) {
          sopra({ f: 2600, f2: 4200, q: 0.8, vol: 0.05, sobe: 0.09, cai: 0.2, para: p })
        } else if (d < 148) {
          sino(ale(392, 440), 0.016, 2.6, p)
        } else if (d < 276) {
          passaro(p)
        } else if (d < 328) {
          madeira(ale(120, 160), 0.05, p)
        } else if (d < 388) {
          passaro(p)
        } else if (d >= 396) {
          sino(ale(262, 330), 0.02, 3.2, p)
        }
        return
      }
      if (mundo === "montaigne" || mundo === "schopenhauer") {
        const M1 = mundo === "montaigne"
        const alto = dentro(262, 328)
        const chuva = M1 ? 0 : dentro(156, 190)
        const neve = M1 ? 0 : dentro(108, 146)
        const casa1 = M1 ? 1 - faixa(d, 98, 110) : 0
        vai(vento.g.gain, 0.03 + (1 - casa1) * (0.05 + ar * 0.27) + 0.12 * alto + 0.07 * neve, 0.5)
        vai(folhas.g.gain, (0.004 + ar * 0.02) * Math.max(M1 ? dentro(108, 190) : 0, dentro(334, 402)) + 0.03 * chuva, 0.4)
        vai(queda.g.gain, 0.05 * alto + 0.07 * chuva, 0.8)
        vai(agua.g.gain, 0.01 * faixa(d, 396, 410) + 0.012 * chuva)
        grilos(faixa(d, M1 ? 376 : 384, 402))
        vai(
          manda.gain,
          mix(0.07, 0.4, Math.max(casa1 * 0.45, dentro(196, 256) * 0.7, alto * 0.7, M1 ? 0 : dentro(56, 100) * 0.8)),
          0.8,
        )
        if (ultimo < proximo) {
          return
        }
        proximo = ultimo + (chuva > 0.5 ? ale(0.5, 1.4) : ale(5, 12))
        const p = saida(ale(-0.7, 0.7))
        if (M1) {
          if (d < 102) {
            if (Math.random() < 0.5) {
              sopra({ f: 2600, f2: 4200, q: 0.8, vol: 0.05, sobe: 0.09, cai: 0.2, para: p })
            } else {
              madeira(ale(150, 210), 0.05, p)
            }
          } else if (d < 148) {
            madeira(ale(320, 520), 0.05, p)
          } else if (d < 192) {
            sino(ale(1500, 2100), 0.012, 0.4, p)
            madeira(ale(200, 260), 0.04, p, ultimo + 0.25)
          } else if (d < 262) {
            sopra({ f: 2200, f2: 3800, q: 0.8, vol: 0.06, sobe: 0.12, cai: 0.26, para: p })
          } else if (d < 328) {
            range(ale(420, 520), ale(560, 640), 0.5, 0.025, p)
          } else if (d < 392) {
            passaro(p)
          }
        } else if (d < 104) {
          nota({ f: ale(58, 72), f2: 44, vol: 0.09, cai: 1.1, sobe: 0.12, para: p })
        } else if (d < 148) {
          const f = ale(1500, 1900)
          for (let i = 0; i < 2; i++) {
            nota({ t: ultimo + i * 0.12, f, f2: f * 0.8, vol: 0.012, cai: 0.06, sobe: 0.01, para: p })
          }
        } else if (chuva > 0.5) {
          gota(0.05, p)
        } else if (d < 262) {
          sopra({ f: 900, f2: 1500, q: 0.6, vol: 0.05, sobe: 0.25, cai: 0.5, para: p })
        } else if (d > 334 && d < 384) {
          const f = ale(600, 840)
          for (let i = 0; i < 3; i++) {
            sino(f * ale(0.98, 1.02), 0.018, 0.5, p, ultimo + i * ale(0.16, 0.4))
          }
        } else if (d >= 396) {
          sino(ale(700, 1300), 0.02, 2.4, p)
        }
        return
      }
      if (mundo === "nietzsche" || mundo === "sartre") {
        const N = mundo === "nietzsche"
        const alto = dentro(262, 328)
        vai(vento.g.gain, 0.08 + ar * 0.28 + (N ? 0.09 * dentro(150, 236) + 0.14 * alto : 0.1 * alto), 0.5)
        vai(folhas.g.gain, (0.004 + ar * 0.02) * Math.max(dentro(N ? 56 : 108, 146), dentro(334, 402)), 0.4)
        vai(queda.g.gain, (N ? 0.07 : 0.035) * alto, 0.8)
        vai(agua.g.gain, 0.01 * faixa(d, 396, 410))
        grilos(N ? faixa(d, 336, 356) : 1 - faixa(d, 84, 100))
        vai(manda.gain, mix(0.07, 0.4, Math.max(dentro(194, 246) * (N ? 0.3 : 1), alto * 0.7)), 0.8)
        if (ultimo < proximo) {
          return
        }
        proximo = ultimo + ale(5, 12)
        const p = saida(ale(-0.7, 0.7))
        if (N) {
          if (d < 102) {
            const f = ale(600, 840)
            for (let i = 0; i < 3; i++) {
              sino(f, 0.02, 0.5, p, ultimo + i * ale(0.16, 0.4))
            }
          } else if (d < 146) {
            sino(ale(190, 260), 0.05, 1.8, p)
          } else if (d > 228 && d < 262) {
            for (let i = 0; i < 4; i++) {
              nota({ t: ultimo + i * 0.12, f: [784, 988, 880, 1175][i], vol: 0.012, cai: 0.16, tipo: "triangle", para: p })
            }
          } else if (d > 266 && d < 326) {
            nota({ f: ale(1500, 1800), f2: ale(1050, 1200), vol: 0.014, cai: 0.5, sobe: 0.04, para: p })
          } else if (d > 334 && d < 384) {
            sino(587, 0.026, 2.4, p)
            proximo += 6
          }
        } else if (d < 102) {
          nota({ f: 330, f2: 322, vol: 0.012, cai: 1.2, sobe: 0.2, para: p })
        } else if (d > 148 && d < 192) {
          moedas(2, 0.018, p, ultimo)
          sino(ale(1500, 2100), 0.012, 0.4, p, ultimo + 0.2)
        } else if (d > 194 && d < 246) {
          madeira(ale(130, 170), 0.06, p)
          range(300, 380, 0.4, 0.03, p, ultimo + 0.3)
        } else if (d > 336 && d < 384) {
          nota({ f: ale(180, 260), vol: 0.014, cai: 0.6, sobe: 0.15, para: p })
        }
        return
      }
      if (platao) {
        const cav = 1 - faixa(d, 92, 108)
        const mar = dentro(262, 330)
        const onda = 0.55 + 0.45 * Math.sin(ultimo * 0.55)
        vai(vento.g.gain, 0.06 + (1 - cav) * (0.05 + ar * 0.26) + 0.05 * mar, 0.5)
        vai(folhas.g.gain, (0.004 + ar * 0.02) * Math.max(dentro(116, 190), dentro(336, 384)), 0.4)
        vai(queda.g.gain, 0.1 * mar * onda + 0.03 * faixa(d, 390, 410) * onda, 0.8)
        vai(agua.g.gain, 0.012 * mar * (1.2 - onda) + 0.008 * faixa(d, 398, 410), 0.5)
        vai(manda.gain, mix(0.07, 0.55, cav), 0.8)
        if (ultimo < proximo) {
          return
        }
        proximo = ultimo + ale(5, 12)
        const p = saida(ale(-0.7, 0.7))
        if (d < 100) {
          for (let i = 0, n = 1 + Math.floor(ale(0, 3)); i < n; i++) {
            gota(0.05, p, ultimo + i * ale(0.3, 0.7))
          }
        } else if (d > 132 && d < 190) {
          const f = ale(620, 860)
          for (let i = 0; i < 3; i++) {
            sino(f * ale(0.98, 1.02), 0.02, 0.5, p, ultimo + i * ale(0.16, 0.4))
          }
        } else if (d > 262 && d < 324) {
          nota({ f: ale(1250, 1500), f2: ale(900, 1050), vol: 0.012, cai: 0.35, sobe: 0.05, para: p })
        } else if (d > 334 && d < 384) {
          passaro(p)
        }
        return
      }
      if (ultimo < proximo) {
        return
      }

      proximo = ultimo + ale(5, 12)
      const p = saida(ale(-0.7, 0.7))
      if (d > 92 && d < 190) {
        passaro(p)
      } else if (d > 332 && d < 372) {
        for (let i = 0; i < 3; i++) {
          sino(ale(620, 1250), 0.022, 2.2, p, ultimo + i * ale(0.2, 0.55))
        }
      } else if (d > 52 && d < 90) {
        range(320, 260, 0.35, 0.03, p)
      } else if (d > 192 && d < 250) {
        nota({ f: ale(180, 240), vol: 0.02, cai: 1.4, sobe: 0.2, para: p })
      }
    },
    passo: (piso: Piso, forca = 1, lado = 0, quando = 0) => {
      if (!ligado) {
        return
      }
      const t = agora() + quando
      const p = saida(lado)
      const k = forca * ale(0.8, 1.1)
      const j = ale(0.92, 1.1)
      if (piso === "pedra") {
        nota({ t, f: 165 * j, f2: 75, vol: 0.2 * k, cai: 0.07, para: p })
        sopra({ t, f: 1900 * j, q: 1.6, vol: 0.34 * k, cai: 0.028, para: p })
        nota({ t, f: 860 * j, f2: 620, vol: 0.05 * k, cai: 0.025, tipo: "triangle", para: p })
        sopra({ t: t + 0.075, f: 1300 * j, q: 1, vol: 0.13 * k, cai: 0.035, para: p })
      } else if (piso === "grama") {
        nota({ t, f: 95 * j, f2: 58, vol: 0.15 * k, cai: 0.08, para: p })
        sopra({ t, f: 3300 * j, f2: 5200, q: 0.5, vol: 0.1 * k, sobe: 0.035, cai: 0.15, para: p })
        for (let i = 0; i < 9; i++) {
          sopra({
            t: t + 0.01 + Math.pow(Math.random(), 1.4) * 0.17,
            f: ale(2600, 6800),
            q: 2.4,
            vol: ale(0.05, 0.17) * k,
            cai: ale(0.006, 0.02),
            para: p,
          })
        }
      } else if (piso === "madeira") {
        madeira(175 * j, 0.16 * k, p, t)
        sopra({ t, f: 1500 * j, q: 1.4, vol: 0.16 * k, cai: 0.025, para: p })
        nota({ t: t + 0.03, f: 320 * j, f2: 250, vol: 0.03 * k, cai: 0.1, para: p })
      } else if (piso === "terra") {
        nota({ t, f: 120 * j, f2: 62, vol: 0.2 * k, cai: 0.08, para: p })
        sopra({ t, f: 620 * j, q: 0.7, vol: 0.3 * k, cai: 0.06, para: p })
        for (let i = 0; i < 5; i++) {
          sopra({ t: t + ale(0.01, 0.09), f: ale(1100, 2600), q: 2, vol: ale(0.04, 0.12) * k, cai: 0.012, para: p })
        }
      } else {
        sopra({ t, f: 700 * j, f2: 1900, q: 0.8, vol: 0.2 * k, sobe: 0.012, cai: 0.17, para: p })
        for (let i = 0; i < 3; i++) {
          gota(ale(0.02, 0.06) * k, p, t + ale(0.04, 0.24))
        }
      }
    },

    objeto: (i: number, lado = 0) => {
      if (!ligado) {
        return
      }
      const t = agora()
      const p = saida(lado)
      tecla(doAcorde(0), 0.05, t)
      ;[1, 2, 3].forEach((n, k) => tecla(doAcorde(n), 0.045 - k * 0.006, t + 0.5 + k * 0.17))
      sopra({ t, f: 2400, q: 1.2, vol: 0.12, cai: 0.018, para: p })
      const q = t + 0.07
      if (i === 0) {
        sopra({ t: q, f: 520, q: 0.8, vol: 0.4, cai: 0.07, para: p })
        sopra({ t: q + 0.12, f: 1500, f2: 700, q: 0.7, vol: 0.13, sobe: 0.05, cai: 0.16, para: p })
        moedas(6, 0.045, p, q + 0.2)
      }
      if (i === 1) {
        range(260, 520, 0.6, 0.22, p, q)
        nota({ t: q + 0.6, f: 150, f2: 90, vol: 0.2, cai: 0.14, para: p })
      }
      if (i === 2) {
        sino(980, 0.13, 2, p, q)
        sopra({ t: q, f: 500, f2: 260, q: 1, vol: 0.12, sobe: 0.2, cai: 0.4, para: p })
      }
      if (i === 3) {
        sopra({ t: q, f: 300, f2: 170, q: 0.8, vol: 0.55, sobe: 0.12, cai: 0.5, para: p, fonte: marrom })
        range(700, 500, 0.45, 0.07, p, q)
        nota({ t: q + 0.55, f: 110, f2: 52, vol: 0.38, cai: 0.2, para: p })
      }
      if (i === 4) {
        range(380, 760, 0.55, 0.2, p, q)
        madeira(210, 0.2, p, q + 0.6)
        moedas(4, 0.03, p, q + 0.62)
      }
      if (i === 5) {
        sopra({ t: q, f: 420, f2: 1500, q: 0.7, vol: 0.32, sobe: 0.05, cai: 0.1, para: p })
        nota({ t: q + 0.08, f: 190, f2: 85, vol: 0.24, cai: 0.11, para: p })
        for (let k = 0; k < 4; k++) {
          sopra({ t: q + 0.17 + k * 0.07, f: 900, q: 0.7, vol: 0.12 / (k + 1), sobe: 0.012, cai: 0.045, para: p })
        }
      }
      if (i === 6) {
        sino(740, 0.24, 3.2, p, q)
        sino(740, 0.12, 2.6, p, q + 0.42)
      }
      if (i === 7) {
        ;[0, 0.13, 0.3].forEach((s, k) => madeira([240, 290, 205][k], 0.24, p, q + s))
      }
      if (i === 9) {
        ;[0, 1, 2, 3, 4, 5].forEach((n) => {
          const f = 440 * Math.pow(2, (doAcorde(n, 1) - 69) / 12)
          nota({ t: q + n * 0.11, f, vol: 0.09, cai: 1.8, sobe: 0.004, tipo: "triangle", para: p })
        })
      }
      if (i === 8) {
        brilho(0.06, p, 7, 1046)
      }
    },
    toque: () => {
      if (ligado) {
        const p = saida()
        nota({ f: 520, f2: 440, vol: 0.06, cai: 0.09, tipo: "triangle", para: p })
        sopra({ f: 2100, q: 1.4, vol: 0.09, cai: 0.014, para: p })
      }
    },
    segue: () => {
      if (ligado) {
        sopra({ f: 900, f2: 2600, q: 0.6, vol: 0.09, sobe: 0.12, cai: 0.35, para: saida() })
      }
    },
    portal: () => {
      if (ligado) {
        const p = saida()
        nota({ f: 98, f2: 60, vol: 0.26, cai: 0.6, para: p })
        ;[43, 50, 55, 59, 62, 67, 74].forEach((m, k) => tecla(m, 0.04 - k * 0.0025, agora() + 0.1 + k * 0.13))
      }
    },

    entrada: (id: string, k: number, dt: number, lado = 0) => {
      if (id !== entId) {
        entId = id
        entK = k
        return void (entAnda = 0)
      }
      const de = entK
      const dk = Math.abs(k - de)
      entK = k
      if (!ligado || !dt || dk < 1e-5 || dk > 0.25) {
        return
      }
      const t = agora()
      const forca = limita(dk / Math.max(dt, 0.004) / 0.36, 0.2, 1)
      const p = saida(lado * 0.7)
      const abrindo = k > de
      const passou = (x: number) => de < x !== k < x
      const eco2 = (g: number) => {
        const e = ac.createGain()
        e.gain.value = g
        e.connect(eco)
        return e
      }

      const arrasta = (l: typeof ronco, vol: number, fr: number) => {
        l.f.frequency.setTargetAtTime(fr, t, 0.08)
        l.g.gain.cancelScheduledValues(t)
        l.g.gain.setTargetAtTime(vol * forca, t, 0.07)
        l.g.gain.setTargetAtTime(0, t + 0.14, 0.1)
      }
      const cada = (passo: number, faz1: () => void) => {
        entAnda += dk
        if (entAnda >= passo) {
          entAnda %= passo
          faz1()
        }
      }
      const baque = (fr: number, vol: number) => {
        nota({ f: fr, f2: fr * 0.5, vol, cai: 0.32, para: p })
        sopra({ f: 320, f2: 120, q: 0.7, vol: vol * 1.1, sobe: 0.006, cai: 0.2, para: p, fonte: marrom })
      }
      if (id === "montaigne") {
        arrasta(ronco, 0.1, 190)
        cada(0.011, () => {
          const f = mix(330, 520, Math.sin(k * Math.PI * 1.5) * 0.5 + 0.5) * ale(0.96, 1.04)
          sopra({ f, q: 14, vol: 0.85 * forca * ale(0.45, 1), sobe: 0.004, cai: 0.05, para: p })
          sopra({ f: f * 2.02, q: 16, vol: 0.32 * forca * ale(0.3, 1), sobe: 0.004, cai: 0.035, para: p })
        })
        if (passou(0.015)) {
          madeira(210, 0.2, p)
          madeira(150, 0.16, p, t + 0.09)
        }
        if (passou(0.97)) {
          baque(120, 0.2)
          madeira(130, 0.16, p)
        }
      }
      if (id === "nietzsche") {
        arrasta(ronco, 0.42, mix(150, 260, k))
        arrasta(chiado, 0.006, mix(900, 500, k))
        cada(0.05, () => sopra({ f: ale(240, 420), q: 2, vol: 0.13 * forca, sobe: 0.004, cai: 0.07, para: p, fonte: marrom }))
        ;[0.2, 0.45, 0.7].forEach((x, i) => passou(x) && sino([294, 370, 440][abrindo ? i : 2 - i], 0.085, 2.4, p))
        if (passou(0.97)) {
          baque(74, 0.24)
          sopra({ t: t + 0.05, f: 700, q: 0.6, vol: 0.05, sobe: 0.05, cai: 0.5, para: p })
        }
      }
      if (id === "sartre") {
        arrasta(ronco, 0.24, 260)
        arrasta(chiado, 0.014, mix(700, 1300, k))
        cada(0.045, () => {
          sopra({ f: ale(900, 1300), q: 3, vol: 0.09 * forca, cai: 0.025, para: p })
          nota({ f: ale(150, 175), vol: 0.035 * forca, cai: 0.04, tipo: "triangle", para: p })
        })
        if (passou(0.015)) {
          madeira(120, 0.18, p)
        }
        if (passou(0.97)) {
          baque(96, 0.24)
        }
      }
      if (id === "schopenhauer") {
        arrasta(chiado, 0.065, mix(1500, 2800, k))
        cada(0.075, () => {
          const f = ale(2300, 3300)
          nota({ f, vol: 0.036 * forca, cai: 0.14, para: p })
          nota({ f: f * 1.51, vol: 0.01 * forca, cai: 0.08, para: p })
        })
        if (passou(0.03)) {
          sopra({ f: 500, f2: 1700, q: 0.6, vol: 0.2, sobe: 0.12, cai: 0.4, para: p })
        }
      }
      if (id === "confucio") {
        arrasta(chiado, 0.012, mix(900, 1600, k))
        cada(0.05, () => {
          const f = ale(620, 980)
          nota({ f, f2: f * 0.9, vol: 0.05 * forca, cai: 0.06, tipo: "triangle", para: p })
          sopra({ f: f * 3, q: 2, vol: 0.05 * forca, cai: 0.025, para: p })
        })
        ;[0.2, 0.5, 0.82].forEach((x, i) => {
          if (passou(x)) {
            const f = [523, 659, 784][abrindo ? i : 2 - i]
            nota({ f, vol: 0.07, cai: 1.8, sobe: 0.003, para: p })
            nota({ f: f * 2.76, vol: 0.018, cai: 0.5, para: p })
          }
        })
      }
      if (id === "maquiavel") {
        arrasta(ronco, 0.13, mix(170, 260, k))
        cada(0.036, () => {
          const f = ale(640, 860)
          nota({ f, f2: f * 0.8, vol: 0.045 * forca, cai: 0.06, tipo: "triangle", para: p })
          nota({ f: f * 2.7, vol: 0.012 * forca, cai: 0.09, para: p })
          madeira(ale(120, 150), 0.05 * forca, p)
        })
        if (passou(0.015)) {
          madeira(130, 0.18, p)
        }
        if (passou(0.97)) {
          baque(88, 0.22)
          sino(330, 0.03, 1.4, p)
        }
      }
      if (id === "creditos") {
        arrasta(chiado, 0.045, mix(900, 2300, Math.sin(k * Math.PI)))
        cada(0.035, () => sopra({ f: ale(700, 1500), q: 1.1, vol: 0.075 * forca, sobe: 0.02, cai: 0.08, para: p }))
        ;[0.05, 0.18, 0.31, 0.44, 0.57, 0.69, 0.81, 0.93].forEach(
          (x, i) => passou(x) && tecla(doAcorde([0, 1, 2, 3, 4, 5, 6, 7][i], 1), 0.05),
        )
      }
      if (id === "platao") {
        arrasta(ronco, 0.2, mix(110, 210, k))
        ;[0.12, 0.34, 0.52, 0.7, 0.86].forEach((x) => {
          if (passou(x)) {
            gota(0.05, p)
            gota(0.07, eco2(0.8), t + 0.02)
          }
        })
      }
    },

    arco: () => {
      if (ligado) {
        const p = saida()
        sopra({ f: 260, f2: 520, q: 0.6, vol: 0.2, sobe: 0.25, cai: 0.7, para: p, fonte: marrom })
        sino(196, 0.1, 3.2, p)
        sino(294, 0.045, 2.4, p, agora() + 0.16)
      }
    },
    fechado: () => {
      if (ligado) {
        const p = saida()
        madeira(150, 0.22, p)
        madeira(140, 0.16, p, agora() + 0.16)
      }
    },
    revela: () => {
      if (ligado) {
        const p = saida(ale(-0.3, 0.3))
        gota(0.06, p)
        ;[1, 3].forEach((n, k) => tecla(doAcorde(n, 2), 0.04, agora() + 0.06 + k * 0.12))
      }
    },
    capa: (abre: boolean) => {
      if (ligado) {
        sopra({
          f: abre ? 380 : 900,
          f2: abre ? 1300 : 300,
          q: 0.7,
          vol: abre ? 0.3 : 0.16,
          sobe: abre ? 0.14 : 0.05,
          cai: 0.4,
          para: saida(),
        })
      }
    },
    asas: () => {
      if (ligado) {
        const t = agora()
        for (let i = 0; i < 30; i++) {
          sopra({
            t: t + Math.pow(i / 30, 0.8) * 2.1 + ale(0, 0.05),
            f: ale(650, 1500),
            q: 0.9,
            vol: 0.13 * (1 - i / 34) * ale(0.5, 1),
            sobe: 0.012,
            cai: 0.05,
            para: i % 6 ? frente : saida(ale(-0.6, 0.6)),
          })
        }
      }
    },
    apaga: () => {
      if (ligado) {
        const p = saida(ale(-0.7, 0.7))
        sopra({ f: 1700, q: 3, vol: 0.09, cai: 0.012, para: p })
        nota({ f: 300, f2: 170, vol: 0.025, cai: 0.12, para: p })
      }
    },

    voam: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        for (let i = 0; i < 9; i++) {
          sopra({
            t: t + i * 0.062 + ale(0, 0.012),
            f: ale(800, 1500),
            q: 0.9,
            vol: 0.055 * (1 - i / 11),
            sobe: 0.01,
            cai: 0.04,
            para: p,
          })
        }
      }
    },
    pinga: (forca: number, lado = 0) => {
      if (ligado) {
        gota(0.05 * forca, saida(lado))
      }
    },
    mergulha: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        sopra({ t, f: 700, f2: 1800, q: 0.6, vol: 0.07, sobe: 0.05, cai: 0.35, para: p })
        sopra({ t: t + 1.42, f: 1500, f2: 500, q: 0.6, vol: 0.11, sobe: 0.03, cai: 0.5, para: p })
        gota(0.04, p, t + 1.55)
      }
    },
    sapo: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        for (let i = 0; i < 5; i++) {
          nota({ t: t + i * 0.028, f: 190 + i * 9, vol: 0.03, cai: 0.03, tipo: "triangle", para: p })
        }
        sopra({ t: t + 0.6, f: 900, f2: 420, q: 0.8, vol: 0.1, sobe: 0.01, cai: 0.2, para: p })
        nota({ t: t + 0.6, f: 260, f2: 620, vol: 0.07, cai: 0.12, escorrega: 0.09, para: p })
      }
    },
    cacareja: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        for (const [q, f] of [
          [0, 430],
          [0.2, 450],
          [0.38, 440],
          [0.62, 610],
        ]) {
          nota({ t: t + q, f, f2: f * 0.82, vol: 0.022, cai: q > 0.5 ? 0.2 : 0.08, sobe: 0.012, tipo: "triangle", para: p })
        }
        for (let i = 0; i < 5; i++) {
          nota({ t: t + 1 + i * 0.17, f: ale(2900, 3500), f2: ale(2300, 2700), vol: 0.007, cai: 0.06, sobe: 0.01, para: p })
        }
      }
    },
    patinhas: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        for (let i = 0; i < 9; i++) {
          sopra({ t: t + i * 0.085, f: ale(2400, 3400), q: 2.4, vol: 0.03, cai: 0.012, para: p })
        }
      }
    },
    sineta: (n: number, lado = 0) => {
      if (ligado) {
        sino([784, 880, 988, 1175, 1319][n % 5], 0.028, 1.5, saida(lado), agora() + ale(0, 0.06))
      }
    },
    tabua: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        gota(0.022, p, t)
        madeira(ale(165, 260), 0.085, p, t + 0.12)
      }
    },

    flecha: (lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        nota({ f: 190, f2: 120, vol: 0.07, cai: 0.16, tipo: "triangle", para: p })
        sopra({ t: t + 0.03, f: 900, f2: 2100, q: 1.2, vol: 0.07, sobe: 0.25, cai: 0.9, para: p })
        madeira(170, 0.07, p, t + 1.68)
        sopra({ t: t + 1.68, f: 700, q: 0.8, vol: 0.06, sobe: 0.004, cai: 0.09, para: p })
      }
    },
    jade: (n: number, lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const f = [523, 587, 659, 784, 880, 988, 1047][n % 7]
        nota({ f, vol: 0.075, cai: 1.9, sobe: 0.003, para: p })
        nota({ f: f * 2.76, vol: 0.02, cai: 0.6, para: p })
        nota({ f: f * 5.4, vol: 0.008, cai: 0.16, para: p })
        madeira(f * 0.7, 0.02, p)
      }
    },
    badala: (n: number, lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        sino([262, 220, 165][n % 3], 0.13, 4.2, p)
        madeira(150, 0.05, p)
      }
    },
    acende: (n: number) => {
      if (ligado) {
        tecla(doAcorde([0, 1, 2, 3, 4, 5, 4, 6][n % 8], 1), 0.042)
      }
    },

    pagina: (perto: number, lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        sopra({ t, f: ale(1700, 2300), f2: ale(3000, 3800), q: 0.8, vol: 0.032 * perto, sobe: 0.09, cai: 0.2, para: p })
        sopra({ t: t + ale(0.6, 0.78), f: ale(1100, 1500), q: 0.9, vol: 0.022 * perto, sobe: 0.01, cai: 0.07, para: p })
      }
    },

    cafe: (seg: number, lado = 0) => {
      if (!ligado) {
        return
      }
      const p = saida(lado)
      const t = agora() + 0.02
      const corpo = ac.createBufferSource()
      const f = ac.createBiquadFilter()
      const g = ac.createGain()
      corpo.buffer = branco
      corpo.loop = true
      f.type = "bandpass"
      f.Q.value = 1.1
      f.frequency.setValueAtTime(620, t)
      f.frequency.exponentialRampToValueAtTime(1500, t + seg)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.05, t + 0.18)
      g.gain.setValueAtTime(0.05, t + seg - 0.35)
      g.gain.linearRampToValueAtTime(0, t + seg)
      corpo.connect(f).connect(g).connect(p)
      corpo.start(t)
      corpo.stop(t + seg + 0.05)
      for (let q = 0.05; q < seg - 0.1; q += ale(0.035, 0.085)) {
        const u = q / seg
        const f0 = mix(360, 860, u) * ale(0.82, 1.25)
        nota({
          t: t + q,
          f: f0,
          f2: f0 * ale(1.3, 1.8),
          vol: 0.046 * ale(0.4, 1),
          cai: ale(0.035, 0.07),
          sobe: 0.006,
          escorrega: 0.045,
          para: p,
        })
      }
      gota(0.045, p, t + seg + 0.12)
      gota(0.03, p, t + seg + 0.42)
    },

    pincelada: (seg: number, lado = 0) => {
      if (ligado) {
        sopra({ f: 1900, f2: 2700, q: 0.7, vol: 0.026, sobe: seg * 0.3, cai: seg * 0.8, para: saida(lado) })
      }
    },

    vira: () => {
      if (ligado) {
        const p = saida()
        const t = agora()
        sopra({ t, f: 1500, f2: 3000, q: 0.7, vol: 0.055, sobe: 0.1, cai: 0.24, para: p })
        sopra({ t: t + 0.34, f: 2600, q: 1.1, vol: 0.04, cai: 0.05, para: p })
        tecla(doAcorde(Math.floor(ale(0, 4)), 1), 0.035, t + 0.3)
      }
    },

    tecla: (n: number, forca: number, lado = 0) => {
      if (ligado) {
        const g = n % 1 ? 3 + (Math.floor(n) % 3) : [0, 1, 2, 1, 3, 2, 4, 3][Math.floor(n) % 8]
        tecla(doAcorde(g, 1), 0.07 + 0.05 * forca)
        if (forca > 0.9) {
          tecla(doAcorde(g % 3, 0), 0.04)
        }
        madeira(120, 0.03 * forca, saida(lado))
      }
    },

    brota: (n: number, lado = 0) => {
      if (ligado) {
        const p = saida(lado)
        const t = agora()
        sopra({ t, f: 260, f2: 820, q: 1.6, vol: 0.11, sobe: 0.16, cai: 0.32, para: p })
        nota({ t, f: 130, f2: 240, vol: 0.05, cai: 0.35, sobe: 0.06, para: p })
        ;[0.42, 0.6, 0.71, 0.95].forEach((q) => gota(0.045, p, t + q + ale(0, 0.06)))
        tecla(doAcorde(n % 6, 1), 0.05, t + 0.2)
      }
    },
    corda: (n: number) => {
      if (ligado) {
        const p = saida((n - 2.5) * 0.15)
        const f = 440 * Math.pow(2, (doAcorde(n, 1) - 69) / 12)
        const t = agora()
        nota({ t, f, vol: 0.085, cai: 1.9, sobe: 0.004, tipo: "triangle", para: p })
        nota({ t, f: f * 2.003, vol: 0.03, cai: 0.9, sobe: 0.003, para: p })
        sopra({ t, f: f * 3, q: 3, vol: 0.04, cai: 0.02, para: p })
      }
    },

    late: (n = 2, forca = 1, lado = 0) => {
      if (!ligado) {
        return
      }
      const p = saida(lado)
      for (let i = 0, t = agora() + 0.03; i < n; i++, t += ale(0.21, 0.27)) {
        const j = ale(0.94, 1.07) * (i ? 1.05 : 1)
        const f = ac.createBiquadFilter()
        const g = ac.createGain()
        f.type = "bandpass"
        f.Q.value = 1.1
        f.frequency.setValueAtTime(950, t)
        f.frequency.exponentialRampToValueAtTime(2100 * j, t + 0.035)
        f.frequency.exponentialRampToValueAtTime(900, t + 0.13)
        g.gain.setValueAtTime(0, t)
        g.gain.linearRampToValueAtTime(0.16 * forca, t + 0.012)
        g.gain.setValueAtTime(0.16 * forca, t + 0.045)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15)
        f.connect(g).connect(p)
        for (const [r, v, tp] of [
          [1, 1, "sawtooth"],
          [1.995, 0.4, "triangle"],
        ] as [number, number, OscillatorType][]) {
          const o = ac.createOscillator()
          const a = ac.createGain()
          o.type = tp
          a.gain.value = v
          o.frequency.setValueAtTime(430 * j * r, t)
          o.frequency.exponentialRampToValueAtTime(860 * j * r, t + 0.035)
          o.frequency.exponentialRampToValueAtTime(390 * j * r, t + 0.14)
          o.connect(a).connect(f)
          o.start(t)
          o.stop(t + 0.17)
        }
        sopra({ t, f: 2400, q: 0.9, vol: 0.05 * forca, sobe: 0.006, cai: 0.05, para: p })
      }
    },
    fim: () => {
      if ("close" in ac) {
        ;(ac as AudioContext).close()
      }
    },
  }
}
