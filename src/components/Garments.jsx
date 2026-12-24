import * as THREE from 'three'
import { Center } from '@react-three/drei'

const settings = { depth: 0.25, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 8 }

const pants = new THREE.Shape()
pants.moveTo(-0.7, 1.3)
pants.lineTo(0.7, 1.3)
pants.lineTo(0.85, -1.3)
pants.lineTo(0.25, -1.3)
pants.lineTo(0, 0.4)
pants.lineTo(-0.25, -1.3)
pants.lineTo(-0.85, -1.3)
pants.closePath()

const shoe = new THREE.Shape()
shoe.moveTo(-1.4, -0.3)
shoe.lineTo(-1.35, 0.55)
shoe.quadraticCurveTo(-1, 0.7, -0.65, 0.4)
shoe.quadraticCurveTo(-0.3, 0.25, 0.1, 0.35)
shoe.bezierCurveTo(0.6, 0, 1.5, 0.1, 1.5, -0.3)
shoe.closePath()

export function Pants({ color }) {
  return (
    <Center>
      <mesh>
        <extrudeGeometry args={[pants, settings]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
    </Center>
  )
}

export function Shoe({ color }) {
  return (
    <Center>
      <mesh>
        <extrudeGeometry args={[shoe, { ...settings, depth: 0.55 }]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[0.05, -0.42, 0.275]}>
        <boxGeometry args={[3, 0.22, 0.75]} />
        <meshStandardMaterial color="#e8e4dc" />
      </mesh>
    </Center>
  )
}