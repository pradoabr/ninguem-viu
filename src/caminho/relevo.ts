import { PENSA_D, longeP, trilhoX } from "./trilho"
import { faixa, mix } from "../util/conta"

export const relevoKant = (x: number, z: number) => {
  const d = -z
  const lado = Math.abs(x - trilhoX(d))
  const duna =
    2.2 * Math.sin(x * 0.07 + z * 0.035) + 1.6 * Math.sin(x * 0.031 - z * 0.06 + 2) + 1.1 * Math.sin(z * 0.11 + x * 0.02)
  const longe = faixa(lado, 5, 38)
  const abismo = faixa(d, 283, 290) * (1 - faixa(d, 316, 323))

  const l = x - trilhoX(d)
  const agua = Math.max(
    1 - faixa(Math.hypot(d - 160, l - 18), 9, 13),
    1 - faixa(Math.hypot(d - 178, l + 19), 9, 13),
    faixa(d, 406, 413) * (1 - faixa(Math.abs(l), 60, 80)),
  )
  return mix(longe * (duna + 2.4) + 0.12 * Math.sin(x * 0.4 + z * 0.23), -0.75, agua) - abismo * 34
}

export const relevoPlatao = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const duna =
    2.4 * Math.sin(x * 0.06 + z * 0.04 + 1) + 1.5 * Math.sin(x * 0.034 - z * 0.05) + 0.9 * Math.sin(z * 0.12 + x * 0.03)
  const longe = faixa(lado, 5, 34) * mix(0.15, 1, faixa(d, 104, 118))
  const mar = Math.max(
    faixa(d, 264, 272) * (1 - faixa(d, 322, 332)) * faixa(lado, 3.2, 5.4),
    faixa(d, 406, 413) * (1 - faixa(lado, 60, 80)),
  )
  const fenda = Math.exp(-(((l + 12 + 2 * Math.sin(d * 0.3)) / 2.6) ** 2)) * faixa(d, 146, 154) * (1 - faixa(d, 176, 186))
  return mix(longe * (duna + 2.6) + 0.12 * Math.sin(x * 0.4 + z * 0.23), -0.75, mar) - fenda * 7
}

export const relevoNietzsche = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const dese = faixa(d, 138, 160) * (1 - faixa(d, 246, 266))
  const duna =
    1.8 * Math.sin(x * 0.055 + z * 0.03) +
    1.3 * Math.sin(x * 0.03 - z * 0.055 + 2) +
    dese * (3.4 * Math.sin(x * 0.075 + z * 0.05 + 1.2) + 1.6)
  const agua = faixa(d, 406, 413) * (1 - faixa(lado, 60, 80))
  const abismo = faixa(d, 283, 290) * (1 - faixa(d, 316, 323))
  return mix(faixa(lado, 5.5, 36) * (duna + 2.2) + 0.12 * Math.sin(x * 0.4 + z * 0.23), -0.75, agua) - abismo * 34
}

export const relevoCreditos = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = l < 0 && d > PENSA_D - 40 && d < PENSA_D + 40 ? Math.min(Math.abs(l), 7 + longeP(x, z) * 0.9) : Math.abs(l)
  const duna = 1.9 * Math.sin(x * 0.055 + z * 0.045 + 2) + 1.3 * Math.sin(x * 0.034 - z * 0.05) + 0.6 * Math.sin(z * 0.13 + 1)
  return mix(
    faixa(lado, 7, 38) * (duna + 2.2) + 0.08 * Math.sin(x * 0.4 + z * 0.23),
    -0.75,
    faixa(d, 406, 413) * (1 - faixa(lado, 60, 80)),
  )
}

export const relevoSartre = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const plano = 1 - 0.92 * (1 - faixa(d, 100, 116)) - 0.7 * faixa(d, 146, 158) * (1 - faixa(d, 250, 266))
  const duna = 1.7 * Math.sin(x * 0.06 + z * 0.04 + 3) + 1.2 * Math.sin(x * 0.034 - z * 0.05 + 1) + 0.7 * Math.sin(z * 0.12)
  const agua = faixa(d, 406, 413) * (1 - faixa(lado, 60, 80))
  const abismo = faixa(d, 283, 290) * (1 - faixa(d, 316, 323))
  return mix(faixa(lado, 5.5, 36) * plano * (duna + 2) + 0.1 * Math.sin(x * 0.4 + z * 0.23), -0.75, agua) - abismo * 34
}

