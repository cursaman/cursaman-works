import { WebGLRenderer, Scene, PerspectiveCamera, TorusKnotGeometry,
  BufferGeometry, Float32BufferAttribute, LineSegments, LineBasicMaterial, Color } from 'three'

export function mount(canvas, ready) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) return null
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true })
  const camera = new PerspectiveCamera(36, 1, 0.1, 40)
  camera.position.z = 6.45
  const scene = new Scene()
  // Trace the cross sections of a trefoil tube in one draw call.
  const rings = 230, sides = 64
  const tube = new TorusKnotGeometry(1, 0.345, rings, sides, 2, 3)
  const points = tube.attributes.position
  const positions = [], colors = []
  const blue = new Color('#466eff'), mint = new Color('#61ffda'), ice = new Color('#ecffff')
  const color = new Color()
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < sides; j++) {
      for (const k of [j, j + 1]) {
        const n = i * (sides + 1) + k
        positions.push(points.getX(n), points.getY(n), points.getZ(n))
        color.copy(blue).lerp(mint, 0.5 + 0.5 * Math.sin(i * Math.PI * 4 / rings))
          .lerp(ice, Math.max(0, points.getZ(n)) ** 3)
        colors.push(color.r, color.g, color.b)
      }
    }
  }
  tube.dispose()
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  const material = new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.78 })
  const shape = new LineSegments(geometry, material)
  scene.add(shape)
  let frame = 0, last = 0, elapsed = 0, visible = false, playing = false
  function draw(now) {
    frame = 0
    if (!visible || document.hidden || gl.isContextLost()) return
    if (playing) {
      elapsed += Math.min(now - last, 50) / 1000
      frame = requestAnimationFrame(draw)
    }
    last = now
    shape.rotation.set(0.22 * Math.sin(elapsed * 0.45), 0.28 * Math.cos(elapsed * 0.3), 0.36 + elapsed * 0.105)
    renderer.render(scene, camera)
  }
  function refresh() {
    cancelAnimationFrame(frame)
    draw(performance.now())
  }
  function resize() {
    const size = canvas.clientWidth
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
    renderer.setSize(size, size, false)
    refresh()
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh() })
  const bounds = new ResizeObserver(resize)
  const lost = () => ready(false)
  const restore = () => { ready(true); resize() }
  bounds.observe(canvas)
  observer.observe(canvas)
  document.addEventListener('visibilitychange', refresh)
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', restore)
  ready(true)
  return {
    play(value) { playing = value; refresh() },
    dispose() {
      observer.disconnect()
      bounds.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', restore)
      cancelAnimationFrame(frame)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
