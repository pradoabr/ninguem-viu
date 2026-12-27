import type { Gatos } from "../../base/gatos"
import type { Base, Entrega } from "../../contexto"

export function* montaFerramentasMontaigne(cenario: Base & Gatos) {
  const { criaGato } = cenario
  const tons6: [string, string][] = [
    ["#b5574a", "#5f2430"],
    ["#5f8a7c", "#26473f"],
    ["#d0a052", "#77492a"],
    ["#5e7f9c", "#273f5c"],
    ["#8d6a86", "#452c48"],
    ["#c98a5a", "#6b3a28"],
  ]
  const novaGata = criaGato("#6d5a5e", "#2b2028")
  yield
  return { tons6, novaGata }
}

export type FerramentasMontaigne = Entrega<typeof montaFerramentasMontaigne>
