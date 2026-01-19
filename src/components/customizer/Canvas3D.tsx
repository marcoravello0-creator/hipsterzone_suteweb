import { useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Patch, GarmentType, getPatchSvgUrl } from "./types";

// T-Shirt Model
const TShirtModel = ({ patches, uploadedImage }: { patches: Patch[]; uploadedImage: string }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  // Animate rotation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  // Load uploaded image as texture
  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(uploadedImage);
    tex.flipY = false;
    return tex;
  }, [uploadedImage]);

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef}>
        {/* Main torso */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 2.8, 32]} />
          <meshStandardMaterial 
            map={texture}
            color="#2a2a2a"
            roughness={0.9}
            metalness={0}
          />
        </mesh>

        {/* Left sleeve */}
        <mesh position={[-1.5, 0.6, 0]} rotation={[0, 0, Math.PI / 3]}>
          <cylinderGeometry args={[0.4, 0.5, 1.2, 16]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.9} />
        </mesh>

        {/* Right sleeve */}
        <mesh position={[1.5, 0.6, 0]} rotation={[0, 0, -Math.PI / 3]}>
          <cylinderGeometry args={[0.4, 0.5, 1.2, 16]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.9} />
        </mesh>

        {/* Collar */}
        <mesh position={[0, 1.4, 0]}>
          <torusGeometry args={[0.5, 0.15, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#1f1f1f" roughness={0.8} />
        </mesh>

        {/* Patches on front */}
        {patches.map((patch, index) => {
          const normalizedX = ((patch.x / 400) - 0.5) * 2;
          const normalizedY = (0.5 - (patch.y / 400)) * 2;
          const scale = patch.scale * 0.25;
          
          return (
            <mesh
              key={patch.id}
              position={[normalizedX, normalizedY, 0.75]}
              rotation={[0, 0, (patch.rotation * Math.PI) / 180]}
              scale={[scale, scale, 0.02]}
            >
              <boxGeometry args={[1, 1, 0.1]} />
              <meshStandardMaterial 
                color="#00d4ff"
                emissive="#00d4ff"
                emissiveIntensity={0.3}
                roughness={0.4}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

// Hoodie Model
const HoodieModel = ({ patches, uploadedImage }: { patches: Patch[]; uploadedImage: string }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(uploadedImage);
    tex.flipY = false;
    return tex;
  }, [uploadedImage]);

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef}>
        {/* Main body */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[1.3, 1.5, 3, 32]} />
          <meshStandardMaterial map={texture} color="#1a1a1a" roughness={0.95} />
        </mesh>

        {/* Hood */}
        <mesh position={[0, 1.5, -0.3]}>
          <sphereGeometry args={[0.8, 16, 16, 0, Math.PI]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.95} />
        </mesh>

        {/* Left sleeve */}
        <mesh position={[-1.6, 0.3, 0]} rotation={[0, 0, Math.PI / 4]}>
          <cylinderGeometry args={[0.45, 0.55, 1.8, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.95} />
        </mesh>

        {/* Right sleeve */}
        <mesh position={[1.6, 0.3, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <cylinderGeometry args={[0.45, 0.55, 1.8, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.95} />
        </mesh>

        {/* Front pocket */}
        <mesh position={[0, -0.8, 0.78]}>
          <boxGeometry args={[1.2, 0.6, 0.1]} />
          <meshStandardMaterial color="#151515" roughness={0.9} />
        </mesh>

        {/* Patches */}
        {patches.map((patch) => {
          const normalizedX = ((patch.x / 400) - 0.5) * 2;
          const normalizedY = (0.5 - (patch.y / 400)) * 2.5 - 0.2;
          const scale = patch.scale * 0.25;
          
          return (
            <mesh
              key={patch.id}
              position={[normalizedX, normalizedY, 0.8]}
              rotation={[0, 0, (patch.rotation * Math.PI) / 180]}
              scale={[scale, scale, 0.02]}
            >
              <boxGeometry args={[1, 1, 0.1]} />
              <meshStandardMaterial 
                color="#ff00aa"
                emissive="#ff00aa"
                emissiveIntensity={0.3}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

// Leather Jacket Model
const JacketModel = ({ patches, uploadedImage }: { patches: Patch[]; uploadedImage: string }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef}>
        {/* Main body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.4, 2.8, 0.8]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* Left sleeve */}
        <mesh position={[-1.5, 0.2, 0]} rotation={[0, 0, Math.PI / 5]}>
          <cylinderGeometry args={[0.35, 0.45, 2, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* Right sleeve */}
        <mesh position={[1.5, 0.2, 0]} rotation={[0, 0, -Math.PI / 5]}>
          <cylinderGeometry args={[0.35, 0.45, 2, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* Collar */}
        <mesh position={[0, 1.4, 0.2]} rotation={[Math.PI / 6, 0, 0]}>
          <boxGeometry args={[1.8, 0.4, 0.3]} />
          <meshStandardMaterial color="#0f0f0f" roughness={0.3} metalness={0.1} />
        </mesh>

        {/* Zipper */}
        <mesh position={[0, 0, 0.42]}>
          <boxGeometry args={[0.08, 2.5, 0.05]} />
          <meshStandardMaterial color="#9ca3af" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Patches */}
        {patches.map((patch) => {
          const normalizedX = ((patch.x / 400) - 0.5) * 2;
          const normalizedY = (0.5 - (patch.y / 400)) * 2.5;
          const scale = patch.scale * 0.25;
          
          return (
            <mesh
              key={patch.id}
              position={[normalizedX, normalizedY, 0.45]}
              rotation={[0, 0, (patch.rotation * Math.PI) / 180]}
              scale={[scale, scale, 0.02]}
            >
              <boxGeometry args={[1, 1, 0.1]} />
              <meshStandardMaterial 
                color="#facc15"
                emissive="#facc15"
                emissiveIntensity={0.3}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

// Generic garment for other types
const GenericGarment = ({ patches, uploadedImage }: { patches: Patch[]; uploadedImage: string }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(uploadedImage);
    tex.flipY = false;
    return tex;
  }, [uploadedImage]);

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef}>
        <mesh>
          <boxGeometry args={[2.5, 3, 0.4]} />
          <meshStandardMaterial map={texture} color="#333" roughness={0.8} />
        </mesh>
        
        {patches.map((patch) => {
          const normalizedX = ((patch.x / 400) - 0.5) * 2;
          const normalizedY = (0.5 - (patch.y / 400)) * 2.5;
          const scale = patch.scale * 0.25;
          
          return (
            <mesh
              key={patch.id}
              position={[normalizedX, normalizedY, 0.25]}
              rotation={[0, 0, (patch.rotation * Math.PI) / 180]}
              scale={[scale, scale, 0.02]}
            >
              <boxGeometry args={[1, 1, 0.1]} />
              <meshStandardMaterial 
                color="#00d4ff"
                emissive="#00d4ff"
                emissiveIntensity={0.3}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

// Scene with appropriate model
const Scene = ({ patches, uploadedImage, garmentType }: { patches: Patch[]; uploadedImage: string; garmentType: GarmentType }) => {
  const ModelComponent = useMemo(() => {
    switch (garmentType) {
      case "t-shirt":
        return TShirtModel;
      case "felpa":
        return HoodieModel;
      case "giacca-pelle":
        return JacketModel;
      default:
        return GenericGarment;
    }
  }, [garmentType]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.6} color="#00d4ff" />
      <pointLight position={[5, -5, 5]} intensity={0.4} color="#ff00aa" />
      <spotLight position={[0, 8, 0]} intensity={0.5} angle={0.5} penumbra={1} />
      
      <ModelComponent patches={patches} uploadedImage={uploadedImage} />
      
      <OrbitControls 
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={8}
        autoRotate={false}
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
  garmentType: GarmentType;
}

const Canvas3D = ({ patches, uploadedImage, garmentType }: Canvas3DProps) => {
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
          <Scene patches={patches} uploadedImage={uploadedImage} garmentType={garmentType} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Canvas3D;
