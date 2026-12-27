export type Piso = "pedra" | "grama" | "terra" | "agua" | "madeira"
export const pisoEm = (d: number): Piso =>
  d > 405 ? "madeira" : d < 91 || (d > 279 && d < 327) ? "pedra" : d < 192 || d > 326 ? "grama" : "terra"
