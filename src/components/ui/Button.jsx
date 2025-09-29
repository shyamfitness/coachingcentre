import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { buttonVariants } from './button-variants'

const Button = forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})

Button.displayName = 'Button'

export { Button, buttonVariants } 