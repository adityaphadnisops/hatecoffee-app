import { Float, ContactShadows } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Steam({ offset=0 }: {offset?:number}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({clock}) => {
    if (!ref.current) return;
    const t = clock.elapsedTime + offset;
    ref.current.position.x = Math.sin(t*1.2+offset)*0.11;
    ref.current.position.y = 1.15 + (t*0.12)%0.85;
    ref.current.scale.setScalar(.7 + Math.sin(t*2)*.12);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = .18 + Math.sin(t*2.1)*.06;
  });
  return <mesh ref={ref} position={[offset*.18-0.1,1.3,0]}>
    <torusKnotGeometry args={[.035,.012,32,8,2,3]} />
    <meshBasicMaterial color="#f2dfc5" transparent opacity={.22} />
  </mesh>;
}

export default function CoffeeCup(){
  const group=useRef<THREE.Group>(null);
  useFrame(({clock,mouse})=>{
    if(!group.current) return;
    group.current.rotation.y = Math.sin(clock.elapsedTime*.3)*.15 + mouse.x*.12;
    group.current.rotation.x = mouse.y*.05;
  });
  return <group ref={group}>
    <Float speed={1.2} rotationIntensity={.18} floatIntensity={.28}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[.72,.58,.62,64]} />
        <meshStandardMaterial color="#e9dfd2" roughness={.24} metalness={.04} />
      </mesh>
      <mesh position={[0,.31,0]}>
        <cylinderGeometry args={[.61,.61,.035,64]} />
        <meshStandardMaterial color="#1a0d08" roughness={.18} />
      </mesh>
      <mesh position={[0,.335,0]}>
        <torusGeometry args={[.46,.035,20,64]} />
        <meshStandardMaterial color="#3a1d10" roughness={.2} />
      </mesh>
      <mesh position={[.73,.02,0]} rotation={[Math.PI/2,0,0]}>
        <torusGeometry args={[.27,.1,24,64,Math.PI*1.55]} />
        <meshStandardMaterial color="#e9dfd2" roughness={.24} />
      </mesh>
      <Steam offset={0}/><Steam offset={1.7}/><Steam offset={3.2}/>
      <ContactShadows position={[0,-.38,0]} opacity={.42} scale={4} blur={2.5} far={4}/>
    </Float>
  </group>
}