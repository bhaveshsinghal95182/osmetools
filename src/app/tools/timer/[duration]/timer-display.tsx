'use client'

import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

export function TimerDisplay({ initialSeconds }: { initialSeconds: number }) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsRunning(false)
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft])

  const getTimeComponents = (totalSeconds: number) => {
    const days = Math.floor(totalSeconds / (24 * 3600))
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    if (days > 0) {
      return [
        { value: days.toString(), key: 'days' },
        { value: ':', key: 'sep1' },
        { value: hours.toString().padStart(2, '0'), key: 'hours' },
        { value: ':', key: 'sep2' },
        { value: minutes.toString().padStart(2, '0'), key: 'minutes' },
        { value: ':', key: 'sep3' },
        { value: seconds.toString().padStart(2, '0'), key: 'seconds' },
      ]
    }
    if (hours > 0) {
      return [
        { value: hours.toString(), key: 'hours' },
        { value: ':', key: 'sep1' },
        { value: minutes.toString().padStart(2, '0'), key: 'minutes' },
        { value: ':', key: 'sep2' },
        { value: seconds.toString().padStart(2, '0'), key: 'seconds' },
      ]
    }
    return [
      { value: minutes.toString().padStart(2, '0'), key: 'minutes' },
      { value: ':', key: 'sep1' },
      { value: seconds.toString().padStart(2, '0'), key: 'seconds' },
    ]
  }

  const formatTime = (totalSeconds: number) => {
    const days = Math.floor(totalSeconds / (24 * 3600))
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    if (days > 0) {
      return `${days}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    }
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const toggleTimer = () => setIsRunning(!isRunning)
  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(initialSeconds)
  }

  const progress = (timeLeft / initialSeconds) * 100

  // Dynamically calculate the radius based on the container width
  const containerWidth = containerRef.current?.offsetWidth || 384 // Default to 384px if ref is not available
  const radius = (containerWidth / 2) - 8 // Subtract padding
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  const timeString = formatTime(timeLeft)
  const fontSize = timeString.length > 8 ? 'text-4xl' : 'text-6xl'

  return (
    <motion.div 
      ref={containerRef} 
      className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative w-96 h-96 flex items-center justify-center">
        {/* Circular Progress Background */}
        <svg
          className="absolute w-full h-full transform -rotate-90"
          viewBox={`0 0 ${containerWidth} ${containerWidth}`}
        >
          <circle
            cx={containerWidth / 2}
            cy={containerWidth / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-muted/20"
          />
          <motion.circle
            cx={containerWidth / 2}
            cy={containerWidth / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeLinecap="round"
            className="text-primary"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ 
              duration: 0.3,
              ease: "easeInOut"
            }}
          />
        </svg>
        
        <div className={`${fontSize} font-bold font-mono z-10 tabular-nums flex`}>
          {getTimeComponents(timeLeft).map((component) => (
            <AnimatePresence mode="wait" key={component.key}>
              <motion.span
                key={`${component.key}-${component.value}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15, ease: "easeInOut" }}
              >
                {component.value}
              </motion.span>
            </AnimatePresence>
          ))}
        </div>
      </div>

      <motion.div 
        className="mt-8 flex gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.button
          onClick={toggleTimer}
          className="p-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer"
          aria-label={isRunning ? 'Pause timer' : 'Start timer'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isRunning ? 'pause' : 'play'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isRunning ? <Pause size={24} /> : <Play size={24} />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
        <motion.button
          onClick={resetTimer}
          className="p-4 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors cursor-pointer"
          aria-label="Reset timer"
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <RotateCcw size={24} />
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
