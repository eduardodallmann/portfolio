import { createElement, type ComponentProps } from 'react'
import '@portfolio/ui'

export function PhoneFrame({ children, className = '', ...props }: ComponentProps<'div'>) {
  return (
    <div {...props} className={`phone-device ${className}`}>
      {createElement('portfolio-phone-frame', null, children)}
    </div>
  )
}
