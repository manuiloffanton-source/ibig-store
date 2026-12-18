import { useEffect, useState } from 'react'
import { useSpring } from 'motion/react'

interface AnimatedPriceProps {
  value: number
  suffix?: string
  prefix?: string
  className?: string
}

export function AnimatedPrice({
  value,
  suffix = ' ₽',
  prefix = '',
  className = '',
}: AnimatedPriceProps) {
  const spring = useSpring(value, {
    stiffness: 240,
    damping: 28,
    mass: 0.7,
  })
  const [display, setDisplay] = useState(() =>
    new Intl.NumberFormat('ru-RU').format(Math.round(value))
  )

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  useEffect(() => {
    const unsub = spring.on('change', (latest) => {
      setDisplay(new Intl.NumberFormat('ru-RU').format(Math.round(latest)))
    })
    return unsub
  }, [spring])

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
