import { WebGLRenderer, Scene, PerspectiveCamera, TorusKnotGeometry, Mesh, ShaderMaterial } from 'three'

export function mount(canvas, ready) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) return null
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true })
  const camera = new PerspectiveCamera(36, 1, 0.1, 40)
  camera.position.z = 6.55
  const scene = new Scene()
  const geometry = new TorusKnotGeometry(1, 0.405, 320, 48, 2, 3)
  // Studio highlights in view space, with fine grooves running around the tube.
  const material = new ShaderMaterial({
    vertexShader: `
      varying vec3 normalV;
      varying vec3 toEye;
      varying vec2 coord;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        normalV = normalMatrix * normal;
        toEye = -view.xyz;
        coord = uv;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying vec3 normalV;
      varying vec3 toEye;
      varying vec2 coord;
      void main() {
        vec3 n = normalize(normalV);
        vec3 eye = normalize(toEye);
        float edge = pow(1. - clamp(dot(eye,n),0.,1.), 2.);
        float light = dot(n,normalize(vec3(-.6,.8,.45))) * .5 + .5;
        float rib = coord.x * 148.;
        float detail = (1. - smoothstep(.20,.62,fwidth(rib)));
        float groove = .5 + .5*cos(6.2831853*rib);
        vec3 c = mix(vec3(.025,.045,.29),vec3(.16,.33,1.),smoothstep(.12,.83,light));
        c = mix(c,vec3(.50,.85,1.),smoothstep(.74,1.,light));
        c += vec3(.35,.54,.98)*edge;
        c += .40 * pow(max(0.,dot(reflect(-eye,n),normalize(vec3(-.75,.65,-.2)))),12.);
        c *= 1. - .36 * pow(groove,3.) * detail;
        c += .14 * pow(1.-groove,4.) * detail;
        gl_FragColor = vec4(c,1.);
      }`,
  })
  const shape = new Mesh(geometry, material)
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
    shape.rotation.set(0.22 * Math.sin(elapsed * 0.45), 0.28 * Math.cos(elapsed * 0.3), 0.48 + elapsed * 0.095)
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
