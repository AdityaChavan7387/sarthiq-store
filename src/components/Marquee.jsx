const words = ['SARTHIQ', 'NEW SEASON', 'MEN', 'WOMEN', 'WINTER 2026']

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 py-5 mb-16" aria-hidden="true">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {words.map((word) => (
              <span key={word} className="outline-text px-6 text-5xl md:text-7xl whitespace-nowrap">{word} ✦</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
