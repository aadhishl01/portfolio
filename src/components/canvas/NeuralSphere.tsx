import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  position?: [number, number, number]
}

export const NeuralSphere = ({ position = [0, 0, 0] }: Props) => {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 0.2
      mesh.current.rotation.x = clock.getElapsedTime() * 0.1
    }
  })

  return (
    <group position={position}>
      <Sphere ref={mesh} args={[2, 64, 64]}>
        <MeshDistortMaterial
          color="#4f46e5"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
        />
      </Sphere>
      <Sphere args={[1.9, 32, 32]}>
        <meshStandardMaterial
          color="#06b6d4"
          transparent
          opacity={0.3}
          roughness={0.1}
        />
      </Sphere>
    </group>
  )
}
