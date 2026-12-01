<script setup lang="ts">
const host = ref<HTMLDivElement | null>(null)
const paused = useState('astren-motion-paused', () => false)
let cleanup: (() => void) | undefined
let disposed = false
onMounted(async () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
  const THREE = await import('three').catch(() => null)
  if (!THREE) return
  if (disposed || !host.value) return
  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' }) } catch { return }
  const container = host.value
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  container.appendChild(renderer.domElement)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, 1, .1, 100)
  camera.position.z = 5
  const positions = new Float32Array(100 * 3)
  for (let i = 0; i < positions.length; i++) positions[i] = Math.sin(i * 127.1 + 31.7) * 4
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({ color: 0xe3c57a, size: .024, transparent: true, opacity: .7, depthWrite: false })
  const stars = new THREE.Points(geometry, material)
  scene.add(stars)
  let frame = 0, last = 0, visible = true
  const draw = (time: number) => {
    frame = requestAnimationFrame(draw)
    if (time - last < 33) return
    last = time
    stars.rotation.y += .001
    stars.rotation.z += .00035
    renderer.render(scene, camera)
  }
  const sync = () => {
    cancelAnimationFrame(frame)
    if (!paused.value && visible && !document.hidden) frame = requestAnimationFrame(draw)
    else renderer.render(scene, camera)
  }
  const resize = new ResizeObserver(() => {
    const { width, height } = container.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.render(scene, camera)
  })
  resize.observe(container)
  const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync() })
  observer.observe(container)
  document.addEventListener('visibilitychange', sync)
  const unwatch = watch(paused, sync)
  sync()
  cleanup = () => { cancelAnimationFrame(frame); unwatch(); resize.disconnect(); observer.disconnect(); document.removeEventListener('visibilitychange', sync); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.domElement.remove() }
})
onBeforeUnmount(() => { disposed = true; cleanup?.() })
</script>
<template><div ref="host" class="lunar-canvas" aria-hidden="true"></div></template>
