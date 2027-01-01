'use client'

import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, MeshTransmissionMaterial } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'

function Crystal({ playing, compact, onReady }) {
  const group = useRef(null)
  const spin = useRef(null)
  const clock = useRef(0)
  useEffect(() => { onReady(true) }, [onReady])
  useFrame(({ pointer }, dt) => {
    if (!playing) return
    clock.current += Math.min(dt, .05)
    const t = clock.current
    group.current.position.y = Math.sin(t * .8) * .09
    group.current.rotation.x += (pointer.y * .3 - group.current.rotation.x) * .06
    group.current.rotation.y += (pointer.x * .48 - group.current.rotation.y) * .06
    spin.current.rotation.y = t * .18
  })

  return <>
    <Environment resolution={128} frames={1}>
      <color attach="background" args={['#182576']}/>
      <Lightformer position={[0, 4, 0]} rotation={[Math.PI / 2,0,0]} scale={[10,4,1]} intensity={5}/>
      <Lightformer position={[-4,0,0]} rotation={[0,Math.PI / 2,0]} scale={[5,8,1]} color="#44fff1" intensity={3}/>
      <Lightformer position={[4,0,0]} rotation={[0,-Math.PI / 2,0]} scale={[3,9,1]} color="#ae80ff" intensity={4}/>
      <Lightformer position={[0,-1,-4]} scale={[8,2,1]} color="#519aff" intensity={4}/>
      <Lightformer position={[0,0,4]} rotation={[0,Math.PI,0]} scale={[1,9,1]} intensity={3}/>
    </Environment>
    <ambientLight intensity={.6}/>
    <directionalLight position={[3,4,5]} intensity={2}/>
    <group ref={group}>
      <group ref={spin}>
        <mesh rotation={[.22,.37,.15]}>
          <icosahedronGeometry args={[1.48,1]}/>
          <MeshTransmissionMaterial resolution={compact ? 128 : 256} samples={compact ? 2 : 4}
            flatShading color="#c5e8ff" thickness={1.5} roughness={.07} ior={1.55}
            chromaticAberration={.12} anisotropicBlur={.08} envMapIntensity={1.35}/>
        </mesh>
        <mesh rotation={[.22,.37,.15]}>
          <icosahedronGeometry args={[1.485,1]}/>
          <meshBasicMaterial wireframe color="#acfaff" transparent opacity={.26}/>
        </mesh>
        <mesh>
          <octahedronGeometry args={[.95,0]}/>
          <meshStandardMaterial color="#335bff" metalness={.75} roughness={.13}/>
        </mesh>
      </group>
      {[-.42,.55].map((angle,i) => <group key={angle} rotation={[1.18,angle,.16]}>
        <mesh>
          <torusGeometry args={[1.93 + i * .11,.009,6,120]}/>
          <meshBasicMaterial color={i ? '#9486ff' : '#55dfed'}/>
        </mesh>
        <mesh position={[i ? -2.04 : 1.93,0,0]}>
          <sphereGeometry args={[.085,20,16]}/>
          <meshStandardMaterial color="white" emissive={i ? '#9486ff' : '#59ffda'} emissiveIntensity={3}/>
        </mesh>
      </group>)}
    </group>
    {!compact && <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={.55} luminanceThreshold={1.05}/>
    </EffectComposer>}
  </>
}

export default function Sculpture({ playing, onReady, compact }) {
  return <Canvas aria-hidden="true" frameloop={playing ? 'always' : 'demand'}
    dpr={compact ? 1 : [1,1.35]} camera={{ position:[0,0,6.3], fov:41 }}
    gl={{ alpha:true, antialias:true, powerPreference:'low-power' }}>
    <Crystal playing={playing} onReady={onReady} compact={compact}/>
  </Canvas>
}
