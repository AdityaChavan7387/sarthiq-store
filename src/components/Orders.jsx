import { useEffect, useState } from 'react'
import products, { rupees } from '../products'

const steps = ['Placed', 'Packed', 'Shipped', 'Delivered']

export default function Orders({ orders }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="page-in px-6 md:px-16 py-10 min-h-screen">
      <h1 className="text-3xl font-light">My Orders</h1>
      <p className="mt-2 text-sm text-neutral-500">Demo tracking: each order moves one step every 30 seconds.</p>
      {orders.length === 0 && <p className="mt-8 text-neutral-400">No orders yet. <a href="#" className="underline">Start shopping</a></p>}

      {orders.map((order) => {
        const at = Math.min(3, Math.floor((now - order.date) / 30000))
        return (
          <article key={order.id} className="mt-8 max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex justify-between flex-wrap gap-2">
              <p>Order {order.id}</p>
              <p>{rupees(order.total)}</p>
            </div>
            <div className="mt-4 flex gap-3 overflow-auto">
              {order.items.map((item) => {
                const p = products.find((x) => x.id === item.id)
                return p && (
                  <figure key={item.id + item.size} className="w-20 shrink-0 text-xs text-neutral-400">
                    <img src={p.image} alt={p.name} className="h-24 w-20 rounded-xl object-cover" />
                    <figcaption className="mt-1">{item.size} × {item.qty}</figcaption>
                  </figure>
                )
              })}
            </div>
            <ol className="mt-6 grid grid-cols-4 text-xs">
              {steps.map((step, i) => (
                <li key={step} className={i <= at ? '' : 'text-neutral-500'}>
                  <div className={`h-1 mb-2 ${i <= at ? 'bg-green-500' : 'bg-white/10'}`} />
                  {step}
                </li>
              ))}
            </ol>
          </article>
        )
      })}
    </section>
  )
}
