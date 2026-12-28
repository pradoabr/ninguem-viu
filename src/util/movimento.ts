const CHAVE = "nv-calmo"

export const sistemaPedeCalma = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

const ativou = () => {
  try {
    return localStorage.getItem(CHAVE) === "0"
  } catch {
    return false
  }
}

export const calmo = { matches: sistemaPedeCalma() && !ativou() }

export const defineCalmo = (v: boolean) => {
  calmo.matches = v
  try {
    localStorage.setItem(CHAVE, v ? "1" : "0")
  } catch {}
}
