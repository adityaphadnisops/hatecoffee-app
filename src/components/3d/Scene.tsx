import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, Sparkles, ContactShadows } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import CoffeeCup from "./CoffeeCup";

function CameraRig(){
  const ref=useRef<THREE.Group>(null);
  useFrame(({mouse})=>{
    if(ref.current) {
      ref.current.rotation.y=THREE.MathUtils.lerp(ref.current.rotation.y, mouse.x*.035,.04);
      ref.current.rotation.x=THREE.MathUtils.lerp(ref.current.rotation.x, -mouse.y*.02,.04);
    }
  });
  return <group ref={ref}/>;
}

export default function HeroScene(){
  return <Canvas shadows dpr={[1,1.7]} gl={{antialias:true, alpha:true}}>
    <PerspectiveCamera makeDefault position={[0,.2,5.2]} fov={35}/>
    <ambientLight intensity={.6}/>
    <directionalLight castShadow position={[3,5,4]} intensity={4.2} color="#ffe0b8" shadow-mapSize={[1024,1024]}/>
    <pointLight position={[-3,1,2]} intensity={8} distance={8} color="#a95e32"/>
    <pointLight position={[2,-1,-2]} intensity={3} distance={7} color="#6f8fa3"/>
    <Suspense fallback={null}>
      <CameraRig/>
      <CoffeeCup/>
      <Sparkles count={75} scale={[5,4,4]} size={1.5} speed={.25} color="#d8a56b"/>
      <ContactShadows position={[0,-.42,0]} opacity={.25} scale={5} blur={3}/>
      <Environment preset="city" environmentIntensity={.28}/>
    </Suspense>
  </Canvas>
}