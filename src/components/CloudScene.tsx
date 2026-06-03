import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Nodes = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.1;
    }
  });

  // Generate random node positions
  const nodes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 40; i++) {
        // distribute them in a spherical volume
        const phi = Math.acos(-1 + (2 * i) / 40);
        const theta = Math.sqrt(40 * Math.PI) * phi;
        const radius = 3 + Math.random();
        
        temp.push(new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        ));
    }
    return temp;
  }, []);

  const lines = useMemo(() => {
    const ls = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.5) {
          ls.push([nodes[i], nodes[j]]);
        }
      }
    }
    return ls;
  }, [nodes]);

  return (
    <group ref={groupRef}>
      {lines.map((pts, i) => (
        <Line 
          key={`line-${i}`} 
          points={pts} 
          color="#6C63FF" 
          lineWidth={1} 
          transparent 
          opacity={0.3} 
        />
      ))}
      
      {nodes.map((pos, i) => (
        <Sphere key={`node-${i}`} position={pos} args={[0.08, 16, 16]}>
          <meshBasicMaterial color={i % 3 === 0 ? "#00F5FF" : i % 5 === 0 ? "#22C55E" : i % 7 === 0 ? "#F59E0B" : "#FFFFFF"} />
        </Sphere>
      ))}

      {/* Center Core Node */}
      <Sphere position={[0, 0, 0]} args={[0.8, 32, 32]}>
        <meshBasicMaterial color="#00F5FF" wireframe />
      </Sphere>
      <Sphere position={[0, 0, 0]} args={[0.5, 32, 32]}>
        <meshBasicMaterial color="#6C63FF" transparent opacity={0.5} />
      </Sphere>
    </group>
  );
};

export const CloudScene = () => {
    return (
        <div className="absolute inset-0 z-0 h-full w-full opacity-60">
            <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                <color attach="background" args={['#050816']} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <ambientLight intensity={0.5} />
                <Nodes />
                <OrbitControls 
                    enableZoom={false} 
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>
        </div>
    );
};
