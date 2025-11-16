import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Text } from "@react-three/drei";
import { useState, useRef } from "react";
import * as THREE from "three";

function DiceModel({ rotation, onClick }) {
    const meshRef = useRef();

    return (
        <group rotation={rotation} onClick={onClick}>
            <RoundedBox args={[2, 2, 2]} radius={0.1} smoothness={4} ref={meshRef}>
                <meshStandardMaterial color="#ff6b6b" roughness={0.3} metalness={0.6} />
            </RoundedBox>

            {/* Dice dots */}
            {/* Face 1 (front) - 1 dot */}
            <mesh position={[0, 0, 1.01]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>

            {/* Face 2 (back) - 2 dots */}
            <mesh position={[-0.4, 0.4, -1.01]} rotation={[0, Math.PI, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.4, -0.4, -1.01]} rotation={[0, Math.PI, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>

            {/* Face 3 (right) - 3 dots */}
            <mesh position={[1.01, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[1.01, 0.5, 0.5]} rotation={[0, Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[1.01, -0.5, -0.5]} rotation={[0, Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>

            {/* Face 4 (left) - 4 dots */}
            <mesh position={[-1.01, 0.5, 0.5]} rotation={[0, -Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-1.01, 0.5, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-1.01, -0.5, 0.5]} rotation={[0, -Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-1.01, -0.5, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>

            {/* Face 5 (top) - 5 dots */}
            <mesh position={[0, 1.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-0.5, 1.01, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.5, 1.01, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-0.5, 1.01, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.5, 1.01, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>

            {/* Face 6 (bottom) - 6 dots */}
            <mesh position={[-0.5, -1.01, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-0.5, -1.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[-0.5, -1.01, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.5, -1.01, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.5, -1.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.5, -1.01, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.2, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
        </group>
    );
}

export default function Dice() {
    const [rotation, setRotation] = useState([0, 0, 0]);
    const [result, setResult] = useState(null);

    const rollDice = () => {
        const randomX = Math.random() * Math.PI * 4;
        const randomY = Math.random() * Math.PI * 4;
        const randomZ = Math.random() * Math.PI * 4;
        
        setRotation([randomX, randomY, randomZ]);
        
        const diceResult = Math.floor(Math.random() * 6) + 1;
        setResult(diceResult);
    };

    return (
        <div className="dice-wrapper">
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ height: "400px", cursor: "pointer" }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                <DiceModel rotation={rotation} onClick={rollDice} />
                <OrbitControls enableZoom={false} />
            </Canvas>
            
            {result && (
                <div className="dice-result">
                    <p>You rolled: <strong>{result}</strong></p>
                </div>
            )}
        </div>
    );
}
