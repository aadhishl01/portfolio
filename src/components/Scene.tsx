import { useRef } from 'react'
import { NeuralSphere } from './canvas/NeuralSphere'
import { SkillOrbit } from './canvas/SkillOrbit'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

export const Scene = () => {
  const group = useRef<THREE.Group>(null)

  return (
    <group ref={group}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#4f46e5" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#06b6d4" />
      
      {/* Hero section main visualization */}
      <NeuralSphere position={[0, 0, 0]} />
      
      {/* Skill section visualization (positioned lower, appears on scroll) */}
      <SkillOrbit position={[0, -15, 0]} />

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
      </EffectComposer>
    </group>
  )
}
