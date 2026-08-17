import { CustomCursor } from './components/ui/CustomCursor'
import { Scene } from './components/Scene'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Achievements } from './components/sections/Achievements'
import { Stats } from './components/sections/Stats'
import { Contact } from './components/sections/Contact'
import { BackgroundGlow } from './components/ui/BackgroundGlow'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

function App() {
  return (
    <>
      <div className="noise-layer" />
      <div className="technical-grid" />
      <BackgroundGlow />
      <CustomCursor />
      
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      <div id="foreground">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Stats />
        <Contact />
      </div>
    </>
  )
}

export default App
