
import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const skinTones = [
  { name: 'Light', color: '#f5d2b8' },
  { name: 'Fair', color: '#e8b99b' },
  { name: 'Medium', color: '#c98d69' },
  { name: 'Tan', color: '#a66b4e' },
  { name: 'Deep', color: '#70452f' },
]

type Measurements = {
  height: number
  bust: number
  waist: number
  hip: number
}

function FemaleAvatar({
  skin,
  measurements,
}: {
  skin: string
  measurements: Measurements
}) {
  const dress = '#bd6285'

  // Approximate visual proportions
  const heightScale = measurements.height / 160
  const bustScale = measurements.bust / 90
  const waistScale = measurements.waist / 70
  const hipScale = measurements.hip / 95

  return (
    <group position={[0, -1.6, 0]} scale={[1, heightScale, 1]}>
      {/* Head */}
      <mesh position={[0, 2.85, 0]}>
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 2.53, 0]}>
        <cylinderGeometry args={[0.09, 0.11, 0.25, 24]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Upper Body */}
      <mesh
        position={[0, 2.05, 0]}
        scale={[0.48 * bustScale, 0.48, 0.24]}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={dress} />
      </mesh>

      {/* Waist */}
      <mesh
        position={[0, 1.42, 0]}
        scale={[0.29 * waistScale, 0.48, 0.21]}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={dress} />
      </mesh>

      {/* Hips */}
      <mesh
        position={[0, 0.92, 0]}
        scale={[0.48 * hipScale, 0.42, 0.25]}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={dress} />
      </mesh>

      {/* Arms */}
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, 1.75, 0]}>
          <capsuleGeometry args={[0.09, 0.75, 8, 16]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      ))}

      {/* Legs */}
      {[-0.17, 0.17].map((x) => (
        <mesh key={x} position={[x, 0.05, 0]}>
          <capsuleGeometry args={[0.13, 1.25, 8, 16]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      ))}
    </group>
  )
}

function Avatar3D() {
  const [selectedSkin, setSelectedSkin] = useState('#e8b99b')

  const [measurements, setMeasurements] = useState<Measurements>({
    height: 160,
    bust: 90,
    waist: 70,
    hip: 95,
  })

  const updateMeasurement = (
    name: keyof Measurements,
    value: number
  ) => {
    setMeasurements((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

const bodyShapes = {
  Hourglass: { bust: 95, waist: 65, hip: 95 },
  Pear: { bust: 85, waist: 70, hip: 105 },
  Apple: { bust: 100, waist: 90, hip: 100 },
  Rectangle: { bust: 90, waist: 85, hip: 95 },
  'Inverted Triangle': { bust: 105, waist: 75, hip: 85 },
}

const selectBodyShape = (shape: keyof typeof bodyShapes) => {
  setMeasurements((previous) => ({
    ...previous,
    ...bodyShapes[shape],
  }))
}

  return (
    <div>
      <div style={{ width: '100%', height: '500px' }}>
        <Canvas camera={{ position: [0, 0.8, 5], fov: 40 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 5, 5]} intensity={2} />
          <FemaleAvatar
            skin={selectedSkin}
            measurements={measurements}
          />
          <OrbitControls enableZoom enablePan={false} />
        </Canvas>
      </div>

      <div className="skin-selector">
        <h3>Select Your Skin Tone</h3>
        <div className="skin-options">
          {skinTones.map((tone) => (
            <button
              key={tone.name}
              type="button"
              onClick={() => setSelectedSkin(tone.color)}
              className={`skin-option ${
                selectedSkin === tone.color ? 'selected' : ''
              }`}
            >
              <span
                className="skin-color"
                style={{ backgroundColor: tone.color }}
              />
              <span>{tone.name}</span>
            </button>
          ))}
        </div>
      </div>

<div className="body-shape-selector">
  <h3>Select Your Body Shape</h3>

  <div className="body-shape-options">
    {Object.keys(bodyShapes).map((shape) => (
      <button
        key={shape}
        type="button"
        onClick={() =>
          selectBodyShape(shape as keyof typeof bodyShapes)
        }
      >
        {shape}
      </button>
    ))}
  </div>
</div>

      <div className="measurement-controls">
        <h3>Your Body Measurements</h3>

        {([
          { name: 'height', label: 'Height (cm)', min: 140, max: 190 },
          { name: 'bust', label: 'Bust (cm)', min: 70, max: 130 },
          { name: 'waist', label: 'Waist (cm)', min: 50, max: 120 },
          { name: 'hip', label: 'Hip (cm)', min: 70, max: 140 },
        ] as const).map((item) => (
          <div className="measurement-control" key={item.name}>
            <label>
              {item.label}: {measurements[item.name]} cm
            </label>

            <input
              type="range"
              min={item.min}
              max={item.max}
              value={measurements[item.name]}
              onChange={(event) =>
                updateMeasurement(
                  item.name,
                  Number(event.target.value)
                )
              }
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Avatar3D
