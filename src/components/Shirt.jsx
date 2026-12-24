import { useMemo } from 'react'
import * as THREE from 'three'
import { Center } from '@react-three/drei'

export default function Shirt({ color }) {
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.35, 1.2)
    s.lineTo(-0.85, 1.05)
    s.lineTo(-1.55, 0.45)
    s.lineTo(-1.15, 0)
    s.lineTo(-0.8, 0.3)
    s.lineTo(-0.8, -1.3)
    s.lineTo(0.8, -1.3)
    s.lineTo(0.8, 0.3)
    s.lineTo(1.15, 0)
    s.lineTo(1.55, 0.45)
    s.lineTo(0.85, 1.05)
    s.lineTo(0.35, 1.2)
    s.quadraticCurveTo(0, 0.75, -0.35, 1.2)
    return s
  }, [])

  return (
    <Center>
      <mesh>
        <extrudeGeometry
          args={[shape, { depth: 0.25, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 8 }]}
        />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
    </Center>
  )
}