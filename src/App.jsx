import React from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import CustomShaderMaterial from 'three-custom-shader-material'
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils'
import { Environment } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import vertex from '../src/shaders/vertex.glsl'
import { useControls } from 'leva'


const App = () => {

  const Scene = () => {
      const materialRef = useRef()

      const {uUpperPosition, uUpperTimeFrequency, uUpperStrength, uLowerPosition, uLowerTimeFrequency, uLowerStrength } = useControls({ 
        uUpperPosition:{value:1.5, min:1.3 , max:4.},
        uUpperTimeFrequency:{value:0.5, min:0.1 , max:2.}, 
        uUpperStrength:{value:0.4, min:0.1 , max:2.},

        uLowerPosition:{value:1.2, min:1.1 , max:4.},
        uLowerTimeFrequency:{value:0.3, min:0.1 , max:2.},
        uLowerStrength:{value:0.2, min:0.1 , max:2.},
      })

      const mergedGeometry = useMemo(() => {
        const geo = new THREE.IcosahedronGeometry(1.3, 70)
        const merged = mergeVertices(geo)
        merged.computeTangents()
        return merged
      }, [])

      let uniforms = {
        uTime:{value:0},

        uUpperPosition:{value : uUpperPosition},
        uUpperTimeFrequency:{value : uUpperTimeFrequency},
        uUpperStrength:{value : uUpperStrength},

        uLowerPosition:{value : uLowerPosition},
        uLowerTimeFrequency:{value : uLowerTimeFrequency},
        uLowerStrength:{value :uLowerStrength},
      }

      // Animate uTime
      useFrame(({ clock }) => {
        if (materialRef.current) {
          materialRef.current.uniforms.uTime.value = clock.getElapsedTime()
        }
      })

      return(
        <>
         <mesh geometry={mergedGeometry}>
          <CustomShaderMaterial 
            ref={materialRef}
            baseMaterial={THREE.MeshPhysicalMaterial}
            vertexShader={vertex}
            metalness={1}
            roughness={0.1}
            color={'red'}
            uniforms = {uniforms}
          />
        </mesh>
        </>
      )
  }

  

  return (

    <>
      <Canvas>
        <Scene/>
        <Environment files={'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr'} />
      </Canvas>
    </>
  )
}

export default App
