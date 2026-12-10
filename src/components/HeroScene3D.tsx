import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webGLSupported, setWebGLSupported] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebGLSupported(false)
      return
    }

    const width = container.clientWidth || 600
    const height = container.clientHeight || 600

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0, 7.2)

    // Lighting: max 1 ambient + 1 directional per 3D performance rules
    const ambient = new THREE.AmbientLight(0xffffff, 0.55)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xe5c983, 1.8)
    keyLight.position.set(4, 5, 6)
    scene.add(keyLight)

    const group = new THREE.Group()
    scene.add(group)

    // Outer architectural precision ring
    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.025, 16, 80)
    const ochreMat = new THREE.MeshStandardMaterial({
      color: 0xc49b45,
      metalness: 0.78,
      roughness: 0.28,
      transparent: true,
      opacity: 0.55,
    })
    const outerRing = new THREE.Mesh(outerRingGeo, ochreMat)
    outerRing.rotation.x = Math.PI * 0.12
    group.add(outerRing)

    // Inner tilted slate-metallic ring
    const innerRingGeo = new THREE.TorusGeometry(1.55, 0.02, 14, 64)
    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x6b8299,
      metalness: 0.7,
      roughness: 0.35,
      transparent: true,
      opacity: 0.45,
    })
    const innerRing = new THREE.Mesh(innerRingGeo, slateMat)
    innerRing.rotation.x = -Math.PI * 0.24
    innerRing.rotation.y = Math.PI * 0.18
    group.add(innerRing)

    // Central faceted geometric seal (low-poly icosahedron wireframe + subtle solid core)
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 0)
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0xc49b45,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    })
    const coreWire = new THREE.Mesh(coreGeo, coreWireMat)
    group.add(coreWire)

    const coreSolidMat = new THREE.MeshStandardMaterial({
      color: 0x16232f,
      metalness: 0.5,
      roughness: 0.4,
      transparent: true,
      opacity: 0.65,
    })
    const coreSolid = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88, 0), coreSolidMat)
    group.add(coreSolid)

    // Spring-smoothed pointer target
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || isMobile) return
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      targetX = nx * 0.28
      targetY = -ny * 0.2
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 600
      const h = container.clientHeight || 600
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      if (!prefersReducedMotion) {
        currentX += (targetX - currentX) * 0.05
        currentY += (targetY - currentY) * 0.05

        group.rotation.y = elapsed * 0.14 + currentX
        group.rotation.x = currentY
        outerRing.rotation.z = elapsed * 0.08
        innerRing.rotation.z = -elapsed * 0.12
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      outerRingGeo.dispose()
      innerRingGeo.dispose()
      coreGeo.dispose()
      ochreMat.dispose()
      slateMat.dispose()
      coreWireMat.dispose()
      coreSolidMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (!webGLSupported) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
      >
        <div className="h-80 w-80 rounded-full border border-ochre-500/40" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-80"
    />
  )
}
