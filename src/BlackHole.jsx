import { Fragment, useEffect, useRef } from 'react'

export default function BlackHole({ position, view }) {
  const ref = useRef(null)
  useEffect(() => {
    const hole = ref.current
    const hero = document.getElementById('home')
    const letters = [...document.querySelectorAll('[data-gravity] .word span')].filter(letter => !letter.closest('.project, [hidden]'))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let target, frame, last
    let bounds = []

    function measure() {
      bounds = letters.map(letter => {
        letter.style.transform = ''
        return letter
      }).map(letter => {
        const box = letter.getBoundingClientRect()
        return [box.left + box.width / 2, box.top + box.height / 2, Math.min(.26, box.height / 200)]
      })
    }

    function follow(now) {
      const p = position.current
      const ease = 1 - Math.exp(-Math.min(now - last, 64) / 95)
      last = now
      p.x += (target.x - p.x) * ease
      p.y += (target.y - p.y) * ease
      const rect = hero.getBoundingClientRect()
      p.inHero = target.clientX >= rect.left && target.clientX < rect.right &&
        target.clientY >= rect.top && target.clientY < rect.bottom
      hole.style.transform = `translate3d(${p.x}px,${p.y}px,0)`
      hole.style.opacity = '1'
      bounds.forEach(([x, y, strength], i) => {
        const dx = p.x - x, dy = p.y - y
        const pull = strength * Math.max(0, 1 - Math.hypot(dx, dy) / 118) ** 2
        letters[i].style.transform = pull ? `translate(${dx * pull}px,${dy * pull}px)` : ''
      })
      frame = Math.hypot(target.x - p.x, target.y - p.y) > .1 ? requestAnimationFrame(follow) : null
    }

    function schedule() {
      if (!frame && position.current) {
        last = performance.now()
        frame = requestAnimationFrame(follow)
      }
    }
    function move(event) {
      if (reduced.matches) return
      const offset = event.pointerType === 'touch' ? 0 : 19
      target = { clientX: event.clientX, clientY: event.clientY, x: event.clientX + offset, y: event.clientY + offset }
      position.current ??= { ...target }
      schedule()
    }
    function reset() {
      cancelAnimationFrame(frame)
      frame = position.current = null
      hole.style.opacity = '0'
      letters.forEach(letter => letter.style.transform = '')
    }
    function layout() {
      measure()
      schedule()
    }
    const resize = new ResizeObserver(layout)
    resize.observe(document.body)
    measure()
    const events = new AbortController()
    const options = { signal: events.signal }
    window.addEventListener('pointermove', move, options)
    window.addEventListener('pointerdown', move, options)
    window.addEventListener('pointerup', e => { if (e.pointerType === 'touch') reset() }, options)
    window.addEventListener('pointercancel', reset, options)
    document.documentElement.addEventListener('pointerleave', reset, options)
    window.addEventListener('blur', reset, options)
    window.addEventListener('scroll', layout, options)
    reduced.addEventListener('change', reset, options)
    return () => { events.abort(); resize.disconnect(); reset() }
  }, [position, view])

  return <div ref={ref} className="black-hole" aria-hidden="true" />
}

export function GravityText({ children }) {
  return <span data-gravity="">{children.split(' ').map((word, i) =>
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="word">{[...word].map((letter, j) => <span key={j}>{letter}</span>)}</span>
    </Fragment>
  )}</span>
}
