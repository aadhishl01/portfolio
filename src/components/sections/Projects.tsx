import { motion } from 'framer-motion'
import { ExternalLink, Code } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'

const ProjectCard = ({ title, tech, description, delay, link, github }: any) => {
  return (
    <AnimatedSection
      className="glass-panel interactive"
      style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%', cursor: 'pointer', background: 'var(--bg-overlay)' }}
      delay={delay}
      whileHover={{ y: -15, scale: 1.02, boxShadow: 'var(--neon-box-cyan)', borderColor: 'var(--neon-cyan)', filter: 'brightness(1.2)' }}
    >
      <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {tech.map((t: string, i: number) => (
          <span key={i} style={{ padding: '0.25rem 0.75rem', borderRadius: '12px', background: 'rgba(79, 70, 229, 0.2)', color: 'var(--neon-cyan)', fontSize: '0.8rem', border: '1px solid rgba(79, 70, 229, 0.5)' }}>
            {t}
          </span>
        ))}
      </div>
      <p style={{ marginTop: '1rem', color: '#ccc', lineHeight: '1.6', flex: 1 }}>{description}</p>
      
      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
        {github && (
          <a href={github} target="_blank" rel="noreferrer" style={{ color: '#fff' }}>
            <motion.div whileHover={{ scale: 1.2, color: 'var(--neon-indigo)' }}><Code size={20} /></motion.div>
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noreferrer" style={{ color: '#fff' }}>
            <motion.div whileHover={{ scale: 1.2, color: 'var(--neon-cyan)' }}><ExternalLink size={20} /></motion.div>
          </a>
        )}
      </div>
    </AnimatedSection>
  )
}

export const Projects = () => {
  return (
    <section className="section-container" style={{ padding: '6rem 10%', background: 'linear-gradient(to bottom, transparent, rgba(79, 70, 229, 0.05), transparent)' }}>
      <h2 className="glow-text text-gradient" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem' }}>
        Key Projects
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <ProjectCard
          title="Hybrid RAG Model"
          tech={['Python', 'Ollama', 'NLP', 'Computer Vision']}
          description="AI system to intelligently interpret handwritten medical prescriptions using a hybrid Retrieval-Augmented Generation approach."
          delay={0.1}
          github="https://github.com/aadhishl01"
        />
        <ProjectCard
          title="Speech-based Emotion Detection"
          tech={['Python', 'Machine Learning', 'Signal Processing']}
          description="Predicts emotional states utilizing advanced speech signal processing to categorize affect and mental state variations."
          delay={0.3}
        />
      </div>
    </section>
  )
}
