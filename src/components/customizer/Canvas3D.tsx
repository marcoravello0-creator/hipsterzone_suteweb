import { useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Text, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Patch } from "./types";

// Simple T-shirt geometry component
const TShirtModel = ({ patches, uploadedImage }: { patches: Patch[]; uploadedImage: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Load uploaded image as texture
  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(uploadedImage);
    tex.flipY = false;
    return tex;
  }, [uploadedImage]);

  // Simple box as placeholder for t-shirt (in real app, would use actual 3D model)
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.5}
    >
      <group>
        {/* Main body - front panel */}
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <boxGeometry args={[2.5, 3, 0.3]} />
          <meshStandardMaterial 
            map={texture}
            color="#333333"
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>

        {/* Left sleeve */}
        <mesh position={[-1.5, 0.8, 0]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[1, 0.8, 0.25]} />
          <meshStandardMaterial color="#333333" roughness={0.8} />
        </mesh>

        {/* Right sleeve */}
        <mesh position={[1.5, 0.8, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <boxGeometry args={[1, 0.8, 0.25]} />
          <meshStandardMaterial color="#333333" roughness={0.8} />
        </mesh>

        {/* Collar */}
        <mesh position={[0, 1.5, 0.05]}>
          <torusGeometry args={[0.4, 0.1, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
        </mesh>

        {/* Patch indicators on front */}
        {patches.map((patch, index) => {
          // Normalize position to 3D space
          const normalizedX = ((patch.x / 400) - 0.5) * 2;
          const normalizedY = (0.5 - (patch.y / 400)) * 2.5;
          
          return (
            <mesh
              key={patch.id}
              position={[normalizedX, normalizedY, 0.2]}
              scale={[patch.scale * 0.3, patch.scale * 0.3, 0.05]}
            >
              <boxGeometry args={[0.5, 0.5, 0.1]} />
              <meshStandardMaterial 
                color="#00d4ff"
                emissive="#00d4ff"
                emissiveIntensity={0.5}
                roughness={0.3}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

// Scene lighting and controls
const Scene = ({ patches, uploadedImage }: { patches: Patch[]; uploadedImage: string }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[5, -5, 5]} intensity={0.3} color="#ff00aa" />
      
      <TShirtModel patches={patches} uploadedImage={uploadedImage} />
      
      <OrbitControls 
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={1}
      />
      
      <Environment preset="city" />
    </>
  );
};

// Loading fallback
const LoadingFallback = () => (
  <mesh>
    <boxGeometry args={[1, 1, 1]} />
    <meshStandardMaterial color="#00d4ff" wireframe />
  </mesh>
);

interface Canvas3DProps {
  patches: Patch[];
  uploadedImage: string;
}

const Canvas3D = ({ patches, uploadedImage }: Canvas3DProps) => {
  return (
    <div 
      className="relative w-full aspect-square border-4 border-accent bg-[#0f2f2f]/30"
      style={{ boxShadow: "0 0 40px rgba(255, 0, 170, 0.3)" }}
    >
      <div className="absolute top-2 left-2 z-10 px-2 py-1 bg-[#1a1a1a]/80 border border-accent/30">
        <span className="text-[10px] text-accent font-display tracking-wider">3D PREVIEW</span>
      </div>

      <div className="absolute bottom-2 left-2 right-2 z-10 px-2 py-1 bg-[#1a1a1a]/80 border border-muted/30">
        <span className="text-[10px] text-muted-foreground font-display">
          🖱️ Trascina per ruotare • Scroll per zoom
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ background: "linear-gradient(180deg, #1a1a1a 0%, #0f2f2f 100%)" }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene patches={patches} uploadedImage={uploadedImage} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Canvas3D;
