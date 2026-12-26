import { useState } from 'react'
import products, { rupees } from '../products'

export default function CartDrawer({ cart, change, coupon, setCoupon, onClose, onCheckout }) {
  const lines = cart
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }))
    .filter((i) => i.product)
  const [code, setCode] = useState('')
  const [wrong, setWrong] = useState(false)
  const subtotal = lines.reduce((sum, i) => sum + i.qty * i.product.price, 0)
  const discount = coupon ? Math.round(subtotal * 0.1) : 0
  const total = subtotal - discount

  const apply = (e) => {
    e.preventDefault()
    const ok = code.trim().toUpperCase() === 'SARTHIQ10'
    setCoupon(ok)
    setWrong(!ok)
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-[#000]/60">
      <aside onClick={(e) => e.stopPropagation()} className="slide-in absolute right-0 top-0 h-full w-full max-w-md bg-neutral-900 p-6 flex flex-col">
        <div className="flex justify-between">
          <h3 className="text-xl font-light">Your cart</h3>
          <button onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        <div className="flex-1 overflow-auto mt-6 space-y-4">
          {lines.length === 0 && <p className="text-neutral-400">Your cart is empty.</p>}
          {lines.map(({ id, size, qty, product }) => (
            <div key={id + size} className="flex gap-4">
              <img src={product.image} alt="" className="w-20 h-24 rounded-xl object-cover" />
              <div className="flex-1">
                <p>{product.name}</p>
                <p className="text-sm text-neutral-400">Size {size} · {rupees(product.price)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <button onClick={() => change(id, size, -1)} aria-label="Less" className="size-7 rounded-full border border-white/20">−</button>
                  <span>{qty}</span>
                  <button onClick={() => change(id, size, 1)} aria-label="More" className="size-7 rounded-full border border-white/20">+</button>
                  <button onClick={() => change(id, size, -qty)} className="ml-auto text-xs text-neutral-400 underline">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-4">
          <form onSubmit={apply} className="mb-4 flex gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Try SARTHIQ10" aria-label="Coupon code" className="flex-1 min-w-0 bg-transparent border border-white/20 rounded-full px-4 py-2 text-sm" />
            <button className="border border-white/20 rounded-full px-5 text-sm">Apply</button>
          </form>
          {wrong && <p className="mb-2 text-sm text-red-400">That code is not valid.</p>}
          {coupon && <div className="mb-2 flex justify-between text-sm text-green-500"><span>SARTHIQ10 (10% off)</span><span>−{rupees(discount)}</span></div>}
          <div className="flex justify-between"><span>Total</span><span>{rupees(total)}</span></div>
          <button disabled={!lines.length} onClick={() => onCheckout(total)} className="mt-4 w-full bg-white text-black rounded-full py-3 text-sm disabled:opacity-40">
            Checkout
          </button>
        </div>
      </aside>
    </div>
  )
}
