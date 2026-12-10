import { useEffect, useRef } from 'react'

interface Ember {
  x: number
  y: number
  radius: number
  speed: number
  drift: number
  phase: number
  alpha: number
  color: string
}

/** Hero 区域的火星粒子。遵循减少动态效果偏好，并在不可见时暂停。 */
export function EmberField({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const palette = ['#f6c879', '#ff9a55', '#e05a2e', '#ffd9a0']
    const embers: Ember[] = []
    let width = 0
    let height = 0
    let frame = 0
    let visible = true

    const build = (count: number) => {
      embers.length = 0
      for (let index = 0; index < count; index += 1) {
        embers.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.6 + Math.random() * 2.2,
          speed: 0.12 + Math.random() * 0.5,
          drift: 0.2 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.12 + Math.random() * 0.5,
          color: palette[Math.floor(Math.random() * palette.length)],
        })
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      build(Math.round(Math.min(54, Math.max(16, width / 26))))
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      for (const ember of embers) {
        ember.y -= ember.speed
        ember.x += Math.sin(time / 1700 + ember.phase) * ember.drift * 0.28
        if (ember.y < -12) {
          ember.y = height + 12
          ember.x = Math.random() * width
        }
        if (ember.x < -12) ember.x = width + 12
        if (ember.x > width + 12) ember.x = -12
        context.globalAlpha = ember.alpha * (0.68 + 0.32 * Math.sin(time / 620 + ember.phase))
        context.fillStyle = ember.color
        context.beginPath()
        context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1
      frame = window.requestAnimationFrame(draw)
    }

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(draw)
    }
    const stop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
    }

    resize()
    start()

    const resizeObserver = new ResizeObserver(() => resize())
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible && !document.hidden) start()
        else stop()
      },
      { threshold: 0 },
    )
    intersectionObserver.observe(canvas)

    const onVisibilityChange = () => {
      if (document.hidden) stop()
      else if (visible) start()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="hero-embers" aria-hidden="true" />
}
