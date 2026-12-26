import { useState } from 'react'
import products from '../products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

export default function Products({ gender, setGender, search, wishlist, like, onSelect }) {
  const [type, setType] = useState('all')
  const [sort, setSort] = useState('featured')
  const [likedOnly, setLikedOnly] = useState(false)

  const shown = products
    .filter(
      (p) =>
        (gender === 'all' || p.gender === gender) &&
        (type === 'all' || p.type === type) &&
        (!likedOnly || wishlist.includes(p.id)) &&
        p.name.toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0))

  const chips = (options, active, choose) => (
    <div className="flex gap-2 flex-wrap">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => choose(o)}
          className={`capitalize text-sm rounded-full px-5 py-2 border border-white/20 ${active === o ? 'bg-white text-black' : ''}`}
        >
          {o}
        </button>
      ))}
    </div>
  )

  return (
    <section id="shop" className="scroll-mt-20 px-6 md:px-16 py-20 min-h-screen">
      <h2 className="text-3xl font-light mb-8">The Collection</h2>
      <div className="flex flex-wrap justify-between gap-4">
        {chips(['all', 'men', 'women'], gender, setGender)}
        {chips(['all', 'top', 'jacket', 'pants', 'shoes', 'ethnic'], type, setType)}
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-4 text-sm">
        <button
          onClick={() => setLikedOnly(!likedOnly)}
          className={`rounded-full px-5 py-2 border border-white/20 ${likedOnly ? 'bg-white text-black' : ''}`}
        >
          ♥ Wishlist ({wishlist.length})
        </button>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="bg-neutral-950 border border-white/20 rounded-full px-4 py-2">
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      {shown.length === 0 && <p className="mt-10 text-neutral-400">Nothing matches. Try another filter.</p>}

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.1}>
            <ProductCard product={p} liked={wishlist.includes(p.id)} like={like} onSelect={onSelect} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
