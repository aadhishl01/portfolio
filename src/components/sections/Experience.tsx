import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'

const TimelineItem = ({ company, role, date, items, isLast }: any) => {
  return (
    <AnimatedSection
      style={{ display: 'flex', gap: '2rem', marginBottom: isLast ? '0' : '3rem', position: 'relative' }}
    >
      {/* Timeline Line & Node */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.div 
          style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--neon-emerald)', boxShadow: '0 0 15px var(--neon-emerald)', zIndex: 2 }}
          whileHover={{ scale: 1.5 }}
        />
        {!isLast && (
          <div style={{ width: '2px', height: '100%', background: 'linear-gradient(to bottom, var(--neon-emerald), var(--neon-cyan))', marginTop: '10px' }} />
        )}
      </div>

      <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
        <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{company}</h3>
        <h4 style={{ color: 'var(--neon-cyan)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{role}</h4>
        <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{date}</p>
        
        <ul style={{ listStyleType: 'none', color: '#ccc', lineHeight: '1.6' }}>
          {items.map((item: string, i: number) => (
            <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <span style={{ color: 'var(--neon-emerald)', marginTop: '4px' }}>▹</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  )
}

export const Experience = () => {
  return (
    <section className="section-container" style={{ padding: '6rem 15%' }}>
      <h2 className="glow-text text-gradient" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem' }}>
        Professional Journey
      </h2>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <TimelineItem
          company="Lionxd Technologies Pvt Ltd, Chennai"
          role="AI/ML Intern"
          date="June 2025"
          items={[
            "Developed ML models based on real-world datasets.",
            "Performed in-depth preprocessing, feature engineering, and evaluation strategies.",
            "Built end-to-end Machine Learning workflows integrating analytics and intelligent predictions."
          ]}
        />
        <TimelineItem
          company="LearnFlu"
          role="AI/ML Intern"
          date="January – February 2025"
          items={[
            "Built and fine-tuned supervised learning models.",
            "Applied robust data preprocessing and evaluation techniques.",
            "Strengthened practical ML skills and foundational intelligence system architecture."
          ]}
          isLast
        />
      </div>
    </section>
  )
}
