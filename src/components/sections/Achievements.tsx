
import { Trophy, Award, Medal } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'

const Badge = ({ title, icon, color, delay }: any) => {
  return (
    <AnimatedSection
      className="glass-panel interactive"
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '2rem', gap: '1rem', width: '250px', textAlign: 'center', background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,0,0,0.5))`,
        borderTop: `2px solid ${color}`
      }}
      delay={delay}
      whileHover={{ y: -10, boxShadow: `0 10px 30px ${color}88`, filter: 'brightness(1.2)' }}
    >
      <div style={{ color }}>{icon}</div>
      <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>{title}</h3>
    </AnimatedSection>
  )
}

export const Achievements = () => {
  return (
    <section className="section-container flex-center" style={{ flexDirection: 'column', padding: '6rem 0' }}>
      <h2 className="glow-text text-gradient" style={{ fontSize: '3rem', marginBottom: '4rem' }}>
        Achievements
      </h2>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Badge
          title="Winner at Chennai Institute of Technology (CIT)"
          icon={<Trophy size={48} />}
          color="var(--neon-emerald)"
          delay={0.1}
        />
        <Badge
          title="Achiever at INFYRA 2025 Tech Fest"
          icon={<Award size={48} />}
          color="var(--neon-purple)"
          delay={0.3}
        />
        <Badge
          title="Participation in Multiple AI Competitions"
          icon={<Medal size={48} />}
          color="var(--neon-cyan)"
          delay={0.5}
        />
      </div>
    </section>
  )
}
