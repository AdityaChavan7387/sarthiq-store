import { rupees } from '../products'

export default function ProductCard({ product, liked, like, onSelect }) {
  const tilt = (e) => {
    const card = e.currentTarget
    const box = card.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    card.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`
  }

  return (
    <article
      onMouseMove={tilt}
      onMouseLeave={(e) => (e.currentTarget.style.transform = '')}
      className="relative h-full rounded-3xl overflow-hidden bg-white/5 border border-white/10 transition-transform duration-150 hover:shadow-2xl hover:shadow-white/10"
    >
      <button onClick={() => onSelect(product)} className="block w-full cursor-pointer">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full aspect-[3/4] object-cover" />
      </button>
      <button
        onClick={() => like(product.id)}
        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        className={`keep-dark absolute top-3 right-3 size-9 rounded-full bg-black/60 text-lg ${liked ? 'text-red-500' : 'text-white'}`}
      >
        {liked ? '♥' : '♡'}
      </button>
      <div className="p-4">
        <h3>{product.name}</h3>
        <p className="text-sm text-neutral-400">{rupees(product.price)}</p>
        <button onClick={() => onSelect(product)} className="mt-4 w-full text-sm bg-white text-black rounded-full py-2 hover:bg-neutral-300">
          View product
        </button>
      </div>
    </article>
  )
}
