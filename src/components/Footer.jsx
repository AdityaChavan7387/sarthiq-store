export default function Footer({ goShop }) {
  return (
    <footer className="border-t border-white/10 px-6 md:px-16 py-12 text-sm text-neutral-500">
      <div className="flex flex-wrap justify-between gap-8">
        <div>
          <p className="text-white tracking-[0.4em]">SARTHIQ</p>
          <p className="mt-3">Everyday essentials, cut clean.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          {['men', 'women', 'all'].map((g) => (
            <button key={g} onClick={() => goShop(g)} className="capitalize hover:text-white">
              Shop {g}
            </button>
          ))}
          <a href="#/orders" className="hover:text-white">My Orders</a>
        </div>
      </div>
      <p className="mt-10">© 2026 SARTHIQ</p>
    </footer>
  )
}
