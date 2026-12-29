import { useEffect, useRef } from 'react'

const random = Math.random
const scatter = () => random() + random() + random() - 1.5

function makeStar(_, i) {
  const field = i < 380
  const radius = 218 * random() ** 1.25
  const angle = i % 3 * Math.PI * 2 / 3 + radius * .023 + scatter() * .73
  return {
    field,
    x: field ? random() * 460 - 230 : radius * Math.cos(angle),
    y: field ? random() * 360 - 180 : radius * Math.sin(angle),
    height: scatter() * 21,
    size: i % 67 === 0 ? 2.6 : .48 + random() ** 3 * 1.25,
    phase: random() * Math.PI * 2,
    color: ['#f1eef7', '#b89aff', '#dad4ff', '#a9bbff', '#ffe4d5'][i % 5],
  }
}

export default function Galaxy({ position }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const stars = Array.from({ length: 2200 }, makeStar)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame, visible = false, time = 0, last = 0
    function glow(x, y, radius, color) {
      const light = ctx.createRadialGradient(x, y, 0, x, y, radius)
      light.addColorStop(0, color)
      light.addColorStop(1, 'transparent')
      ctx.fillStyle = light
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    }

    function draw(now) {
      const dt = Math.min((now - last) / 1000, .05)
      last = now
      const sunlight = document.documentElement.dataset.theme === 'light'
      const hole = position.current?.inHero && position.current
      const rect = hole && canvas.getBoundingClientRect()
      const pointer = hole && rect.width && {
        x: ((hole.x - rect.left) / rect.width - .5) * 460,
        y: ((hole.y - rect.top) / rect.height - .5) * 360,
      }
      if (!reduced.matches) time += dt
      ctx.clearRect(-230, -180, 460, 360)
      ctx.save()
      ctx.rotate(-.46)
      ctx.scale(1, .51)
      glow(0, 0, 203, '#8653fc55')
      glow(0, 0, 85, '#c19aff80')
      glow(0, 0, 32, '#fff1decc')
      ctx.restore()

      if (sunlight && pointer) {
        ctx.globalCompositeOperation = 'screen'
        glow(pointer.x, pointer.y, 185, '#ff985970')
        glow(pointer.x, pointer.y, 76, '#ffeaa8bd')
        ctx.globalCompositeOperation = 'source-over'
      }

      const cos = Math.cos(time * .055), sin = Math.sin(time * .055)
      for (const star of stars) {
        // Project the rotating spiral onto an inclined plane.
        const u = star.x * cos - star.y * sin
        const v = (star.x * sin + star.y * cos) * .51 + star.height
        let x = (star.field ? star.x : u * .896 + v * .444)
        let y = (star.field ? star.y : v * .896 - u * .444)
        let influence = 0
        if (pointer) {
          const dx = x - pointer.x, dy = y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (sunlight) {
            influence = Math.max(0, 1 - distance / 185) ** 2
          } else if (distance < 165) {
            // Bend the star inward along a spiral, preserving its original orbit.
            influence = (1 - distance / 165) ** 2
            const angle = influence * 2.6
            const scale = 1 - influence
            x = pointer.x + scale * (dx * Math.cos(angle) - dy * Math.sin(angle))
            y = pointer.y + scale * (dy * Math.cos(angle) + dx * Math.sin(angle))
            if (distance * scale < 12) continue
          }
        }
        const size = star.size + influence * 1.4
        ctx.globalAlpha = Math.min(1, .56 + .31 * Math.sin(time * 1.7 + star.phase) + influence)
        if (star.size > 2) glow(x, y, 9, '#b89affaa')
        ctx.fillStyle = sunlight && influence > .12 ? '#fff4c8' : star.color
        ctx.fillRect(x - size / 2, y - size / 2, size, size)
      }
      ctx.globalAlpha = 1
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      if (!visible) return
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = canvas.clientWidth * ratio
      canvas.height = canvas.clientHeight * ratio
      ctx.setTransform(canvas.width / 460, 0, 0, canvas.height / 360, canvas.width / 2, canvas.height / 2)
      draw(performance.now())
    }
    const resize = new ResizeObserver(refresh)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    resize.observe(canvas)
    observer.observe(canvas)
    reduced.addEventListener('change', refresh)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener('change', refresh)
    }
  }, [position])

  return <canvas ref={ref} aria-hidden="true" className="galaxy" />
}
