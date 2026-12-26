import { useState } from 'react'

export default function Navbar({ count, goHome, goShop, search, setSearch, openCart, light, toggleTheme }) {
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
      <div className="flex items-center justify-between gap-3 px-4 md:px-16 py-4">
        <button onClick={() => setMenu(!menu)} aria-label="Menu" className="lg:hidden text-2xl">{menu ? '✕' : '☰'}</button>
        <a href="#" onClick={goHome} className="text-lg md:text-xl tracking-[0.3em]">SARTHIQ</a>
        <nav className="hidden lg:flex gap-10 text-sm text-neutral-400">{links}</nav>
        <div className="flex items-center gap-2">
          {searchBox('hidden lg:block w-44')}
          <button onClick={toggleTheme} aria-label="Switch theme" className="size-9 rounded-full border border-white/20">
            {light ? '☾' : '☀'}
          </button>
          <button key={count} onClick={openCart} className="bump text-sm border border-white/20 rounded-full px-4 py-2 whitespace-nowrap">
            Cart ({count})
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
