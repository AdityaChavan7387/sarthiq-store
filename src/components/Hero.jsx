import { useEffect, useRef, useState } from 'react'
import products, { rupees } from '../products'
import { descriptions } from '../details'

const ids = [
  'women-jacket-white', 'men-jacket-denim', 'women-ethnic-kurta', 'men-shoes-chukka',
  'women-jacket-red', 'men-jacket-bomber', 'women-top-knit', 'men-top-flannel',
]
const featured = ids.map((id) => products.find((p) => p.id === id))
const step = 360 / featured.length
const NEAR = 50 // how close (in pixels) the mouse must be to a photo

export default function Hero({ onSelect, onAdd }) {
  const ring = useRef(null)
  const spin = useRef({ angle: 0, down: false, x: 0, moved: 0, hover: false })
  const [active, setActive] = useState(null)
  // wait for the intro to finish on the first visit
  const [wait, setWait] = useState(() => (sessionStorage.getItem('sarthiq-intro') ? 0.1 : 2))

  // once the text has appeared, do not hide it again when you come back to this page
  useEffect(() => {
    const timer = setTimeout(() => setWait(-5), 4000)
    return () => clearTimeout(timer)
  }, [])
  const product = active === null ? null : featured[active]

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

  // Finds the front-facing photo closest to the pointer
  const nearest = (x, y) => {
    let found = null
    let best = NEAR
    ;[...ring.current.children].forEach((panel, i) => {
      if (Math.cos(((spin.current.angle + i * step) * Math.PI) / 180) < 0.3) return
      const box = panel.getBoundingClientRect()
      const gap = Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom))
      if (gap < best) {
        best = gap
        found = i
      }
    })
    return found
  }

  const move = (e) => {
    const s = spin.current
    if (s.down) {
      s.angle += (e.clientX - s.x) * 0.3
      s.moved += Math.abs(e.clientX - s.x)
      s.x = e.clientX
      if (s.moved > 6) setActive(null)
      return
    }
    const i = nearest(e.clientX, e.clientY)
    if (i !== null) {
      s.hover = true
      setActive(i)
    }
  }

  const leave = (e) => {
    if (e.pointerType === 'touch') return
    spin.current.hover = false
    setActive(null)
  }

  // Lights up the area under the mouse
  const spotlight = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }

  const rise = (order) => ({ animationDelay: `${wait + order * 0.12}s` })

  return (
    <section onPointerMove={spotlight} className="spotlight relative isolate grid lg:grid-cols-2 items-center gap-8 px-6 md:px-16 py-12">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>

      <div className="relative z-10">
        <p className="rise text-sm tracking-[0.3em] text-neutral-500" style={rise(0)}>WINTER 2026</p>
        <h1 className="headline mt-4 text-6xl sm:text-7xl xl:text-8xl leading-[1.05]">
          {['Wear the', 'new shape.'].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-3">
              <span className={`rise block pr-3 ${i ? 'accent' : ''}`} style={rise(i + 1)}>{line}</span>
            </span>
          ))}
        </h1>
        <p className="rise mt-6 max-w-md text-neutral-400" style={rise(3)}>Everyday essentials, cut clean and made to last.</p>
        <div className="rise" style={rise(4)}>
          <a href="#shop" className="shine inline-block mt-8 bg-white text-black rounded-full px-8 py-3 text-sm">
            Shop Collection
          </a>
          <p className="mt-8 text-xs text-neutral-500">Point at a piece to see details. Drag to spin.</p>
        </div>
      </div>

      <div className="rise" style={rise(2)} onPointerLeave={leave}>
        <div
          className="scene h-[270px] md:h-[440px] cursor-grab select-none [--w:150px] [--r:220px] md:[--w:200px] md:[--r:290px]"
          onPointerDown={(e) => Object.assign(spin.current, { down: true, x: e.clientX, moved: 0, was: active })}
          onPointerMove={move}
          onClick={(e) => {
            if (spin.current.moved > 6) return
            const i = nearest(e.clientX, e.clientY)
            if (i === null) return
            // on a phone the first tap shows details, the second opens the product
            if (e.nativeEvent.pointerType === 'touch' && i !== spin.current.was) {
              spin.current.hover = true
              setActive(i)
            } else onSelect(featured[i])
          }}
        >
          <div ref={ring} className="carousel">
            {featured.map((p, i) => (
              <button
                key={p.id}
                onFocus={() => setActive(i)}
                onKeyDown={(e) => e.key === 'Enter' && onSelect(p)}
                aria-label={p.name}
                className="panel transition-transform duration-300"
                style={{ transform: `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(calc(var(--r) + ${active === i ? 45 : 0}px))` }}
              >
                <img
                  src={p.image}
                  alt=""
                  draggable="false"
                  className={`w-full h-full object-cover rounded-2xl border border-white/20 transition duration-300 ${
                    active === i ? 'shadow-2xl shadow-white/20' : active === null ? '' : 'brightness-40'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 min-h-[200px]" aria-live="polite">
          {product && (
            <div
              key={product.id}
              ref={(card) => window.matchMedia('(pointer: coarse)').matches && card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })}
              className="scroll-mb-4 pop mx-auto max-w-md rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl p-5">
              <div className="flex justify-between gap-4">
                <h3 className="text-lg">{product.name}</h3>
                <p>{rupees(product.price)}</p>
              </div>
              <p className="mt-1 text-sm text-neutral-400">{descriptions[product.id]}</p>
              <p className="mt-3 text-xs text-neutral-500">Tap a size to add it to your cart</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {product.sizes.map((size) => (
                  <button key={size} onClick={() => onAdd(product.id, size)} className="text-xs rounded-full px-3 py-1.5 border border-white/20 hover:bg-white hover:text-black transition">
                    {size}
                  </button>
                ))}
                <button onClick={() => onSelect(product)} className="ml-auto text-sm underline">View →</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
