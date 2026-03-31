import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  position?: [number, number, number]
}

const OrbitingNode = ({ radius, speed, label, color }: { radius: number, speed: number, label: string, color: string }) => {
  const ref = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime() * speed
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.z = Math.sin(t) * radius
    }
  })

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <Text position={[0, -0.6, 0]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
        {label}
      </Text>
    </group>
  )
}

export const SkillOrbit = ({ position = [0, 0, 0] }: Props) => {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05
    }
  })

  return (
    <group position={position} ref={groupRef}>
      {/* Central Core */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#4f46e5" emissive="#111" />
      </mesh>
      <Text position={[0, 0, 1.2]} fontSize={0.5} outlineWidth={0.02} color="#06b6d4" outlineColor="#000" fontWeight="bold">
        AI & ML
      </Text>

      {/* Orbit Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3, 3.02, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5, 5.02, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* Orbiting Skills */}
      <OrbitingNode radius={3} speed={0.5} label="Python" color="#06b6d4" />
      <OrbitingNode radius={3} speed={0.5} label="Java" color="#9333ea" />
      <OrbitingNode radius={5} speed={0.3} label="PyTorch" color="#10b981" />
      <OrbitingNode radius={5} speed={0.3} label="React" color="#4f46e5" />
    </group>
  )
}
