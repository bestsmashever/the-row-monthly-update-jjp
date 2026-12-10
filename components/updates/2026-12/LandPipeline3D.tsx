'use client'

import { useEffect, useRef, useState } from 'react'
import type * as THREE from 'three'

type Parcel = {
  key: string
  label: string
  acres: number
  acresNote?: string
  status: string
  date: string
  color: number
  css: string
}

// Acreage and dates come from the closing-team and Austin Energy emails (Dec 2026).
const PARCELS: Parcel[] = [
  {
    key: 'amzn1',
    label: 'Amazon 1.0 (DUA4)',
    acres: 53,
    status: 'Closing targeted',
    date: '12/15/2026',
    color: 0xd9b56f,
    css: '#d9b56f',
  },
  {
    key: 'amzn2',
    label: 'Amazon 2.0 (SUS1)',
    acres: 25,
    status: 'Closing targeted',
    date: '12/17/2026',
    color: 0xb9863f,
    css: '#b9863f',
  },
  {
    key: 'block1',
    label: 'Block 1 (HEB) Repurchase',
    acres: 17,
    status: 'Repurchase planned',
    date: '$11.3M',
    color: 0x4f7cac,
    css: '#4f7cac',
  },
  {
    key: 'ae',
    label: 'Austin Energy Substation',
    acres: 7,
    acresNote: '+ 7 ac easement',
    status: 'Price negotiation',
    date: '~90 days after price',
    color: 0x6b8f71,
    css: '#6b8f71',
  },
]

const MAX_ACRES = 53
const MAX_HEIGHT = 4.2

