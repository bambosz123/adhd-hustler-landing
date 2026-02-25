import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function NeuralCore() {
    const meshRef = useRef();
    const wireRef = useRef();
    const glowRef = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
            meshRef.current.rotation.y = t * 0.15;
        }
        if (wireRef.current) {
            wireRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
            wireRef.current.rotation.y = t * 0.15;
        }
        if (glowRef.current) {
            glowRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.05);
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
            <group>
                {/* Inner glow sphere */}
                <mesh ref={glowRef}>
                    <sphereGeometry args={[1.2, 32, 32]} />
                    <meshBasicMaterial
                        color="#00E5FF"
                        transparent
                        opacity={0.03}
                        side={THREE.BackSide}
                    />
                </mesh>

                {/* Solid icosahedron - subtle fill */}
                <mesh ref={meshRef}>
                    <icosahedronGeometry args={[1, 1]} />
                    <meshStandardMaterial
                        color="#00E5FF"
                        transparent
                        opacity={0.06}
                        side={THREE.DoubleSide}
                    />
                </mesh>

                {/* Wireframe icosahedron */}
                <mesh ref={wireRef}>
                    <icosahedronGeometry args={[1, 1]} />
                    <meshStandardMaterial
                        color="#00E5FF"
                        wireframe
                        transparent
                        opacity={0.35}
                        emissive="#00E5FF"
                        emissiveIntensity={0.5}
                    />
                </mesh>

                {/* Second wireframe - larger, slower */}
                <mesh rotation={[0.5, 0.3, 0]}>
                    <icosahedronGeometry args={[1.6, 0]} />
                    <meshStandardMaterial
                        color="#00B8D4"
                        wireframe
                        transparent
                        opacity={0.12}
                        emissive="#00B8D4"
                        emissiveIntensity={0.3}
                    />
                </mesh>
            </group>
        </Float>
    );
}

function OrbitingParticles({ count = 200 }) {
    const ref = useRef();

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 1.8 + Math.random() * 1.5;
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, [count]);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y = state.clock.elapsedTime * 0.05;
            ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
        }
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <PointMaterial
                transparent
                color="#00E5FF"
                size={0.02}
                sizeAttenuation
                depthWrite={false}
                opacity={0.6}
            />
        </points>
    );
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} intensity={0.5} color="#00E5FF" />
            <pointLight position={[-5, -5, -5]} intensity={0.3} color="#00B8D4" />
            <NeuralCore />
            <OrbitingParticles />
        </>
    );
}

export default function FloatingBrain3D() {
    return (
        <div
            style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: '600px',
                height: '600px',
                pointerEvents: 'none',
                zIndex: 1,
            }}
        >
            <Canvas
                camera={{ position: [0, 0, 4], fov: 45 }}
                dpr={[1, 1.5]}
                style={{ background: 'transparent' }}
                gl={{ alpha: true, antialias: true }}
            >
                <Scene />
            </Canvas>
        </div>
    );
}
