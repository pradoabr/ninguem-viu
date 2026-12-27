export type Frase = {
  d: number
  lado: number
  texto: string
  sub?: string
  carta?: string
  mini?: boolean
  v?: number
  p?: number
  cedo?: number
  pe?: number
}
export type Oculto = [number, number, number, number, string, (boolean | number)?]
export type Ideia = { titulo: string; texto: string }
export type Citacao = { em: number; quem: string; obra: string; fala: string; nota?: string; link: string; onde: string }
export type Tom = [number, string[]]
export type Achado = {
  p?: number
  d: number
  lado: number
  y: number
  m: number | string
  nome: string
  titulo: string
  texto: string[]
  outro: string
  fonte: string
  som: number
}
export type Trilhas = Partial<Record<string, number>>
export type Mundo =
  "kant" | "platao" | "nietzsche" | "sartre" | "montaigne" | "schopenhauer" | "confucio" | "maquiavel" | "creditos"
