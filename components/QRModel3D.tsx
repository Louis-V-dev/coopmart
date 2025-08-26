'use client'

import { useMemo, useRef, useEffect } from 'react'
import { useThree, useFrame, useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
import * as THREE from 'three'

export default function QRModel3D({ 
  mousePosition = { x: 0, y: 0 }, 
  isMouseMoving = false 
}: { 
  mousePosition?: { x: number; y: number }; 
  isMouseMoving?: boolean; 
}) {
  const gltf = useLoader(GLTFLoader, '/assets/models/qr.glb')
  const { camera, size } = useThree()
  const instancedMeshRef = useRef<THREE.InstancedMesh>(null)
  const mouseNDC = useRef(new THREE.Vector2())
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const hit = useMemo(() => new THREE.Vector3(), [])
  const plane = useMemo(() => new THREE.Plane(), [])

  // Debug camera info
  useEffect(() => {
    // Removed console logs for cleaner output
  }, [camera, size])

  // Center model (so sampling positions align around 0,0,0)
  useEffect(() => {
    if (!gltf.scene) return
    
    gltf.scene.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(gltf.scene)
    const center = box.getCenter(new THREE.Vector3())
    gltf.scene.position.sub(center)
    gltf.scene.updateMatrixWorld(true)

    // Set interaction plane: through model center, normal = camera look direction
    const normal = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize()
    plane.setFromNormalAndCoplanarPoint(normal, new THREE.Vector3(0, 0, 0))
    
    // Removed console log
  }, [gltf, camera, plane])

  // Enhanced QR pattern sampling with sphere shapes
  const { particles, matrix } = useMemo(() => {
    if (!gltf.scene) return { particles: [], matrix: new THREE.InstancedMesh(new THREE.SphereGeometry(), new THREE.MeshBasicMaterial(), 0) }

    // Get model bounds
    const box = new THREE.Box3().setFromObject(gltf.scene)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    
    // Removed console log
    
    // Find all meshes
    const meshes: THREE.Mesh[] = []
    gltf.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.geometry) {
        obj.updateMatrixWorld(true)
        meshes.push(obj)
      }
    })
    
    // Removed console log
    
    const count = 100000 // Much higher density for QR recognition
    const particles: { position: THREE.Vector3; original: THREE.Vector3; randomOffset: THREE.Vector3; phase: number }[] = []
    const matrix = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.04, 10, 8), // Much bigger spheres for better visibility
      new THREE.MeshBasicMaterial({ 
        color: "#3b82f6", 
        transparent: true, 
        opacity: 0.8,
        depthWrite: false 
      }),
      count
    )
    
    if (meshes.length > 0) {
      // Uniform sampling from all model geometry for consistent clarity
      const pointsPerMesh = Math.floor(count / meshes.length)
      
      meshes.forEach((mesh, meshIdx) => {
        // Removed console log
        
        const sampler = new MeshSurfaceSampler(mesh).build()
        const tempPos = new THREE.Vector3()
        const tempNormal = new THREE.Vector3()
        
        // Uniform sampling across entire mesh surface
        for (let i = 0; i < pointsPerMesh && particles.length < count; i++) {
          sampler.sample(tempPos, tempNormal)
          
          // Transform to world space
          tempPos.applyMatrix4(mesh.matrixWorld)
          
          // Consistent depth variation across all areas
          const depthVariation = (Math.random() - 0.5) * 0.5 // Reduced for more uniform depth
          const x = tempPos.x + (Math.random() - 0.5) * 0.03 // Consistent spread
          const y = tempPos.y + (Math.random() - 0.5) * 0.03  
          const z = tempPos.z + depthVariation
            
          const position = new THREE.Vector3(x, y, z)
          const original = new THREE.Vector3(x, y, z)
          const randomOffset = new THREE.Vector3(
            (Math.random() - 0.5) * 0.1,
            (Math.random() - 0.5) * 0.1,
            (Math.random() - 0.5) * 0.1
          )
          const phase = Math.random() * Math.PI * 2 // Random phase for flashing effect
          
          particles.push({ position, original, randomOffset, phase })
        }
      })
    }

    // Removed console log
    
    return { particles, matrix }
  }, [gltf])

  // CPU repel + relax with enhanced interaction and random movement
  useFrame((state, delta) => {
    if (!particles.length || !instancedMeshRef.current) return

    // Use mouse position from parent component
    mouseNDC.current.set(mousePosition.x, mousePosition.y)
      
    // Map mouse ray to plane near the model
    raycaster.setFromCamera(mouseNDC.current, camera)
    raycaster.ray.intersectPlane(plane, hit)
      
    // Enhanced parameters for better interaction
    const threshold = 2.5 // Increased interaction range
    const strength = 2.0 // Stronger repulsion
    const relax = THREE.MathUtils.clamp(delta * 4, 0.02, 0.08)
    const time = state.clock.elapsedTime

    // Slow flashing/glowing effect with gradient colors
    const glowIntensity = 0.5 + 0.3 * Math.sin(time * 0.8) // Slow pulsing
    const material = instancedMeshRef.current.material as THREE.MeshBasicMaterial
    material.opacity = 0.6 + 0.2 * glowIntensity
    
    // Gradient colors from blue to purple (like page gradient)
    const hue1 = 0.6 // Blue
    const hue2 = 0.8 // Purple
    const gradientProgress = (Math.sin(time * 0.5) + 1) / 2 // 0 to 1
    const currentHue = hue1 + (hue2 - hue1) * gradientProgress
    material.color.setHSL(currentHue, 1.0, 0.4 + 0.2 * glowIntensity) // Gradient colors with varying brightness

    const tempMatrix = new THREE.Matrix4()

    // Use movement state from parent component
    const isCursorMoving = isMouseMoving

    particles.forEach((particle, index) => {
      // Add random floating movement
      const randomX = Math.sin(time * 0.5 + particle.phase) * particle.randomOffset.x * 0.1
      const randomY = Math.cos(time * 0.7 + particle.phase) * particle.randomOffset.y * 0.1
      const randomZ = Math.sin(time * 0.3 + particle.phase) * particle.randomOffset.z * 0.1

      // Calculate distance to mouse with random offset
      const dx = (particle.position.x + randomX) - hit.x
      const dy = (particle.position.y + randomY) - hit.y
      const dz = (particle.position.z + randomZ) - hit.z
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz) + 1e-6

      // Only apply repulsion if cursor is moving
      if (d < threshold && isCursorMoving) {
          // Enhanced repulsion with smooth falloff
        const f = (1 - d / threshold) ** 1.5 * strength
        particle.position.x += (dx / d) * f
        particle.position.y += (dy / d) * f
        particle.position.z += (dz / d) * f
        } else {
        // Relax back to original with random movement
        const targetX = particle.original.x + randomX
        const targetY = particle.original.y + randomY
        const targetZ = particle.original.z + randomZ
        
        particle.position.x += (targetX - particle.position.x) * relax
        particle.position.y += (targetY - particle.position.y) * relax
        particle.position.z += (targetZ - particle.position.z) * relax
    }

      // Update instanced mesh position
      tempMatrix.setPosition(particle.position.x, particle.position.y, particle.position.z)
      instancedMeshRef.current!.setMatrixAt(index, tempMatrix)
    })

    instancedMeshRef.current!.instanceMatrix.needsUpdate = true
  })

  if (!particles.length) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-red-100 text-red-600">
        <div className="text-center">
          <h3 className="text-lg font-bold mb-2">Loading QR Model...</h3>
          <p>Generating dense sphere cloud from QR geometry</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Enhanced Lighting for Better Clarity */}
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 5, 5]} intensity={0.3} color="#ffffff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.15} color="#e0e7ff" />
      <directionalLight position={[0, 10, 0]} intensity={0.1} color="#f8fafc" />
      <pointLight position={[3, 3, 3]} intensity={0.08} color="#6366f1" />
      <pointLight position={[-3, -3, 3]} intensity={0.08} color="#8b5cf6" />
      <pointLight position={[0, 0, 5]} intensity={0.05} color="#a855f7" />

      {/* Instanced Sphere Cloud Effect */}
      <primitive object={matrix} ref={instancedMeshRef} />

      {/* Original QR Model (hidden but used for reference) */}
      <group visible={false}>
        <primitive 
          object={gltf.scene} 
          scale={[1.2, 1.2, 1.2]}
          position={[0, 0, 0]}
        />
      </group>
    </>
  )
} 