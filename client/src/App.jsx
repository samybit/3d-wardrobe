import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei'

function App() {
  return (
    <div className="relative w-full h-screen bg-slate-900">
      {/* Tailwind UI Overlay */}
      <div className="absolute top-10 left-10 z-10 flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-white">3D Wardrobe</h1>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition">
          Toggle T-Shirt
        </button>
        <button className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition">
          Toggle Jeans
        </button>
      </div>

      {/* Three.js Canvas */}
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={[2048, 2048]} castShadow />

        <Suspense fallback={null}>
          {/* We will put the 3D Model here in Phase 3 */}
          <mesh castShadow receiveShadow position={[0, -1, 0]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="orange" />
          </mesh>

          <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>

        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
      </Canvas>
    </div>
  )
}

export default App