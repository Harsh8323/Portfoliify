import { useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn.js'

/**
 * Renders an iframe at a virtual viewport width and scales it down to fit its container,
 * so templates see real breakpoints regardless of the preview size.
 */
export default function ScaledFrame({ src, width = 1280, title = 'Preview', interactive = false, className, frameClassName, lazy = true, style }) {
  const ref = useRef(null)
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [loaded, setLoaded] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const update = () => setBox({ w: el.clientWidth, h: el.clientHeight })
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const scale = box.w ? Math.min(1, box.w / width) : 0
  const frameWidth = scale < 1 ? width : box.w

  return (
    <div ref={ref} className={cn('relative overflow-hidden bg-raised', className)} style={style}>
      {scale > 0 && (
        <iframe
          src={src}
          title={title}
          loading={lazy ? 'lazy' : 'eager'}
          tabIndex={interactive ? 0 : -1}
          onLoad={() => setLoaded(true)}
          className={cn(
            'absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-300',
            loaded ? 'opacity-100' : 'opacity-0',
            !interactive && 'pointer-events-none',
            frameClassName,
          )}
          style={{ width: frameWidth, height: box.h / scale, transform: `scale(${scale})` }}
        />
      )}
    </div>
  )
}
