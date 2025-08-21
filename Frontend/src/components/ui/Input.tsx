import React from 'react'
type Props = React.InputHTMLAttributes<HTMLInputElement>
export default function Input(props: Props) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base outline-none focus:border-white/30 placeholder:text-white/40 ${props.className || ''}`}
    />
  )
}
