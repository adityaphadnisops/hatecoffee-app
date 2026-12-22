import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function CoffeeBean({scale=1}:{scale?:number}){
  const ref=useRef<THREE.Group>(null);
  useFrame(({clock})=>{ if(ref.current) ref.current.rotation.y=clock.elapsedTime*.45; });
  return <Float speed={1.4} rotationIntensity={.25} floatIntensity={.35}>
    <group ref={ref} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[.48,48,32]} />
        <meshStandardMaterial color="#4b2413" roughness={.28} metalness={.08}/>
      </mesh>
      <mesh rotation={[0,0,.2]} position={[0,0,.46]} scale={[.08,.36,.04]}>
        <capsuleGeometry args={[.22,.55,8,16]}/>
        <meshStandardMaterial color="#170b06" roughness={.45}/>
      </mesh>
    </group>
  </Float>
}