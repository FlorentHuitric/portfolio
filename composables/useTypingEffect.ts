export const useTypingEffect = (words: string[], typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) => {
  const displayText = ref('')
  const currentWordIndex = ref(0)
  const isDeleting = ref(false)
  const isWaiting = ref(false)

  let timeoutId: ReturnType<typeof setTimeout> | null = null

  const type = () => {
    const currentWord = words[currentWordIndex.value]

    if (isWaiting.value) return

    if (!isDeleting.value) {
      displayText.value = currentWord.substring(0, displayText.value.length + 1)

      if (displayText.value === currentWord) {
        isWaiting.value = true
        timeoutId = setTimeout(() => {
          isWaiting.value = false
          isDeleting.value = true
          type()
        }, pauseDuration)
        return
      }
    } else {
      displayText.value = currentWord.substring(0, displayText.value.length - 1)

      if (displayText.value === '') {
        isDeleting.value = false
        currentWordIndex.value = (currentWordIndex.value + 1) % words.length
      }
    }

    const speed = isDeleting.value ? deletingSpeed : typingSpeed
    timeoutId = setTimeout(type, speed)
  }

  onMounted(() => {
    type()
  })

  onUnmounted(() => {
    if (timeoutId) clearTimeout(timeoutId)
  })

  return {
    displayText,
    currentWordIndex
  }
}
