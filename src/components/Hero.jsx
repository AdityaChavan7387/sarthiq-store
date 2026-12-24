import { useEffect, useRef } from 'react'
import products from '../products'

const ids = [
  'women-jacket-white', 'men-jacket-denim', 'women-ethnic-kurta', 'men-shoes-chukka',
  'women-jacket-red', 'men-jacket-bomber', 'women-top-knit', 'men-top-flannel',
]
const featured = ids.map((id) => products.find((p) => p.id === id))
const step = 360 / featured.length

export default function Hero({ onSelect }) {
  const ring = useRef(null)
  const spin = useRef({ angle: 0, down: false, x: 0, moved: 0, hover: false })

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    const loop = () => {
      const s = spin.current
      if (!still && !s.down && !s.hover) s.angle -= 0.15
      ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${s.angle}deg)`
      frame = requestAnimationFrame(loop)
    }
    loop()
    const release = () => (spin.current.down = false)
    window.addEventListener('pointerup', release)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointerup', release)
    }
  }, [])

  const drag = (e) => {
    const s = spin.current
    if (!s.down) return
    s.angle += (e.clientX - s.x) * 0.3
    s.moved += Math.abs(e.clientX - s.x)
    s.x = e.clientX
  }

  return (
    <section className="grid lg:grid-cols-2 items-center gap-8 px-6 md:px-16 py-12">
      <div className="relative z-10">
        <p className="text-sm tracking-[0.3em] text-neutral-500">WINTER 2026</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-light leading-tight">
          Wear the <br /> new shape.
        </h1>
        <p className="mt-6 max-w-md text-neutral-400">Everyday essentials, cut clean and made to last.</p>
        <a href="#shop" className="inline-block mt-8 bg-white text-black rounded-full px-8 py-3 text-sm hover:bg-neutral-300">
          Shop Collection
        </a>
        <p className="mt-8 text-xs text-neutral-500">Drag to spin. Click a piece to view it.</p>
      </div>

      <div
        className="scene h-[440px] cursor-grab select-none [--w:150px] [--r:220px] md:[--w:200px] md:[--r:290px]"
        onPointerDown={(e) => Object.assign(spin.current, { down: true, x: e.clientX, moved: 0 })}
        onPointerMove={drag}
        onMouseEnter={() => (spin.current.hover = true)}
        onMouseLeave={() => (spin.current.hover = false)}
      >
        <div ref={ring} className="carousel">
          {featured.map((p, i) => (
            <button
              key={p.id}
              onClick={() => spin.current.moved < 6 && onSelect(p)}
              className="panel rounded-2xl overflow-hidden border border-white/20"
              style={{ transform: `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(var(--r))` }}
            >
              <img src={p.image} alt={p.name} draggable="false" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
