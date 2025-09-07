import React from 'react'
import type * as THREEType from 'three'
import type { OrbitControls as OrbitControlsType } from 'three/examples/jsm/controls/OrbitControls.js'

export type CubeVizProps = {
  totalDays: number
  livedDays: number
  remainingDays: number
  density?: 'auto' | 'high' | 'max'
}

// We load Three.js lazily so the main bundle and tests remain light.
// Implementation: instanced spheres placed in a cubic grid; subsample for large counts.
export default function CubeViz({
  totalDays,
  livedDays,
  remainingDays,
  density = 'auto',
}: CubeVizProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let disposed = false
    let renderer: THREEType.WebGLRenderer | null = null
    let scene: THREEType.Scene | null = null
    let camera: THREEType.PerspectiveCamera | null = null
    let controls: OrbitControlsType | null = null
    let mesh: THREEType.InstancedMesh<
      THREEType.SphereGeometry,
      THREEType.MeshStandardMaterial
    > | null = null
    let frameId: number | null = null

    async function init() {
      try {
        const THREE = await import('three')
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js')

        if (!containerRef.current) return

        const width = containerRef.current.clientWidth || 600
        const height = containerRef.current.clientHeight || 400

        renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        renderer.setClearColor(0xffffff, 1)

        containerRef.current.innerHTML = ''
        containerRef.current.appendChild(renderer.domElement)

        scene = new THREE.Scene()
        scene.background = new THREE.Color(0xffffff)

        camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
        camera.position.set(4, 4, 6)

        controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true

        // Lights
        scene.add(new THREE.AmbientLight(0xffffff, 0.8))
        const dir = new THREE.DirectionalLight(0xffffff, 0.6)
        dir.position.set(5, 8, 4)
        scene.add(dir)

        // Build instanced points (spheres)
        const MAX_CAP = 200000
        const MAX_INSTANCES =
          density === 'max' ? Math.min(MAX_CAP, livedDays) : density === 'high' ? 100000 : 50000
        const displayCount = Math.min(livedDays, MAX_INSTANCES)
        const s = Math.max(1, Math.ceil(Math.cbrt(totalDays || 1)))
        const stride = livedDays > MAX_INSTANCES ? Math.ceil(livedDays / MAX_INSTANCES) : 1

        const radius = 0.35 / Math.max(2, s) // scale radius to grid size
        const geo = new THREE.SphereGeometry(radius, 8, 8)
        const mat = new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          roughness: 0.6,
          metalness: 0.1,
        })
        mesh = new THREE.InstancedMesh(geo, mat, displayCount)
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

        const tmp = new THREE.Object3D()
        const offset = (s - 1) / 2
        let placed = 0
        for (let i = 0; placed < displayCount; i += stride) {
          if (i >= livedDays) break
          const x = i % s
          const y = Math.floor(i / s) % s
          const z = Math.floor(i / (s * s))
          tmp.position.set((x - offset) / 1.1, (y - offset) / 1.1, (z - offset) / 1.1)
          tmp.updateMatrix()
          mesh.setMatrixAt(placed, tmp.matrix)
          placed++
        }
        mesh.instanceMatrix.needsUpdate = true
        scene.add(mesh)

        // Wireframe cube to show bounds
        const box = new THREE.Box3(
          new THREE.Vector3(-offset / 1.1 - radius, -offset / 1.1 - radius, -offset / 1.1 - radius),
          new THREE.Vector3(offset / 1.1 + radius, offset / 1.1 + radius, offset / 1.1 + radius)
        )
        const boxHelper = new THREE.Box3Helper(box, new THREE.Color(0x9ca3af))
        scene.add(boxHelper)

        // Fit camera a bit
        controls.target.set(0, 0, 0)
        camera.lookAt(0, 0, 0)

        const onResize = () => {
          if (!containerRef.current) return
          const w = containerRef.current.clientWidth || 600
          const h = containerRef.current.clientHeight || 400
          renderer.setSize(w, h)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
        }
        window.addEventListener('resize', onResize)

        const renderLoop = () => {
          if (disposed) return
          controls.update()
          renderer.render(scene, camera)
          frameId = requestAnimationFrame(renderLoop)
        }
        frameId = requestAnimationFrame(renderLoop)

        return () => {
          window.removeEventListener('resize', onResize)
        }
      } catch (e: unknown) {
        if (!disposed) setError('WebGL not available or Three.js failed to load.')
      }
    }

    void init()

    return () => {
      disposed = true
      if (frameId != null) cancelAnimationFrame(frameId)
      if (mesh) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
      scene?.clear()
    }
    // totalDays and livedDays affect geometry; recreate when they change
  }, [totalDays, livedDays, density])

  const handleExport = () => {
    const canvas = containerRef.current?.querySelector('canvas') as HTMLCanvasElement | null
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'cube.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <section aria-label="3D cube visualization" style={{ display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <strong>3D Cube</strong>
        <button type="button" onClick={handleExport}>
          Export PNG
        </button>
      </div>
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: 420,
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          background: '#fff',
        }}
      />
      <div style={{ fontSize: 12, color: '#6b7280' }}>
        Lived {livedDays.toLocaleString()} of {totalDays.toLocaleString()} days (
        {remainingDays.toLocaleString()} remaining)
        {livedDays > (density === 'max' ? 200000 : density === 'high' ? 100000 : 50000)
          ? ' · displaying a subset for performance'
          : ''}
      </div>
      {error && (
        <div role="alert" style={{ color: '#b91c1c', fontSize: 12 }}>
          {error}
        </div>
      )}
    </section>
  )
}
