import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const roles = ["AI/ML Engineer", "Researcher", "Data Scientist"]

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [roles.length])

  return (
    <section className="section-container flex-center">
      <motion.div
        className="glass-panel"
        style={{ padding: '3rem', maxWidth: '600px', textAlign: 'center', willChange: 'transform, filter, opacity' }}
        initial={{ opacity: 0, y: 80, filter: 'blur(var(--blur-intense))', scale: 0.95 }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.h1
          className="glow-text text-gradient"
          style={{ fontSize: '3rem', marginBottom: '1rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Aadhish L
        </motion.h1>

        <motion.h2
          key={roleIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          style={{ color: 'var(--neon-cyan)', fontSize: '1.5rem', marginBottom: '1.5rem' }}
        >
          {roles[roleIndex]}
        </motion.h2>

        <p style={{ color: '#aaa', fontSize: '1.1rem', marginBottom: '2rem' }}>
          St. Joseph's College of Engineering, Chennai
        </p>

        <motion.div
          className="interactive"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a
            href="#about"
            className="neon-button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              borderRadius: '30px',
              background: 'rgba(79, 70, 229, 0.2)',
              border: '1px solid var(--neon-indigo)',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 500
            }}
          >
            Explore <ChevronDown size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
