import { useState } from 'react'
import { rupees } from '../products'

// DEMO ONLY: nothing is sent or saved, and no money moves
const methods = {
  upi: { label: 'UPI', sample: 'demo@upi' },
  card: { label: 'Card', sample: 'DEMO CARD •••• 0000' },
  cod: { label: 'Cash on delivery', sample: 'Pay when it arrives' },
}

const fields = [
  { name: 'name', label: 'Full name' },
  { name: 'address', label: 'Address' },
  { name: 'city', label: 'City' },
  { name: 'pin', label: 'PIN code', pattern: '[0-9]{6}', title: '6 digits', inputMode: 'numeric' },
]

export default function Checkout({ total, onClose, onPaid }) {
  const [method, setMethod] = useState('upi')
  const [stage, setStage] = useState('form')
  const [order, setOrder] = useState(null)

  const pay = (e) => {
    e.preventDefault()
    setStage('processing')
    setTimeout(() => {
      const placed = { id: `SQ-${Date.now().toString().slice(-6)}`, total }
      setOrder(placed)
      setStage('done')
      onPaid(placed)
    }, 1800)
  }

  return (
    <div className="fixed inset-0 z-[60] bg-[#000]/80 grid place-items-center p-4">
      <div className="w-full max-w-md max-h-[92vh] overflow-auto rounded-3xl bg-neutral-900 p-8">
        <p className="rounded-xl bg-amber-400/10 text-amber-300 text-xs px-4 py-3">
          Demo checkout. No money is taken. Please use made-up details.
        </p>

        {stage === 'form' && (
          <form onSubmit={pay} autoComplete="off" className="mt-6 space-y-3">
            <h3 className="text-xl font-light">Delivery details</h3>
            {fields.map(({ label, ...field }) => (
              <input key={field.name} {...field} required placeholder={label} aria-label={label} className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-sm" />
            ))}
            <h3 className="pt-3 text-xl font-light">Payment</h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(methods).map(([key, m]) => (
                <button type="button" key={key} onClick={() => setMethod(key)} className={`text-sm rounded-full px-4 py-2 border border-white/20 ${method === key ? 'bg-white text-black' : ''}`}>
                  {m.label}
                </button>
              ))}
            </div>
            <p className="rounded-xl border border-dashed border-white/20 px-4 py-3 text-sm text-neutral-400">{methods[method].sample}</p>
            <button className="w-full bg-white text-black rounded-full py-3 text-sm">
              {method === 'cod' ? 'Place order' : 'Pay'} {rupees(total)}
            </button>
            <button type="button" onClick={onClose} className="w-full text-sm text-neutral-400 underline">Back to shop</button>
          </form>
        )}

        {stage === 'processing' && (
          <div className="py-16 text-center">
            <div className="mx-auto size-12 rounded-full border-4 border-white/20 border-t-white animate-spin" />
            <p className="mt-6 text-neutral-400">Processing…</p>
          </div>
        )}

        {stage === 'done' && (
          <div className="py-10 text-center">
            <p className="text-5xl text-green-400">✓</p>
            <h3 className="mt-4 text-2xl font-light">Order placed</h3>
            <p className="mt-2 text-neutral-400">Demo order {order.id} · {rupees(order.total)}</p>
            <div className="mt-8 flex justify-center gap-3">
              <a href="#/orders" onClick={onClose} className="border border-white/20 rounded-full px-6 py-3 text-sm">Track order</a>
              <button onClick={onClose} className="bg-white text-black rounded-full px-6 py-3 text-sm">Continue shopping</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
