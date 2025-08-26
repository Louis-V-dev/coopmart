'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Neon RGB LED Sphere Component
function NeonSphere({ position, color, speed = 1 }: { position: [number, number, number], color: string, speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((state) => {
    if (meshRef.current && materialRef.current) {
      // Rotate the sphere
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.5
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * speed) * 0.5
      
      // Animate position
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5
      
      // RGB color cycling
      const time = state.clock.elapsedTime * speed
      const r = Math.sin(time) * 0.5 + 0.5
      const g = Math.sin(time + 2) * 0.5 + 0.5
      const b = Math.sin(time + 4) * 0.5 + 0.5
      
      materialRef.current.color.setRGB(r, g, b)
      materialRef.current.emissive.setRGB(r * 0.5, g * 0.5, b * 0.5)
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshStandardMaterial 
        ref={materialRef}
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        transparent 
        opacity={0.8}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

// Neon Grid Component
function NeonGrid() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
    }
  })

  const gridSize = 8
  const spacing = 2

  return (
    <group ref={groupRef}>
      {Array.from({ length: gridSize }, (_, i) =>
        Array.from({ length: gridSize }, (_, j) => {
          const x = (i - gridSize / 2) * spacing
          const z = (j - gridSize / 2) * spacing
          const y = Math.sin((i + j) * 0.5) * 0.5
          
          return (
            <NeonSphere
              key={`${i}-${j}`}
              position={[x, y, z]}
              color={`hsl(${(i + j) * 45}, 70%, 60%)`}
              speed={0.5 + (i + j) * 0.1}
            />
          )
        })
      )}
    </group>
  )
}

// Floating Neon Particles
function NeonParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  const positions = new Float32Array(200 * 3)
  const colors = new Float32Array(200 * 3)

  // Generate random positions and colors
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20
    positions[i + 1] = (Math.random() - 0.5) * 20
    positions[i + 2] = (Math.random() - 0.5) * 20
    
    // RGB colors
    colors[i] = Math.random()
    colors[i + 1] = Math.random()
    colors[i + 2] = Math.random()
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.2
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

// Neon Light Beams
function NeonBeams() {
  const beamsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (beamsRef.current) {
      beamsRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })

  return (
    <group ref={beamsRef}>
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2
        const x = Math.cos(angle) * 5
        const z = Math.sin(angle) * 5
        
        return (
          <mesh key={i} position={[x, 0, z]}>
            <cylinderGeometry args={[0.05, 0.05, 10, 8]} />
            <meshStandardMaterial
              color={`hsl(${i * 60}, 80%, 60%)`}
              emissive={`hsl(${i * 60}, 80%, 60%)`}
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// Main Scene Component
function Scene() {
  return (
    <>
      {/* Enhanced Lighting for Neon Effect */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.3} color="#ffffff" />
      
      {/* RGB Point Lights */}
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#ff0000" />
      <pointLight position={[-5, 5, -5]} intensity={0.8} color="#00ff00" />
      <pointLight position={[0, -5, 0]} intensity={0.8} color="#0000ff" />
      
      {/* Neon Grid */}
      <NeonGrid />
      
      {/* Floating Neon Particles */}
      <NeonParticles />
      
      {/* Neon Light Beams */}
      <NeonBeams />
      
      {/* Additional RGB Spheres */}
      <NeonSphere position={[-8, 2, -8]} color="#ff0080" speed={0.8} />
      <NeonSphere position={[8, -2, 8]} color="#8000ff" speed={1.2} />
      <NeonSphere position={[0, 4, 0]} color="#00ffff" speed={0.6} />
      <NeonSphere position={[-6, 0, 6]} color="#ffff00" speed={1.0} />
      <NeonSphere position={[6, 0, -6]} color="#ff8000" speed={0.9} />
    </>
  )
}

export default function ThreeScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
} 