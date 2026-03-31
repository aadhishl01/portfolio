import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const Counter = ({ from, to, label, color }: any) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [count, setCount] = useState(from)

  useEffect(() => {
    if (inView) {
      let current = from
      const step = Math.ceil((to - from) / 30)
      const timer = setInterval(() => {
        current += step
        if (current >= to) {
          setCount(to)
          clearInterval(timer)
        } else {
          setCount(current)
        }
      }, 50)
      return () => clearInterval(timer)
    }
  }, [inView, from, to])

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <motion.div
        style={{ fontSize: '4rem', fontWeight: 'bold', color, textShadow: `0 0 15px ${color}88`, willChange: 'transform, filter, opacity' }}
        initial={{ opacity: 0, scale: 0.8, filter: 'blur(var(--blur-intense))' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {count}+
      </motion.div>
      <div style={{ color: '#aaa', fontSize: '1.2rem', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
        {label}
      </div>
    </div>
  )
}

export const Stats = () => {
  return (
    <section className="section-container flex-center" style={{ minHeight: '50vh', background: 'rgba(0,0,0,0.3)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', maxWidth: '1000px', flexWrap: 'wrap', gap: '4rem' }}>
        <Counter from={0} to={5} label="Projects" color="var(--neon-cyan)" />
        <Counter from={0} to={2} label="Internships" color="var(--neon-purple)" />
        <Counter from={0} to={15} label="Technologies" color="var(--neon-emerald)" />
        <Counter from={0} to={3} label="Achievements" color="var(--neon-indigo)" />
      </div>
    </section>
  )
}
