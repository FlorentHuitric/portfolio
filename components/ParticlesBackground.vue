<script setup lang="ts">
import * as THREE from 'three'

const containerRef = ref<HTMLElement | null>(null)
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let particles: THREE.Points
let mouseX = 0
let mouseY = 0
let animationId: number

const initThree = () => {
  if (!containerRef.value) return

  // Scene
  scene = new THREE.Scene()

  // Camera
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.z = 50

  // Renderer
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  containerRef.value.appendChild(renderer.domElement)

  // Particles
  const particlesGeometry = new THREE.BufferGeometry()
  const particlesCount = 2000

  const posArray = new Float32Array(particlesCount * 3)
  const colorArray = new Float32Array(particlesCount * 3)

  for (let i = 0; i < particlesCount * 3; i += 3) {
    // Position
    posArray[i] = (Math.random() - 0.5) * 100
    posArray[i + 1] = (Math.random() - 0.5) * 100
    posArray[i + 2] = (Math.random() - 0.5) * 100

    // Color (blue to purple gradient)
    const t = Math.random()
    colorArray[i] = 0.055 + t * 0.49     // R: 14 -> 139
    colorArray[i + 1] = 0.647 - t * 0.28  // G: 165 -> 92
    colorArray[i + 2] = 0.913 - t * 0.12  // B: 233 -> 246
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3))

  // Material
  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.3,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
  })

  // Mesh
  particles = new THREE.Points(particlesGeometry, particlesMaterial)
  scene.add(particles)

  // Animation
  const animate = () => {
    animationId = requestAnimationFrame(animate)

    // Rotate particles
    particles.rotation.x += 0.0003
    particles.rotation.y += 0.0005

    // Mouse interaction
    particles.rotation.x += (mouseY * 0.00005 - particles.rotation.x * 0.001)
    particles.rotation.y += (mouseX * 0.00005 - particles.rotation.y * 0.001)

    renderer.render(scene, camera)
  }

  animate()

  // Event listeners
  window.addEventListener('resize', handleResize)
  window.addEventListener('mousemove', handleMouseMove)
}

const handleResize = () => {
  if (!camera || !renderer) return

  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

const handleMouseMove = (event: MouseEvent) => {
  mouseX = event.clientX - window.innerWidth / 2
  mouseY = event.clientY - window.innerHeight / 2
}

const cleanup = () => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('mousemove', handleMouseMove)

  if (renderer && containerRef.value) {
    containerRef.value.removeChild(renderer.domElement)
    renderer.dispose()
  }
}

onMounted(() => {
  initThree()
})

onUnmounted(() => {
  cleanup()
})
</script>

<template>
  <div
    ref="containerRef"
    class="fixed inset-0 pointer-events-none z-0"
    aria-hidden="true"
  />
</template>

<style scoped>
div :deep(canvas) {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