export default function LandPipeline3D() {
  const mountRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [failed, setFailed] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const activeRef = useRef<string | null>(null)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let disposed = false
    let cleanup = () => {}

    ;(async () => {
      try {
        const T = await import('three')
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js')
        if (disposed) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const width = mount.clientWidth
        const height = mount.clientHeight

        const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(width, height)
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = T.PCFSoftShadowMap
        mount.appendChild(renderer.domElement)

        const scene = new T.Scene()
        scene.fog = new T.Fog(0x101827, 16, 34)

        const camera = new T.PerspectiveCamera(38, width / height, 0.1, 100)
        camera.position.set(9.5, 7.2, 11)

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.enablePan = false
        controls.minDistance = 9
        controls.maxDistance = 22
        controls.maxPolarAngle = Math.PI / 2.15
        controls.target.set(0, 1.2, 0)
        controls.autoRotate = !reduceMotion
        controls.autoRotateSpeed = 0.6

        scene.add(new T.HemisphereLight(0xdbe6ff, 0x1a2a42, 0.9))
        const sun = new T.DirectionalLight(0xffffff, 1.6)
        sun.position.set(6, 12, 7)
        sun.castShadow = true
        sun.shadow.mapSize.set(1024, 1024)
        sun.shadow.camera.left = -10
        sun.shadow.camera.right = 10
        sun.shadow.camera.top = 10
        sun.shadow.camera.bottom = -10
        scene.add(sun)

        const ground = new T.Mesh(
          new T.CircleGeometry(13, 64),
          new T.MeshStandardMaterial({ color: 0x1a2a42, roughness: 0.95 }),
        )
        ground.rotation.x = -Math.PI / 2
        ground.receiveShadow = true
        scene.add(ground)

        const grid = new T.GridHelper(24, 24, 0x3b4f6e, 0x26364f)
        grid.position.y = 0.01
        scene.add(grid)

        const spacing = 2.6
        const start = -((PARCELS.length - 1) * spacing) / 2
        const bars: { key: string; mesh: THREE.Mesh; target: number; top: THREE.Vector3 }[] = []

        PARCELS.forEach((parcel, i) => {
          const h = Math.max(0.35, (parcel.acres / MAX_ACRES) * MAX_HEIGHT)
          // Footprint area also scales with acres so the blocks read as land, not just bars.
          const side = 0.9 + Math.sqrt(parcel.acres / MAX_ACRES) * 0.9
          const geometry = new T.BoxGeometry(side, 1, side)
          geometry.translate(0, 0.5, 0)
          const material = new T.MeshStandardMaterial({
            color: parcel.color,
            roughness: 0.45,
            metalness: 0.15,
            emissive: parcel.color,
            emissiveIntensity: 0.05,
          })
          const mesh = new T.Mesh(geometry, material)
          mesh.position.set(start + i * spacing, 0, 0)
          mesh.scale.y = reduceMotion ? h : 0.001
          mesh.castShadow = true
          mesh.receiveShadow = true
          mesh.userData.key = parcel.key
          scene.add(mesh)

          const edges = new T.LineSegments(
            new T.EdgesGeometry(geometry),
            new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }),
          )
          mesh.add(edges)

          if (parcel.acresNote) {
            // Easement shown as a flat translucent pad next to the substation parcel.
            const pad = new T.Mesh(
              new T.BoxGeometry(side, 0.06, side),
              new T.MeshStandardMaterial({ color: parcel.color, transparent: true, opacity: 0.35 }),
            )
            pad.position.set(start + i * spacing, 0.03, side + 0.25)
            scene.add(pad)
          }

          bars.push({ key: parcel.key, mesh, target: h, top: new T.Vector3() })
        })

        const raycaster = new T.Raycaster()
        const pointer = new T.Vector2()
        const onPointerMove = (event: PointerEvent) => {
          const rect = renderer.domElement.getBoundingClientRect()
          pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
          pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
          raycaster.setFromCamera(pointer, camera)
          const hit = raycaster.intersectObjects(bars.map((b) => b.mesh), false)[0]
          const key = hit ? (hit.object.userData.key as string) : null
          if (key !== activeRef.current) setActive(key)
          renderer.domElement.style.cursor = key ? 'pointer' : 'grab'
        }
        const onPointerLeave = () => setActive(null)
        renderer.domElement.addEventListener('pointermove', onPointerMove)
        renderer.domElement.addEventListener('pointerleave', onPointerLeave)

        const onResize = () => {
          const w = mount.clientWidth
          const hgt = mount.clientHeight
          camera.aspect = w / hgt
          camera.updateProjectionMatrix()
          renderer.setSize(w, hgt)
        }
        const resizeObserver = new ResizeObserver(onResize)
        resizeObserver.observe(mount)

        let visible = true
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
        })
        io.observe(mount)

        let frame = 0
        const tick = () => {
          frame = requestAnimationFrame(tick)
          if (!visible) return
          controls.update()
          const w = mount.clientWidth
          const hgt = mount.clientHeight
          bars.forEach((bar) => {
            bar.mesh.scale.y += (bar.target - bar.mesh.scale.y) * 0.06
            const isActive = activeRef.current === bar.key
            const mat = bar.mesh.material as THREE.MeshStandardMaterial
            mat.emissiveIntensity += ((isActive ? 0.45 : 0.05) - mat.emissiveIntensity) * 0.15

            bar.top.set(bar.mesh.position.x, bar.mesh.scale.y + 0.35, bar.mesh.position.z)
            bar.top.project(camera)
            const label = labelRefs.current[bar.key]
            if (label) {
              const x = (bar.top.x * 0.5 + 0.5) * w
              const y = (-bar.top.y * 0.5 + 0.5) * hgt
              label.style.transform = `translate(-50%, -100%) translate(${x}px, ${y}px)`
              label.style.opacity = bar.top.z < 1 ? '1' : '0'
            }
          })
          renderer.render(scene, camera)
        }
        tick()

        cleanup = () => {
          cancelAnimationFrame(frame)
          resizeObserver.disconnect()
          io.disconnect()
          renderer.domElement.removeEventListener('pointermove', onPointerMove)
          renderer.domElement.removeEventListener('pointerleave', onPointerLeave)
          controls.dispose()
          scene.traverse((obj) => {
            const mesh = obj as THREE.Mesh
            if (mesh.geometry) mesh.geometry.dispose()
            const mat = mesh.material as THREE.Material | THREE.Material[] | undefined
            if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
            else if (mat) mat.dispose()
          })
          renderer.dispose()
          renderer.domElement.remove()
        }
      } catch (err) {
        console.error('LandPipeline3D failed to start', err)
        setFailed(true)
      }
    })()

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div className="land-3d">
      <div className="land-3d-stage" ref={mountRef} aria-hidden={!failed}>
        {failed ? (
          <p className="land-3d-fallback">3D view is not available in this browser. See the table below.</p>
        ) : (
          PARCELS.map((p) => (
            <div
              key={p.key}
              ref={(el) => {
                labelRefs.current[p.key] = el
              }}
              className={`land-3d-label${active === p.key ? ' is-active' : ''}`}
            >
              <span className="land-3d-label-acres">{p.acres} ac</span>
              <span className="land-3d-label-name">{p.label}</span>
            </div>
          ))
        )}
        <span className="land-3d-hint">Drag to rotate · scroll to zoom</span>
      </div>

      <div className="land-3d-table-wrap">
      <table className="land-3d-table">
        <caption className="sr-only">Land transactions in the 3D view</caption>
        <thead>
          <tr>
            <th scope="col">Parcel</th>
            <th scope="col">Acres</th>
            <th scope="col">Status</th>
            <th scope="col">Key date / figure</th>
          </tr>
        </thead>
        <tbody>
          {PARCELS.map((p) => (
            <tr
              key={p.key}
              className={active === p.key ? 'is-active' : undefined}
              onMouseEnter={() => setActive(p.key)}
              onMouseLeave={() => setActive(null)}
            >
              <th scope="row">
                <span className="land-3d-swatch" style={{ background: p.css }} aria-hidden="true" />
                {p.label}
              </th>
              <td>
                {p.acres}
                {p.acresNote ? <span className="land-3d-note"> {p.acresNote}</span> : null}
              </td>
              <td>{p.status}</td>
              <td>{p.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p className="land-3d-footnote">
        Block heights and footprints scale with acreage; positions are schematic, not a site map.
      </p>
    </div>
  )
}
