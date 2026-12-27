import * as THREE from "three"

export function perfil(cor: string, cachecol: string | null, carta = true) {
  const el = document.createElement("canvas")
  el.width = 320
  el.height = 512
  const c = el.getContext("2d")!
  c.translate(140, 506)
  c.scale(500, 500)
  c.lineCap = "round"
  c.fillStyle = c.strokeStyle = cor
  for (const k of [-0.036, 0.03]) {
    c.beginPath()
    c.moveTo(k - 0.02, -0.14)
    c.lineTo(k - 0.019, -0.012)
    c.quadraticCurveTo(k - 0.018, 0, k, 0)
    c.lineTo(k + 0.05, 0)
    c.quadraticCurveTo(k + 0.054, -0.022, k + 0.02, -0.032)
    c.lineTo(k + 0.02, -0.14)
    c.closePath()
    c.fill()
  }
  c.beginPath()
  c.moveTo(-0.03, -0.8)
  c.bezierCurveTo(-0.08, -0.7, -0.06, -0.42, -0.12, -0.085)
  c.quadraticCurveTo(-0.02, -0.05, 0.1, -0.085)
  c.bezierCurveTo(0.05, -0.46, 0.075, -0.7, 0.03, -0.8)
  c.fill()
  c.beginPath()
  c.moveTo(0.015, -0.73)
  c.quadraticCurveTo(0.09, -0.6, carta ? 0.21 : 0.05, carta ? -0.65 : -0.44)
  c.lineWidth = 0.036
  c.stroke()
  c.beginPath()
  c.ellipse(0.006, -0.875, 0.036, 0.046, 0.1, 0, 7)
  c.fill()
  c.beginPath()
  c.ellipse(0.004, -0.9, 0.1, 0.015, 0.05, 0, 7)
  c.fill()
  c.beginPath()
  c.moveTo(-0.046, -0.9)
  c.quadraticCurveTo(-0.04, -0.99, 0.004, -0.99)
  c.quadraticCurveTo(0.05, -0.99, 0.052, -0.895)
  c.fill()
  c.beginPath()
  c.moveTo(0.002, -0.86)
  c.lineTo(0, -0.77)
  c.lineWidth = 0.034
  c.stroke()
  if (cachecol) {
    c.fillStyle = cachecol
    c.beginPath()
    c.moveTo(0.04, -0.82)
    c.lineTo(-0.03, -0.82)
    c.quadraticCurveTo(-0.14, -0.79, -0.25, -0.71)
    c.lineTo(-0.24, -0.665)
    c.quadraticCurveTo(-0.13, -0.745, -0.02, -0.775)
    c.lineTo(0.04, -0.78)
    c.fill()
  }

  if (carta) {
    c.save()
    c.translate(0.246, -0.672)
    c.rotate(-0.12)
    c.fillStyle = "#fbf3df"
    c.fillRect(-0.062, -0.042, 0.124, 0.084)
    c.strokeStyle = cor
    c.lineWidth = 0.005
    c.strokeRect(-0.062, -0.042, 0.124, 0.084)
    c.beginPath()
    c.moveTo(-0.062, -0.042)
    c.lineTo(0, 0.008)
    c.lineTo(0.062, -0.042)
    c.stroke()
    c.fillStyle = "#c22f2b"
    c.beginPath()
    c.arc(0, 0.006, 0.012, 0, 7)
    c.fill()
    c.restore()
  }

  const t = new THREE.CanvasTexture(el)
  t.anisotropy = 4
  return t
}
