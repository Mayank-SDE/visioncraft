// src/components/ThreeViewer.tsx
import React, { Suspense, useMemo, useState } from 'react'
import { Canvas, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js'
import { useApp } from './AppContext'

const FALLBACK_URL = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb'

function ClippingContext({ enabled, axis='y', position=0 }: {enabled:boolean;axis:'x'|'y'|'z';position:number}) {
  const { gl } = useThree()
  const normal = useMemo(() => {
    if (axis==='x') return new THREE.Vector3(-1,0,0)
    if (axis==='z') return new THREE.Vector3(0,0,-1)
    return new THREE.Vector3(0,-1,0)
  }, [axis])
  // expose planes (materials must enable clipping; we do that in EnableMaterialFeatures)
  React.useEffect(() => { gl.localClippingEnabled = enabled }, [gl, enabled])
  return null
}

function EnableMaterialFeatures() {
  const { scene } = useThree()
  React.useEffect(() => {
    scene.traverse((o: any) => {
      if (o.isMesh && o.material) {
        const m = o.material
        if (Array.isArray(m)) m.forEach(mm => { (mm as any).clipping = true; (mm as any).clipShadows = true })
        else { (m as any).clipping = true; (m as any).clipShadows = true }
      }
    })
  }, [scene])
  return null
}

function MeasureTool({ onAdd }: { onAdd: (a:THREE.Vector3,b:THREE.Vector3,d:number)=>void }) {
  const { camera, scene, gl } = useThree()
  const [pA, setPA] = useState<THREE.Vector3|null>(null)
  const ray = new THREE.Raycaster()

  function pick(ev: MouseEvent) {
    const rect = (gl.domElement as HTMLCanvasElement).getBoundingClientRect()
    const x = ((ev.clientX - rect.left) / rect.width) * 2 - 1
    const y = -((ev.clientY - rect.top) / rect.height) * 2 + 1
    // FIX: pass a real Vector2
    ray.setFromCamera(new THREE.Vector2(x, y), camera)
    const hits = ray.intersectObjects(scene.children, true)
    const hit = hits.find(h => (h.object as any).isMesh)
    if (!hit) return
    const p = hit.point.clone()
    if (!pA) setPA(p)
    else { onAdd(pA, p, p.distanceTo(pA)); setPA(null) }
  }

  React.useEffect(() => {
    const el = gl.domElement
    el.style.cursor = 'crosshair'
    el.addEventListener('click', pick)
    return () => { el.removeEventListener('click', pick); el.style.cursor = 'auto' }
  }, [gl, camera, scene, pA])

  return null
}

function MeshFromURL({ url }: { url: string }) {
  const ext = url.split('?')[0].split('.').pop()?.toLowerCase()
  if (ext === 'gltf' || ext === 'glb') {
    const gltf = useGLTF(url)
    return <primitive object={gltf.scene} />
  }
  if (ext === 'ply') {
    const geom = useLoader(PLYLoader, url)
    geom.computeVertexNormals()
    return <mesh geometry={geom}><meshStandardMaterial metalness={0.1} roughness={0.6} /></mesh>
  }
  if (ext === 'obj') {
    const base = url.slice(0, url.lastIndexOf('.'))
    const mtlUrl = `${base}.mtl`
    try {
      const mtl = useLoader(MTLLoader, mtlUrl)
      mtl.preload()
      const loader = new OBJLoader()
      loader.setMaterials(mtl)
      const group = useLoader(OBJLoader, url, (l) => loader)
      return <primitive object={group} />
    } catch {
      const group = useLoader(OBJLoader, url)
      return <primitive object={group} />
    }
  }
  return null
}

// Preload the demo asset so it pops instantly
useGLTF.preload(FALLBACK_URL)

export function ThreeViewer() {
  const { currentProject } = useApp()
  const liveUrl = currentProject?.outputs?.modelUrl
  const usingDemo = !liveUrl
  const url = liveUrl ?? FALLBACK_URL

  const [sliceOn, setSliceOn] = useState(false)
  const [sliceAxis, setSliceAxis] = useState<'x'|'y'|'z'>('y')
  const [slicePos, setSlicePos] = useState(0)
  const [measurements, setMeasurements] = useState<{a:THREE.Vector3,b:THREE.Vector3,d:number}[]>([])

  return (
    <div className="relative w-full h-full">
      <Canvas shadows dpr={[1, 2]} gl={{ localClippingEnabled: sliceOn }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10,10,8]} intensity={1} castShadow />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <EnableMaterialFeatures />
          <MeshFromURL url={url} />
        </Suspense>
        <ContactShadows position={[0,0,0]} opacity={0.4} scale={10} blur={2} far={4} />
        <ClippingContext enabled={sliceOn} axis={sliceAxis} position={slicePos} />
        <OrbitControls enableDamping dampingFactor={0.05} maxPolarAngle={Math.PI/2} />
        {measurements.map((m, i) => (
          <line key={i}>
            <bufferGeometry
              attach="geometry"
              attributes={{
                position: new THREE.Float32BufferAttribute(
                  [m.a.x,m.a.y,m.a.z, m.b.x,m.b.y,m.b.z], 3)
              }}
            />
            <lineBasicMaterial />
          </line>
        ))}
        {/* <MeasureTool onAdd={(a,b,d)=> setMeasurements(v=>[...v,{a,b,d}])} /> */}
      </Canvas>

      {/* Tiny UI + demo ribbon */}
      <div className="absolute top-3 left-3 flex gap-2 bg-black/30 p-2 rounded-lg text-white text-xs">
        <button onClick={()=>setSliceOn(s=>!s)} className="px-2 py-1 rounded bg-black/30 border border-white/20">
          {sliceOn?'Slice: ON':'Slice: OFF'}
        </button>
        <button onClick={()=>setSliceAxis(a=> a==='y'?'x': a==='x'?'z':'y')} className="px-2 py-1 rounded bg-black/30 border border-white/20">
          Axis: {sliceAxis}
        </button>
        {usingDemo && <span className="px-2 py-1 rounded bg-amber-500/80 font-medium">Demo model</span>}
      </div>
    </div>
  )
}
