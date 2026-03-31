
import { Send, Code, Briefcase, Mail, Phone } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'

export const Contact = () => {
  return (
    <section className="section-container flex-center" style={{ padding: '6rem 10%' }}>
      <h2 className="glow-text text-gradient" style={{ fontSize: '3rem', marginBottom: '2rem' }}>
        Initialize Protocol
      </h2>
      <p style={{ color: '#aaa', marginBottom: '4rem', textAlign: 'center', maxWidth: '500px' }}>
        Ready to build the next generation of intelligent systems? Drop a message and let's construct the future together.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', width: '100%', maxWidth: '1000px', justifyContent: 'space-between' }}>
        
        {/* Contact Info */}
        <AnimatedSection
          className="glass-panel"
          style={{ padding: '2rem', flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          delay={0.1}
        >
          <h3 style={{ fontSize: '1.5rem', color: 'var(--neon-cyan)', marginBottom: '1rem' }}>Access Codes</h3>
          
          <a href="tel:+919345339017" className="interactive" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', textDecoration: 'none' }}>
            <Phone size={20} color="var(--neon-emerald)" /> +91 9345339017
          </a>
          <a href="mailto:aadhiaadhi0205@gmail.com" className="interactive" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', textDecoration: 'none' }}>
            <Mail size={20} color="var(--neon-emerald)" /> aadhiaadhi0205@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/aadhish-l-77b956294/" target="_blank" rel="noreferrer" className="interactive" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', textDecoration: 'none' }}>
            <Briefcase size={20} color="var(--neon-indigo)" /> LinkedIn Profile
          </a>
          <a href="https://github.com/aadhishl01" target="_blank" rel="noreferrer" className="interactive" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', textDecoration: 'none' }}>
            <Code size={20} color="var(--neon-purple)" /> GitHub Repository
          </a>
        </AnimatedSection>

        {/* Contact Form */}
        <AnimatedSection
          className="glass-panel"
          style={{ padding: '2rem', flex: 1, minWidth: '350px' }}
          delay={0.3}
        >
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Identity [Name]"
            className="interactive"
            style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none' }}
          />
          <input
            type="email"
            placeholder="Comms Link [Email]"
            className="interactive"
            style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none' }}
          />
          <textarea
            placeholder="Payload [Message]"
            rows={5}
            className="interactive"
            style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'vertical' }}
          ></textarea>
          
            <button
              className="interactive neon-button"
              style={{ padding: '1rem', background: 'rgba(79, 70, 229, 0.4)', border: '1px solid var(--neon-indigo)', borderRadius: '8px', color: '#fff', fontWeight: 'bold', display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem', cursor: 'pointer' }}
            >
              Transmit <Send size={20} />
            </button>
          </form>
        </AnimatedSection>

      </div>
    </section>
  )
}
