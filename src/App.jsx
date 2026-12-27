import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import products from './products'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import ProductPage from './components/ProductPage'
import Orders from './components/Orders'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import Reveal from './components/Reveal'
import Footer from './components/Footer'
import Marquee from './components/Marquee'

// Remembers a value in the browser, so a refresh does not lose it
function useSaved(key, start = []) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? start
    } catch {
      return start
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [gender, setGender] = useState('all')
  const [search, setSearch] = useState('')
  const [likedOnly, setLikedOnly] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [paying, setPaying] = useState(null)
  const [coupon, setCoupon] = useState(false)
  const [cart, setCart] = useSaved('sarthiq-cart')
  const [wishlist, setWishlist] = useSaved('sarthiq-wishlist')
  const [orders, setOrders] = useSaved('sarthiq-orders')
  const [light, setLight] = useSaved('sarthiq-light', false)
  const homeY = useRef(null)
  const wasPage = useRef(false)

  const product = products.find((p) => hash === `#/product/${p.id}`)
  const isOrders = hash === '#/orders'
  const isPage = Boolean(product) || isOrders

  useEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
  }, [light])

  // New pages start at the top. Going back returns you to where you were.
  useLayoutEffect(() => {
    if (isPage) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (wasPage.current) {
      if (homeY.current !== null) window.scrollTo({ top: homeY.current, behavior: 'instant' })
      else if (hash === '#shop') document.getElementById('shop').scrollIntoView()
    }
    wasPage.current = isPage
  }, [hash, isPage])

  const open = (p) => {
    if (!isPage) homeY.current = window.scrollY
    location.hash = `/product/${p.id}`
  }

  const openWishlist = () => {
    setLikedOnly(true)
    setSearch('')
    goShop('all')
  }

  const goShop = (g) => {
    if (g) setGender(g)
    homeY.current = null
    if (isPage) location.hash = 'shop'
    else document.getElementById('shop').scrollIntoView()
  }

  const add = (id, size) => {
    setCart((items) =>
      items.some((i) => i.id === id && i.size === size)
        ? items.map((i) => (i.id === id && i.size === size ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { id, size, qty: 1 }]
    )
    setCartOpen(true)
  }

  const change = (id, size, step) =>
    setCart((items) =>
      items
        .map((i) => (i.id === id && i.size === size ? { ...i, qty: i.qty + step } : i))
        .filter((i) => i.qty > 0)
    )

  const like = (id) =>
    setWishlist((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const placed = (order) => {
    setOrders((list) => [{ ...order, date: Date.now(), items: cart }, ...list])
    setCart([])
    setCoupon(false)
  }

  const count = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <main className="min-h-screen bg-neutral-950 text-white overflow-x-clip">
      <Intro />
      <div className="progress" aria-hidden="true" />
      <Navbar count={count} likes={wishlist.length} openWishlist={openWishlist} goHome={() => { homeY.current = null; window.scrollTo(0, 0) }} goShop={goShop} search={search} setSearch={setSearch} openCart={() => setCartOpen(true)} light={light} toggleTheme={() => setLight(!light)} />

      <div hidden={isPage}>
        <Hero onSelect={open} onAdd={add} />
        <Marquee />
        <Reveal>
          <section className="keep-dark relative mx-6 md:mx-16 h-[420px] rounded-3xl overflow-hidden">
            <img src="/products/hero-banner.jpg" alt="Models in a clothing studio" className="parallax w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000]/80 to-transparent flex flex-col justify-center px-8 md:px-14">
              <p className="text-sm tracking-[0.3em] text-neutral-300">THE LOOKBOOK</p>
              <h2 className="mt-3 text-4xl md:text-5xl font-light">Made to be mixed.</h2>
            </div>
          </section>
        </Reveal>
        <Products likedOnly={likedOnly} setLikedOnly={setLikedOnly} gender={gender} setGender={setGender} search={search} wishlist={wishlist} like={like} onSelect={open} />
      </div>

      {product && <ProductPage key={product.id} product={product} wishlist={wishlist} like={like} onAdd={add} onSelect={open} />}
      {isOrders && <Orders orders={orders} />}
      <Footer goShop={goShop} />

      {cartOpen && (
        <CartDrawer cart={cart} change={change} coupon={coupon} setCoupon={setCoupon} onClose={() => setCartOpen(false)} onCheckout={(total) => { setCartOpen(false); setPaying(total) }} />
      )}
      {paying && <Checkout total={paying} onClose={() => setPaying(null)} onPaid={placed} />}
    </main>
  )
}
