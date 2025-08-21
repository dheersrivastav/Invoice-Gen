import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline', size?: 'sm'|'md'|'lg' }
export default function Button({ className='', variant='default', size='md', ...rest }: Props) {
  const base = 'rounded-md font-semibold transition px-3 py-2 text-sm sm:px-4 sm:text-base'
  const v = variant === 'outline' ? 'border border-white/20 bg-transparent hover:bg-white/10' : 'bg-lime-400 text-black hover:bg-lime-300'
  const s = size === 'lg' ? 'text-base sm:text-lg px-5 sm:px-6 py-2.5 sm:py-3' : size === 'sm' ? 'text-xs sm:text-sm px-2.5 sm:px-3 py-1.5' : ''
  return <button className={`${base} ${v} ${s} ${className}`} {...rest} />
}
