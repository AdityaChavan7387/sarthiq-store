import { useEffect, useRef, useState } from 'react'

// Tilts its content into view when you scroll to it
export default function Reveal({ children, delay = 0 }) {
  const box = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true)
        watcher.disconnect()
      }
    })
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <div ref={box} className={`reveal ${show ? 'show' : ''}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  )
}
