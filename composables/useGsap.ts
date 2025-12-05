import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useGsap = () => {
  const isClient = typeof window !== 'undefined'

  if (isClient) {
    gsap.registerPlugin(ScrollTrigger)
  }

  const fadeInUp = (element: string | Element, options: gsap.TweenVars = {}) => {
    if (!isClient) return
    return gsap.from(element, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  const fadeInLeft = (element: string | Element, options: gsap.TweenVars = {}) => {
    if (!isClient) return
    return gsap.from(element, {
      x: -60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  const fadeInRight = (element: string | Element, options: gsap.TweenVars = {}) => {
    if (!isClient) return
    return gsap.from(element, {
      x: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  const scaleIn = (element: string | Element, options: gsap.TweenVars = {}) => {
    if (!isClient) return
    return gsap.from(element, {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.7)',
      ...options
    })
  }

  const staggerFadeIn = (elements: string | Element[], options: gsap.TweenVars = {}) => {
    if (!isClient) return
    return gsap.from(elements, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      ...options
    })
  }

  const createScrollTrigger = (
    element: string | Element,
    animation: gsap.core.Animation,
    options: ScrollTrigger.Vars = {}
  ) => {
    if (!isClient) return
    return ScrollTrigger.create({
      trigger: element,
      start: 'top 80%',
      animation,
      toggleActions: 'play none none reverse',
      ...options
    })
  }

  const parallax = (element: string | Element, speed: number = 0.5) => {
    if (!isClient) return
    return gsap.to(element, {
      y: () => window.innerHeight * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })
  }

  const textReveal = (element: string | Element, options: gsap.TweenVars = {}) => {
    if (!isClient) return
    return gsap.from(element, {
      y: '100%',
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      ...options
    })
  }

  const magneticEffect = (element: HTMLElement, strength: number = 0.3) => {
    if (!isClient) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(element, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: 'power2.out'
      })
    }

    const handleMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: 'elastic.out(1, 0.3)'
      })
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }

  return {
    gsap,
    ScrollTrigger,
    fadeInUp,
    fadeInLeft,
    fadeInRight,
    scaleIn,
    staggerFadeIn,
    createScrollTrigger,
    parallax,
    textReveal,
    magneticEffect
  }
}
