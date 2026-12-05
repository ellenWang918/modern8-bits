import type { CSSProperties } from 'react'
import './skeleton.css'

export interface SkeletonProps {
  shape?: 'line' | 'block' | 'circle'
  width?: CSSProperties['inlineSize']
  height?: CSSProperties['blockSize']
  className?: string
}

export function Skeleton({ shape = 'line', width, height, className }: SkeletonProps) {
  return <span className={['m8-skeleton', className].filter(Boolean).join(' ')} aria-hidden="true"
    data-shape={shape} style={{ inlineSize: width, blockSize: height }} />
}
