import { useState } from 'react'
import { rupees } from '../products'

export default function QuickView({ product, onClose, onAdd }) {
  const [size, setSize] = useState(null)

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 bg-black/70 grid place-items-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="grid md:grid-cols-2 w-full max-w-3xl max-h-[90vh] overflow-auto rounded-3xl bg-neutral-900">
        <img src={product.image} alt={product.name} className="w-full h-72 md:h-full object-cover" />
        <div className="p-8">
          <button onClick={onClose} className="float-right text-neutral-400 hover:text-white" aria-label="Close">✕</button>
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">{product.gender}</p>
          <h3 className="mt-2 text-2xl font-light">{product.name}</h3>
          <p className="mt-1">{rupees(product.price)}</p>
          <p className="mt-6 mb-2 text-sm text-neutral-400">Select size</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} className={`text-sm rounded-full px-4 py-2 border border-white/20 ${size === s ? 'bg-white text-black' : ''}`}>
                {s}
              </button>
            ))}
          </div>
          <button
            disabled={!size}
            onClick={() => onAdd(product.id, size)}
            className="mt-8 w-full bg-white text-black rounded-full py-3 text-sm disabled:opacity-40"
          >
            {size ? 'Add to cart' : 'Pick a size first'}
          </button>
        </div>
      </div>
    </div>
  )
}
