import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Float } from '@react-three/drei'
import LoadingSpinner from '../common/LoadingSpinner'

function PlantModel({ plantState }) {
  // This is a simplified representation
  // In a real app, you would import actual 3D models or generate them procedurally
  
  return (
    <group>
      {/* Pot */}
      <mesh position={[0, -1.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 0.8, 1, 32]} />
        <meshStandardMaterial color="#92400e" roughness={0.8} />
      </mesh>

      {/* Soil */}
      <mesh position={[0, -0.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 0.9, 0.2, 32]} />
        <meshStandardMaterial color="#5c4033" roughness={1} />
      </mesh>

      {/* Stem */}
      <mesh position={[0, -0.6, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, plantState.height / 50, 16]} />
        <meshStandardMaterial 
          color={plantState.color} 
          roughness={0.7}
          emissive={plantState.health > 80 ? plantState.color : '#000000'}
          emissiveIntensity={plantState.health > 80 ? 0.2 : 0}
        />
      </mesh>

      {/* Leaves */}
      {Array.from({ length: plantState.leafCount }).map((_, i) => {
        const angle = (i / plantState.leafCount) * Math.PI * 2
        const height = 0.2 + (i * 0.1)
        const size = 0.3 + (plantState.health / 100) * 0.5
        
        return (
          <mesh
            key={i}
            position={[
              Math.sin(angle) * 0.3,
              -0.5 + height,
              Math.cos(angle) * 0.3
            ]}
            rotation={[0, angle, Math.PI / 4]}
            castShadow
          >
            <coneGeometry args={[size, 0.5, 4]} />
            <meshStandardMaterial 
              color={plantState.color} 
              roughness={0.6}
              emissive={plantState.health > 80 ? '#10b981' : '#000000'}
              emissiveIntensity={plantState.health > 80 ? 0.3 : 0}
            />
          </mesh>
        )
      })}

      {/* Flowers */}
      {plantState.hasFlowers && Array.from({ length: 3 }).map((_, i) => (
        <Float
          key={i}
          speed={2}
          rotationIntensity={1}
          floatIntensity={1}
        >
          <mesh
            position={[
              Math.sin(i) * 0.2,
              plantState.height / 100,
              Math.cos(i) * 0.2
            ]}
            castShadow
          >
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial 
              color="#f59e0b"
              emissive="#f59e0b"
              emissiveIntensity={0.3}
            />
          </mesh>
        </Float>
      ))}

      {/* Health Particles */}
      {plantState.health > 70 && (
        <points>
          <sphereGeometry args={[1, 32, 32]} />
          <pointsMaterial
            color="#10b981"
            size={0.02}
            transparent
            opacity={0.5}
          />
        </points>
      )}
    </group>
  )
}

function Plant3DViewer({ plantState }) {
  const [viewMode, setViewMode] = useState('orbit')

  return (
    <div className="card h-[500px] relative">
      <div className="absolute top-4 left-4 z-10">
        <h2 className="text-2xl font-bold">Your Plant: {plantState.name}</h2>
        <p className="text-text-muted">Species: {plantState.species}</p>
      </div>

      {/* View Controls */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button 
          onClick={() => setViewMode('orbit')}
          className={`px-3 py-1.5 rounded-lg text-sm ${viewMode === 'orbit' ? 'bg-primary' : 'bg-bg-dark'}`}
        >
          Orbit
        </button>
        <button 
          onClick={() => setViewMode('fixed')}
          className={`px-3 py-1.5 rounded-lg text-sm ${viewMode === 'fixed' ? 'bg-primary' : 'bg-bg-dark'}`}
        >
          Fixed
        </button>
      </div>

      {/* Stats Overlay */}
      <div className="absolute bottom-4 left-4 z-10">
        <div className="glass p-3 rounded-lg space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-sm">Health: {plantState.health}%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-sm">Hydration: {plantState.hydration}%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-sm">Age: {plantState.age} days</span>
          </div>
        </div>
      </div>

      {/* 3D Canvas */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner text="Loading plant..." />
        </div>
      }>
        <Canvas
          shadows
          camera={{ position: [3, 3, 3], fov: 50 }}
          className="rounded-lg"
        >
          <color attach="background" args={['#0f172a']} />
          
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.5} color="#8b5cf6" />
          
          {/* Plant */}
          <PlantModel plantState={plantState} />
          
          {/* Controls */}
          <OrbitControls 
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            maxDistance={10}
            minDistance={2}
          />
          
          {/* Environment */}
          <Environment preset="city" />
          
          {/* Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
            <planeGeometry args={[10, 10]} />
            <shadowMaterial opacity={0.3} />
          </mesh>
        </Canvas>
      </Suspense>

      {/* Interaction Hint */}
      <div className="absolute bottom-4 right-4 z-10 text-sm text-text-muted">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  )
}

export default Plant3DViewer
