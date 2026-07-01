import type { ReactNode } from 'react'
import styles from './VStack.module.css'

type VStackSpace = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

type VStackProps = {
  children: ReactNode
  space?: VStackSpace
  className?: string
}

function VStack({ children, space = 'md', className }: VStackProps) {
  return (
    <div className={`${styles.vstack} ${styles[space]}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}

export { VStack }
export type { VStackProps, VStackSpace }
