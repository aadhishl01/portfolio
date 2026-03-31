import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface Props {
  count?: number
}

export const BackgroundParticles = ({ count = 1000 }: Props) => {
  const mesh = useRef<THREE.InstancedMesh>(null)
  
  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const position = [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50
      ]
      
      const factor = Math.random()
      const speed = 0.01 + Math.random() / 200
      const xFactor = -50 + Math.random() * 100
      const yFactor = -50 + Math.random() * 100
      const zFactor = -50 + Math.random() * 100
      
      temp.push({ position, factor, speed, xFactor, yFactor, zFactor })
    }
    return temp
  }, [count])
  
  useFrame(() => {
    particles.forEach((particle, i) => {
      let { factor, speed } = particle
      
      const t = (particle.factor += speed) / 2
      const s = Math.cos(t)
      
      dummy.position.set(
        (particle.position[0] as number) + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.position[1] as number) + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.position[2] as number) + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      )
      
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()
      
      if (mesh.current) {
        mesh.current.setMatrixAt(i, dummy.matrix)
      }
    })
    
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true
    }
  })
  
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <icosahedronGeometry args={[0.08, 0]} />
      <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
    </instancedMesh>
  )
}
