'use client'

import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import * as THREE from 'three'

export default function CoopMartLogo3D() {
  const gltf = useLoader(GLTFLoader, '/assets/models/coopmart-logo-3d.glb')
  const groupRef = useRef<THREE.Group>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  // Enhanced mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1
      setMousePosition({ x, y })
    }

    const handleMouseEnter = () => setIsHovered(true)
    const handleMouseLeave = () => setIsHovered(false)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseenter', handleMouseEnter)
    window.addEventListener('mouseleave', handleMouseLeave)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseenter', handleMouseEnter)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      // Enhanced parallax movement with depth - Fixed rotation direction
      const targetRotationX = -mousePosition.y * 0.4  // Increased rotation sensitivity
      const targetRotationY = mousePosition.x * 0.4   // Increased rotation sensitivity
      const targetRotationZ = mousePosition.x * mousePosition.y * 0.1  // Increased Z rotation
      
      // Smooth rotation interpolation
      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.08
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.08
      groupRef.current.rotation.z += (targetRotationZ - groupRef.current.rotation.z) * 0.08
      
      // Depth movement based on mouse position
      const targetZ = mousePosition.x * 0.5  // Increased depth movement
      groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.05
      
      // Subtle position movement - centered on screen
      const targetX = mousePosition.x * 0.15  // Increased position movement
      const targetY = mousePosition.y * 0.15  // Increased position movement
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.08
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.08
      
      // Scale effect on hover
      const targetScale = isHovered ? 1.05 : 1.0
      groupRef.current.scale.x += (targetScale - groupRef.current.scale.x) * 0.1
      groupRef.current.scale.y += (targetScale - groupRef.current.scale.y) * 0.1
      groupRef.current.scale.z += (targetScale - groupRef.current.scale.z) * 0.1
      
      // Enhanced floating animation
      const floatY = Math.sin(state.clock.elapsedTime * 0.4) * 0.08
      const floatX = Math.sin(state.clock.elapsedTime * 0.3) * 0.02
      groupRef.current.position.y += (floatY - groupRef.current.position.y) * 0.05
      groupRef.current.position.x += (floatX - groupRef.current.position.x) * 0.05
    }
  })

  return (
    <>
      {/* HDR Environment Lighting */}
      <ambientLight intensity={0.3} />
      
      {/* Key light for main illumination */}
      <directionalLight 
        position={[5, 5, 5]} 
        intensity={1.2} 
        castShadow 
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      {/* Fill light for softer shadows */}
      <directionalLight 
        position={[-5, -5, -5]} 
        intensity={0.6} 
        color="#ffffff"
      />
      
      {/* Rim light for metallic highlights */}
      <directionalLight 
        position={[0, 0, 5]} 
        intensity={0.8} 
        color="#4f46e5"
      />
      
      {/* Additional point lights for metallic reflection */}
      <pointLight position={[3, 3, 3]} intensity={0.5} color="#3b82f6" />
      <pointLight position={[-3, -3, 3]} intensity={0.5} color="#8b5cf6" />
      
      {/* Environment map for HDR reflections */}
      <group ref={groupRef}>
        <primitive 
          object={gltf.scene} 
          scale={[1.0, 1.0, 1.0]}
          position={[0, 0, 0]}
        />
      </group>
    </>
  )
} 