import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

const BASE =
  'tap inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong active:bg-accent-strong',
  secondary: 'border border-line bg-surface text-ink hover:bg-surface-2 active:bg-surface-2',
  ghost: 'text-accent hover:bg-accent-soft active:bg-accent-soft',
  danger: 'border border-line bg-surface text-danger hover:bg-surface-2 active:bg-surface-2',
}

export function buttonClass(variant: ButtonVariant = 'primary', extra = ''): string {
  return `${BASE} ${VARIANTS[variant]} ${extra}`.trim()
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />
}

type LinkButtonProps = LinkProps & { variant?: ButtonVariant }

export function LinkButton({ variant = 'primary', className = '', ...props }: LinkButtonProps) {
  return <Link className={buttonClass(variant, className)} {...props} />
}
