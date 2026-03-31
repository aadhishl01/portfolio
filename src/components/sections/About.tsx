import { AnimatedSection } from '../ui/AnimatedSection'

export const About = () => {
  return (
    <section id="about" className="section-container flex-center">
      <AnimatedSection
        className="glass-panel"
        style={{ padding: '4rem', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
      >
        <h2 className="glow-text text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>About Me</h2>
        
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#e0e0e0', marginBottom: '1.5rem' }}>
          I am a passionate <span className="text-gradient-emerald" style={{ fontWeight: 'bold' }}>AI/ML Engineer</span> focused on solving real-world problems. 
          With a strong foundation in building intelligent systems, I specialize in <span style={{ color: 'var(--neon-cyan)' }}>Natural Language Processing</span>, <span style={{ color: 'var(--neon-purple)' }}>Computer Vision</span>, and <span style={{ color: 'var(--neon-indigo)' }}>Data Analysis</span>.
        </p>
        
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#e0e0e0' }}>
          Bridging the gap between pure research and scalable production systems is my core driver. 
          Whether it's deploying hybrid RAG models or leading innovative student initiatives, 
          I strive for excellence and transformative impact.
        </p>
      </AnimatedSection>
    </section>
  )
}