export const relevoMontaigne = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const plano = 1 - 0.95 * (1 - faixa(d, 104, 118)) - 0.6 * faixa(d, 150, 160) * (1 - faixa(d, 188, 200))
  const duna = 1.7 * Math.sin(x * 0.055 + z * 0.045 + 1) + 1.2 * Math.sin(x * 0.032 - z * 0.05 + 3) + 0.6 * Math.sin(z * 0.12 + 2)
  const agua = faixa(d, 406, 413) * (1 - faixa(lado, 60, 80))
  const abismo = faixa(d, 283, 290) * (1 - faixa(d, 316, 323))
  return mix(faixa(lado, 6, 38) * plano * (duna + 2.2) + 0.1 * Math.sin(x * 0.4 + z * 0.23), -0.75, agua) - abismo * 34
}

export const relevoConfucio = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const plano = 1 - 0.8 * (1 - faixa(d, 104, 122)) - 0.5 * faixa(d, 190, 200) * (1 - faixa(d, 330, 344))
  const duna =
    1.7 * Math.sin(x * 0.055 + z * 0.04 + 0.6) + 1.2 * Math.sin(x * 0.031 - z * 0.052 + 1.4) + 0.6 * Math.sin(z * 0.12 + 3)
  const lago = faixa(d, 196, 202) * (1 - faixa(d, 250, 257)) * faixa(lado, 2.7, 4.3) * (1 - faixa(lado, 20, 30))
  const rio = faixa(d, 281, 286) * (1 - faixa(d, 320, 325))
  return mix(
    faixa(lado, 6, 38) * plano * (duna + 2.1) + 0.1 * Math.sin(x * 0.4 + z * 0.23),
    -0.85,
    Math.max(lago, rio, faixa(d, 406, 413) * (1 - faixa(lado, 60, 80))),
  )
}

export const relevoMaquiavel = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const plano = 1 - 0.94 * (1 - faixa(d, 104, 116)) - 0.7 * faixa(d, 104, 112) * (1 - faixa(d, 146, 156))
  const duna =
    1.6 * Math.sin(x * 0.05 + z * 0.045 + 1.2) + 1.2 * Math.sin(x * 0.033 - z * 0.05 + 2.4) + 0.6 * Math.sin(z * 0.12 + 1)
  const monte =
    faixa(lado, 8, 20) * ((l < 0 ? 9.5 : 7.5) * Math.exp(-(((d - (l < 0 ? 222 : 238)) / 15) ** 2) - ((lado - 27) / 11) ** 2))
  const rio = faixa(d, 281, 286) * (1 - faixa(d, 320, 325))
  return (
    mix(
      faixa(lado, 6, 38) * plano * (duna + 2) + monte + 0.1 * Math.sin(x * 0.4 + z * 0.23),
      -0.85,
      Math.max(rio, faixa(d, 406, 413) * (1 - faixa(lado, 60, 80))),
    ) -
    rio * 3
  )
}

export const relevoSchopenhauer = (x: number, z: number) => {
  const d = -z
  const l = x - trilhoX(d)
  const lado = Math.abs(l)
  const neve = faixa(d, 104, 114) * (1 - faixa(d, 146, 154))
  const duna =
    1.8 * Math.sin(x * 0.06 + z * 0.035 + 2) +
    1.3 * Math.sin(x * 0.03 - z * 0.055) +
    0.7 * Math.sin(z * 0.11 + 1) +
    neve * 0.8 * Math.sin(x * 0.16 + z * 0.12)
  const agua = faixa(d, 406, 413) * (1 - faixa(lado, 60, 80))
  const abismo = faixa(d, 283, 290) * (1 - faixa(d, 316, 323))
  return (
    mix(
      faixa(lado, 6.5, 38) * (1 - 0.6 * faixa(d, 150, 160) * (1 - faixa(d, 256, 268))) * (duna + 2.2) +
        0.1 * Math.sin(x * 0.4 + z * 0.23),
      -0.75,
      agua,
    ) -
    abismo * 34
  )
}
