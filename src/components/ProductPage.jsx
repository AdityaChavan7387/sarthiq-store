import { useState } from 'react'
import products, { rupees } from '../products'
import { descriptions, sizeGuide } from '../details'

export default function ProductPage({ product, wishlist, like, onAdd, onSelect }) {
  const [size, setSize] = useState(null)
  const [guide, setGuide] = useState(false)
  const [zoom, setZoom] = useState(null)

  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    setZoom(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`)
  }

  const liked = wishlist.includes(product.id)
  const similar = products.filter((p) => p.gender === product.gender && p.id !== product.id)
  similar.sort((a, b) => (b.type === product.type) - (a.type === product.type))
  const table = sizeGuide[product.type] ?? sizeGuide.clothes

  return (
    <section className="page-in px-6 md:px-16 py-8 min-h-screen">
      <button onClick={() => history.back()} className="text-sm text-neutral-400 hover:text-white">← Back</button>

      <div className="mt-6 grid md:grid-cols-2 gap-10">
        <div onPointerMove={move} onPointerLeave={() => setZoom(null)} className="overflow-hidden rounded-3xl aspect-[3/4] max-h-[80vh] w-full max-w-xl cursor-zoom-in">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-200"
            style={zoom ? { transform: 'scale(2.2)', transformOrigin: zoom } : undefined}
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">{product.gender} · {product.type}</p>
          <h1 className="mt-3 text-4xl font-light">{product.name}</h1>
          <p className="mt-2 text-xl">{rupees(product.price)}</p>
          <p className="mt-5 max-w-md text-neutral-400">{descriptions[product.id]}</p>

          <div className="mt-8 mb-3 flex justify-between max-w-md text-sm">
            <span>Select size</span>
            <button onClick={() => setGuide(!guide)} className="underline text-neutral-400">Size guide</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} className={`text-sm rounded-full px-5 py-2 border border-white/20 ${size === s ? 'bg-white text-black' : ''}`}>
                {s}
              </button>
            ))}
          </div>

          {guide && (
            <div className="mt-4 max-w-md rounded-2xl border border-white/10 p-4 text-sm">
              <table className="w-full text-left">
                <tbody>
                  {table.map((row, i) => (
                    <tr key={row[0]} className={i ? 'border-t border-white/10' : 'text-neutral-400'}>
                      {row.map((cell, j) => <td key={j} className="py-1">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-neutral-500">Sample measurements for this demo.</p>
            </div>
          )}

          <div className="mt-8 flex gap-3 max-w-md">
            <button disabled={!size} onClick={() => onAdd(product.id, size)} className="flex-1 bg-white text-black rounded-full py-3 text-sm disabled:opacity-40">
              {size ? 'Add to cart' : 'Pick a size first'}
            </button>
            <button onClick={() => like(product.id)} aria-label="Wishlist" className={`size-12 rounded-full border border-white/20 text-xl ${liked ? 'text-red-500' : ''}`}>
              {liked ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </div>

      <h2 className="mt-20 mb-6 text-2xl font-light">You may also like</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {similar.slice(0, 4).map((p) => (
          <button key={p.id} onClick={() => onSelect(p)} className="text-left rounded-2xl overflow-hidden bg-white/5 border border-white/10 transition-transform hover:-translate-y-2">
            <img src={p.image} alt={p.name} className="w-full aspect-[3/4] object-cover" />
            <p className="px-4 pt-3">{p.name}</p>
            <p className="px-4 pb-4 text-sm text-neutral-400">{rupees(p.price)}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
