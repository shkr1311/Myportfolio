"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { THREE_CONFIG } from "@/constants";
import { useMousePosition } from "@/hooks/useMousePosition";

export function NeuralNetwork({ isMobile = false }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { x, y } = useMousePosition();
  
  // Normalize mouse position from [-1, 1] for WebGL
  const normalizedMouse = {
    x: (x / (typeof window !== "undefined" ? window.innerWidth : 1000)) * 2 - 1,
    y: -(y / (typeof window !== "undefined" ? window.innerHeight : 1000)) * 2 + 1,
  };

  const particleCount = isMobile ? THREE_CONFIG.particleCountMobile : THREE_CONFIG.particleCount;
  const connectionDistance = isMobile 
    ? THREE_CONFIG.connectionDistanceMobile 
    : THREE_CONFIG.connectionDistance;

  // Generate random particles
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const vel = [];
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 1000;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1000;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 400 - 100; // Push back slightly

      vel.push({
        x: (Math.random() - 0.5) * 0.5,
        y: (Math.random() - 0.5) * 0.5,
        z: (Math.random() - 0.5) * 0.5,
      });
    }
    return [pos, vel];
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !linesRef.current) return;

    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const linePositions = linesRef.current.geometry.attributes.position.array as Float32Array;
    
    let lineIndex = 0;
    
    // Slow rotation of entire network
    pointsRef.current.rotation.y += THREE_CONFIG.rotationSpeed;
    linesRef.current.rotation.y += THREE_CONFIG.rotationSpeed;
    pointsRef.current.rotation.x += THREE_CONFIG.rotationSpeed * 0.5;
    linesRef.current.rotation.x += THREE_CONFIG.rotationSpeed * 0.5;

    // Mouse influence (parallax)
    const targetX = normalizedMouse.x * 20;
    const targetY = normalizedMouse.y * 20;
    
    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.05;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.05;
    linesRef.current.position.x = pointsRef.current.position.x;
    linesRef.current.position.y = pointsRef.current.position.y;

    for (let i = 0; i < particleCount; i++) {
      // Move particles
      positions[i * 3] += velocities[i].x;
      positions[i * 3 + 1] += velocities[i].y;
      positions[i * 3 + 2] += velocities[i].z;

      // Bounce off boundaries
      if (Math.abs(positions[i * 3]) > 500) velocities[i].x *= -1;
      if (Math.abs(positions[i * 3 + 1]) > 500) velocities[i].y *= -1;
      if (positions[i * 3 + 2] > 100 || positions[i * 3 + 2] < -500) velocities[i].z *= -1;

      // Check connections
      let connections = 0;
      for (let j = i + 1; j < particleCount; j++) {
        if (connections >= THREE_CONFIG.maxConnections) break;

        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistance) {
          linePositions[lineIndex++] = positions[i * 3];
          linePositions[lineIndex++] = positions[i * 3 + 1];
          linePositions[lineIndex++] = positions[i * 3 + 2];

          linePositions[lineIndex++] = positions[j * 3];
          linePositions[lineIndex++] = positions[j * 3 + 1];
          linePositions[lineIndex++] = positions[j * 3 + 2];
          
          connections++;
        }
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Update lines geometry draw range
    linesRef.current.geometry.setDrawRange(0, lineIndex / 3);
    linesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  // Calculate max possible lines (n * maxConnections / 2) * 2 points per line * 3 coords
  const maxLines = (particleCount * THREE_CONFIG.maxConnections) * 6;
  const linePositionsBuffer = new Float32Array(maxLines);

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? THREE_CONFIG.particleSizeMobile : THREE_CONFIG.particleSize}
          color={new THREE.Color(THREE_CONFIG.accentColor)}
          transparent
          opacity={0.6}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositionsBuffer.length / 3}
            array={linePositionsBuffer}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={new THREE.Color(THREE_CONFIG.secondaryColor)}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
