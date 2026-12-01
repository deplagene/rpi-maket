import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cx } from '../../lib/cx'
import styles from './Button.module.css'

type Variant = 'primary' | 'compact'

interface BaseProps {
  variant?: Variant
  className?: string
  children: ReactNode
}

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> &
  BaseProps

type ButtonLinkProps = Omit<LinkProps, 'className'> & BaseProps

function buttonClassName(variant: Variant, className?: string) {
  return cx(styles.button, styles[variant], className)
}

export function Button({
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, className)}
      {...rest}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link className={buttonClassName(variant, className)} {...rest}>
      {children}
    </Link>
  )
}
