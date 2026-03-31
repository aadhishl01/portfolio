import { motion } from 'framer-motion'

export const BackgroundGlow = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', overflow: 'hidden', background: 'linear-gradient(135deg, #0f172a 0%, #020617 100%)' }}>
      
      {/* Deep indigo soft glow blob */}
      <motion.div
        animate={{
          x: ['-5%', '5%', '-5%'],
          y: ['-5%', '5%', '-5%'],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity }}
        style={{
          position: 'absolute',
          top: '-10%', left: '-10%',
          width: '60vw', height: '60vh',
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.15) 0%, transparent 60%)',
          filter: 'blur(120px)'
        }}
      />
      
      {/* Cyan soft glow blob */}
      <motion.div
        animate={{
          x: ['5%', '-5%', '5%'],
          y: ['5%', '-5%', '5%'],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '-10%', right: '-10%',
          width: '70vw', height: '70vh',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 60%)',
          filter: 'blur(140px)'
        }}
      />
    </div>
  )
}
