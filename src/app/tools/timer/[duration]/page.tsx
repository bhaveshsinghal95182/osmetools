"use server"

import { TimerDisplay } from './timer-display'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'

interface PageProps {
  params: Promise<{
    duration: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { duration } = await params
  const match = duration.match(/^\d+-(days|hours|minutes|day|hour|minute)$/)

  if (match) {
    const unit = match[1]
    return {
      title: `${duration.replace(/-/g, ' ')} Timer`,
      description: `A simple ${duration.replace(/-/g, ' ')} countdown timer.`
    }
  }

  return {
    title: 'Timer',
  }
}

export default async function TimerPage({ params }: PageProps) {
  const { duration } = await params

  const match = duration.match(/^(\d+)-(days|day|hours|hour|minutes|minute)$/)

  if (!match) {
    return notFound()
  }

  const value = parseInt(match[1], 10) // Ensure value is a number
  const unit = match[2]

  const initialSeconds = {
    days: value * 24 * 60 * 60,
    day: value * 24 * 60 * 60,
    hours: value * 60 * 60,
    hour: value * 60 * 60,
    minutes: value * 60,
    minute: value * 60
  }[unit] || 0

  return <TimerDisplay initialSeconds={initialSeconds} />
}
