import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'

export const Skills = () => {
  return (
    <section className="section-container flex-center" style={{ minHeight: '120vh', position: 'relative' }}>
      <AnimatedSection
        style={{ position: 'absolute', top: '20%' }}
      >
        <h2 className="glow-text text-gradient" style={{ fontSize: '3rem', textAlign: 'center' }}>
          Core Competencies
        </h2>
        <p style={{ textAlign: 'center', color: '#888', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto' }}>
          My technical stack revolves around artificial intelligence, machine learning, and full-stack development. Scroll to interact with the 3D visualization.
        </p>
      </AnimatedSection>
      
      {/* Invisible spacer div to allow scrolling past the 3D SkillOrbit */}
      <div style={{ height: '50vh' }}></div>
      
      <div style={{ position: 'absolute', bottom: '10%', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', maxWidth: '800px' }}>
        {['Java', 'Python', 'SQL', 'JavaScript', 'HTML', 'CSS', 'React', 'Machine Learning', 'NLP', 'Data Analysis', 'NumPy', 'Pandas', 'Scikit-learn', 'Git', 'GitHub'].map((skill, i) => (
          <motion.span
            key={i}
            className="interactive glass-panel"
            whileHover={{ scale: 1.15, backgroundColor: 'rgba(6, 182, 212, 0.2)', color: '#fff', boxShadow: 'var(--neon-box-cyan)' }}
            style={{ padding: '0.5rem 1rem', borderRadius: '20px', color: '#bbb', fontSize: '0.9rem', cursor: 'none' }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </section>
  )
}
