export const useTiltEffect = (maxTilt: number = 10) => {
  const tiltX = ref(0)
  const tiltY = ref(0)
  const glareX = ref(50)
  const glareY = ref(50)

  const handleMouseMove = (e: MouseEvent, element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    tiltX.value = ((y - centerY) / centerY) * -maxTilt
    tiltY.value = ((x - centerX) / centerX) * maxTilt
    glareX.value = (x / rect.width) * 100
    glareY.value = (y / rect.height) * 100
  }

  const handleMouseLeave = () => {
    tiltX.value = 0
    tiltY.value = 0
    glareX.value = 50
    glareY.value = 50
  }

  const tiltStyle = computed(() => ({
    transform: `perspective(1000px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`,
    transition: tiltX.value === 0 ? 'transform 0.5s ease' : 'transform 0.1s ease'
  }))

  const glareStyle = computed(() => ({
    background: `radial-gradient(circle at ${glareX.value}% ${glareY.value}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
    opacity: tiltX.value === 0 && tiltY.value === 0 ? 0 : 1
  }))

  return {
    tiltX,
    tiltY,
    handleMouseMove,
    handleMouseLeave,
    tiltStyle,
    glareStyle
  }
}
