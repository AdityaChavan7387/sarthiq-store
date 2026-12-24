import { useState } from 'react'

export default function Intro() {
  const [show, setShow] = useState(() => !sessionStorage.getItem('sarthiq-intro'))
  if (!show) return null

  const done = () => {
    sessionStorage.setItem('sarthiq-intro', '1')
    setShow(false)
  }

  return (
    <div onClick={done} onAnimationEnd={(e) => e.animationName === 'intro-out' && done()} className="intro fixed inset-0 z-[100] bg-neutral-950 grid place-items-center">
      <p className="text-4xl md:text-6xl font-light tracking-[0.35em]">
        {[...'SARTHIQ'].map((letter, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{letter}</span>
        ))}
      </p>
    </div>
  )
}
