import { useEffect, useRef, useState } from 'react'

const skinParts = {
  head: { x: 8, y: 8, w: 8, h: 8 },
  body: { x: 20, y: 20, w: 8, h: 12 },
  rightArm: { x: 44, y: 20, w: 4, h: 12 },
  leftArm: { x: 36, y: 52, w: 4, h: 12 },
  rightLeg: { x: 4, y: 20, w: 4, h: 12 },
  leftLeg: { x: 20, y: 52, w: 4, h: 12 },
}

const getIsCompactSkin = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches

function SkinPart({ className, part, skinSrc }) {
  const scale = 7

  return (
    <span
      className={`skin-part ${className}`}
      style={{
        width: `${part.w * scale}px`,
        height: `${part.h * scale}px`,
        backgroundImage: `url(${skinSrc})`,
        backgroundPosition: `-${part.x * scale}px -${part.y * scale}px`,
        backgroundSize: `${64 * scale}px ${64 * scale}px`,
      }}
    />
  )
}

function PlayerSkin({ skinSrc, name }) {
  const canvasRef = useRef(null)
  const viewerShellRef = useRef(null)
  const [skinLoaded, setSkinLoaded] = useState(false)
  const [skinFailed, setSkinFailed] = useState(false)
  const [viewerReady, setViewerReady] = useState(false)
  const [isCompactSkin, setIsCompactSkin] = useState(getIsCompactSkin)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)')
    const updateCompactSkin = () => setIsCompactSkin(query.matches)

    updateCompactSkin()
    query.addEventListener('change', updateCompactSkin)

    return () => query.removeEventListener('change', updateCompactSkin)
  }, [])

  useEffect(() => {
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
    let cancelled = false
    let frameId
    let viewer
    const currentLook = { pitch: 0, yaw: 0 }
    const targetLook = { pitch: 0, yaw: 0 }

    setViewerReady(false)

    if (!skinLoaded || skinFailed || !canvasRef.current) {
      return undefined
    }

    import('skinview3d')
      .then((skinview3d) => {
        if (cancelled || !canvasRef.current) {
          return
        }

        const viewerSize = isCompactSkin
          ? { height: 178, width: 128, zoom: 0.8 }
          : { height: 268, width: 190, zoom: 0.86 }

        viewer = new skinview3d.SkinViewer({
          canvas: canvasRef.current,
          height: viewerSize.height,
          skin: skinSrc,
          width: viewerSize.width,
        })

        viewer.controls.enableRotate = false
        viewer.controls.enableZoom = false
        viewer.zoom = viewerSize.zoom
        viewer.playerObject.rotation.y = 0

        if (skinview3d.IdleAnimation) {
          viewer.animation = new skinview3d.IdleAnimation()
        }

        const updateTargetLook = (event) => {
          const shellRect = viewerShellRef.current?.getBoundingClientRect()

          if (!shellRect) {
            return
          }

          const shellCenterX = shellRect.left + shellRect.width / 2
          const shellCenterY = shellRect.top + shellRect.height * 0.34
          const normalizedX = clamp(
            (event.clientX - shellCenterX) / (window.innerWidth * 0.34),
            -1,
            1,
          )
          const normalizedY = clamp(
            (event.clientY - shellCenterY) / (window.innerHeight * 0.42),
            -1,
            1,
          )

          targetLook.yaw = normalizedX * 0.55
          targetLook.pitch = normalizedY * 0.34
        }

        const resetTargetLook = () => {
          targetLook.yaw = 0
          targetLook.pitch = 0
        }

        const animateHead = () => {
          if (cancelled || !viewer?.playerObject?.skin?.head) {
            return
          }

          currentLook.yaw += (targetLook.yaw - currentLook.yaw) * 0.14
          currentLook.pitch += (targetLook.pitch - currentLook.pitch) * 0.14

          viewer.playerObject.skin.head.rotation.y = currentLook.yaw
          viewer.playerObject.skin.head.rotation.x = currentLook.pitch

          frameId = window.requestAnimationFrame(animateHead)
        }

        window.addEventListener('pointermove', updateTargetLook)
        window.addEventListener('pointerleave', resetTargetLook)
        animateHead()
        setViewerReady(true)

        viewer.__cleanupHeadTracking = () => {
          window.removeEventListener('pointermove', updateTargetLook)
          window.removeEventListener('pointerleave', resetTargetLook)
        }
      })
      .catch(() => setViewerReady(false))

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frameId)
      viewer?.__cleanupHeadTracking?.()
      viewer?.dispose?.()
    }
  }, [isCompactSkin, skinFailed, skinLoaded, skinSrc])

  return (
    <aside className="player-preview" aria-label="Vista previa del jugador">
      <img
        alt=""
        className="skin-preload"
        src={skinSrc}
        onLoad={() => {
          setSkinLoaded(true)
          setSkinFailed(false)
        }}
        onError={() => {
          setSkinLoaded(false)
          setSkinFailed(true)
        }}
      />

      <div className="player-name">{name}</div>

      <div
        className={`skin-viewer-shell ${viewerReady ? 'skin-viewer-shell--ready' : ''}`}
        ref={viewerShellRef}
      >
        <canvas ref={canvasRef} className="skin-canvas" aria-hidden="true" />

        {skinLoaded && !skinFailed && !viewerReady && (
          <div className="assembled-skin" aria-hidden="true">
            <SkinPart className="assembled-skin__head" part={skinParts.head} skinSrc={skinSrc} />
            <SkinPart className="assembled-skin__body" part={skinParts.body} skinSrc={skinSrc} />
            <SkinPart
              className="assembled-skin__arm assembled-skin__arm--left"
              part={skinParts.leftArm}
              skinSrc={skinSrc}
            />
            <SkinPart
              className="assembled-skin__arm assembled-skin__arm--right"
              part={skinParts.rightArm}
              skinSrc={skinSrc}
            />
            <SkinPart
              className="assembled-skin__leg assembled-skin__leg--left"
              part={skinParts.leftLeg}
              skinSrc={skinSrc}
            />
            <SkinPart
              className="assembled-skin__leg assembled-skin__leg--right"
              part={skinParts.rightLeg}
              skinSrc={skinSrc}
            />
          </div>
        )}

        {skinFailed && <div className="skin-error">Skin no encontrada</div>}
      </div>
    </aside>
  )
}

export default PlayerSkin
