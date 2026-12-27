import * as THREE from "three"

type Solido = THREE.Object3D & { nvLugar?: Float64Array; nvPai?: THREE.Object3D | null }
const P3 = THREE.Object3D.prototype as unknown as { nvGuarda?: boolean; updateMatrix(this: Solido): void }
if (!P3.nvGuarda) {
  P3.nvGuarda = true
  const compoe = P3.updateMatrix
  P3.updateMatrix = function () {
    compoe.call(this)
    const g = (this.nvLugar ??= new Float64Array(10))
    const p = this.position
    const q = this.quaternion
    const e = this.scale
    g[0] = p.x
    g[1] = p.y
    g[2] = p.z
    g[3] = q.x
    g[4] = q.y
    g[5] = q.z
    g[6] = q.w
    g[7] = e.x
    g[8] = e.y
    g[9] = e.z
  }
}

export const poeNoLugar = (o: Solido, forca = false) => {
  if (o.matrixAutoUpdate) {
    const g = o.nvLugar
    const p = o.position
    const q = o.quaternion as THREE.Quaternion & { _x: number; _y: number; _z: number; _w: number }
    const e = o.scale
    if (
      !g ||
      g[0] !== p.x ||
      g[1] !== p.y ||
      g[2] !== p.z ||
      g[3] !== q._x ||
      g[4] !== q._y ||
      g[5] !== q._z ||
      g[6] !== q._w ||
      g[7] !== e.x ||
      g[8] !== e.y ||
      g[9] !== e.z
    ) {
      o.updateMatrix()
    }
  }
  if (forca || o.matrixWorldNeedsUpdate || o.nvPai !== o.parent) {
    if (o.parent) {
      o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix)
    } else {
      o.matrixWorld.copy(o.matrix)
    }
    o.matrixWorldNeedsUpdate = false
    o.nvPai = o.parent
    forca = true
  }
  const f = o.children
  for (let i = 0; i < f.length; i++) {
    const c = f[i]
    if (c.visible) {
      poeNoLugar(c, forca)
    } else if (forca) {
      c.matrixWorldNeedsUpdate = true
    }
  }
}

export const normais = (g: THREE.BufferGeometry) => {
  const at = g.attributes.normal as THREE.BufferAttribute | undefined
  if (!at || !g.index) {
    return g.computeVertexNormals()
  }
  const P = g.attributes.position.array
  const N = at.array
  const I = g.index.array
  N.fill(0)

  for (let i = 0; i < I.length; i += 3) {
    const a = I[i] * 3
    const b = I[i + 1] * 3
    const c = I[i + 2] * 3
    const bx = P[b]
    const by = P[b + 1]
    const bz = P[b + 2]
    const ux = P[c] - bx
    const uy = P[c + 1] - by
    const uz = P[c + 2] - bz
    const vx = P[a] - bx
    const vy = P[a + 1] - by
    const vz = P[a + 2] - bz
    const x = uy * vz - uz * vy
    const y = uz * vx - ux * vz
    const z = ux * vy - uy * vx
    N[a] += x
    N[a + 1] += y
    N[a + 2] += z
    N[b] += x
    N[b + 1] += y
    N[b + 2] += z
    N[c] += x
    N[c + 1] += y
    N[c + 2] += z
  }

  for (let i = 0; i < N.length; i += 3) {
    const k = 1 / (Math.sqrt(N[i] * N[i] + N[i + 1] * N[i + 1] + N[i + 2] * N[i + 2]) || 1)
    N[i] *= k
    N[i + 1] *= k
    N[i + 2] *= k
  }
  at.needsUpdate = true
}
