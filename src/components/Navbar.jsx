import { useState } from 'react'

// The small number on an icon. The key makes it bounce when the number changes.
const Badge = ({ n }) =>
  n > 0 && (
    <span key={n} className="bump absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-[#fff] text-[11px] font-semibold grid place-items-center">
      {n > 99 ? '99+' : n}
    </span>
  )

export default function Navbar({ count, likes, openWishlist, goHome, goShop, search, setSearch, openCart, light, toggleTheme }) {
  const [menu, setMenu] = useState(false)

  const searchBox = (className) => (
    <input
      value={search}
      onChange={(e) => {
        setSearch(e.target.value)
        goShop()
      }}
      placeholder="Search"
      aria-label="Search products"
      className={`text-sm bg-transparent border border-white/20 rounded-full px-4 py-2 ${className}`}
    />
  )

  const links = (
    <>
      {['men', 'women'].map((g) => (
        <button key={g} onClick={() => { setMenu(false); goShop(g) }} className="capitalize hover:text-white">
          {g}
        </button>
      ))}
      <a href="#/orders" onClick={() => setMenu(false)} className="hover:text-white">My Orders</a>
    </>
  )

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-3 md:px-16 py-4">
        <button onClick={() => setMenu(!menu)} aria-label="Menu" className="lg:hidden text-2xl">{menu ? '✕' : '☰'}</button>
        <a href="#" onClick={goHome} className="text-base md:text-xl tracking-[0.2em] md:tracking-[0.3em]">SARTHIQ</a>
        <nav className="hidden lg:flex gap-10 text-sm text-neutral-400">{links}</nav>
        <div className="flex items-center gap-2">
          {searchBox('hidden lg:block w-44')}
          <button onClick={toggleTheme} aria-label="Switch theme" className="size-9 rounded-full border border-white/20">
            {light ? '☾' : '☀'}
          </button>
          <button onClick={openWishlist} aria-label={`Wishlist, ${likes} items`} className="relative size-9 rounded-full border border-white/20 grid place-items-center">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M12 20s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 6.7a4.4 4.4 0 0 1 8 2.7C20 15.1 12 20 12 20Z" />
            </svg>
            <Badge n={likes} />
          </button>
          <button onClick={openCart} aria-label={`Cart, ${count} items`} className="relative size-9 rounded-full border border-white/20 grid place-items-center">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h3l2.5 12h11L21 7H6" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            <Badge n={count} />
          </button>
        </div>
      </div>
      {menu && (
        <div className="lg:hidden px-4 pb-5 flex flex-col items-start gap-4 text-neutral-400">
          {links}
          {searchBox('w-full')}
        </div>
      )}
    </header>
  )
}
