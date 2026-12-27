import { borrao, graos } from "./papel"
import { sorteio } from "../util/conta"

let papelLivro = ""

export const folhaDoLivro = () => {
  if (papelLivro) {
    return papelLivro
  }
  const c = document.createElement("canvas")
  const W = (c.width = 460)
  const H = (c.height = 600)
  const x = c.getContext("2d")!
  const q = sorteio(5)
  x.fillStyle = "#f6ecd8"
  x.fillRect(0, 0, W, H)
  for (let i = 0; i < 40; i++) {
    x.globalAlpha = 0.07
    x.fillStyle = ["#e2c99a", "#fffaf0", "#d8b98c", "#efe0c0"][i % 4]
    borrao(x, q() * W, q() * H, 40 + q() * 110, q, 0.5)
  }
  x.globalAlpha = 0.09
  x.strokeStyle = "#a9824e"
  for (let i = 0; i < 90; i++) {
    const a = q() * W
    const b = q() * H
    const g = q() * 6.28
    x.lineWidth = 0.6
    x.beginPath()
    x.moveTo(a, b)
    x.quadraticCurveTo(a + Math.cos(g) * 8, b + Math.sin(g) * 8, a + Math.cos(g + 0.6) * 15, b + Math.sin(g + 0.6) * 15)
    x.stroke()
  }
  x.globalAlpha = 0.55
  x.fillStyle = x.createPattern(graos(), "repeat")!
  x.fillRect(0, 0, W, H)
  papelLivro = `url(${c.toDataURL("image/webp", 0.86)})`
  c.width = c.height = 0
  return papelLivro
}
