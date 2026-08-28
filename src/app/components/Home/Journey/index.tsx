'use client'
import { useEffect, useState } from 'react'
import { journeyMilestone } from '@/app/types/journey'

const rowX = (i: number) => (i % 2 === 0 ? 15 : 85)

// Runs mostly straight through each row (hidden behind the card/image),
// then swings in a pronounced S-curve during the gap between rows -
// concentrating the visible curvature exactly where the line is actually visible.
const buildCurvyPath = (rows: number) => {
  if (rows < 2) return ''

  const t = 22
  let d = ''

  for (let i = 0; i < rows; i++) {
    const x = rowX(i)
    const topY = i * 100 + (i === 0 ? 15 : t)
    const bottomY = (i + 1) * 100 - t

    d += i === 0 ? `M ${x} ${topY}` : ''
    d += ` L ${x} ${bottomY}`

    if (i < rows - 1) {
      const nextX = rowX(i + 1)
      const nextTopY = (i + 1) * 100 + t
      const midY = (bottomY + nextTopY) / 2
      d += ` C ${x} ${midY}, ${nextX} ${midY}, ${nextX} ${nextTopY}`
    }
  }
  return d.trim()
}

const Journey = () => {
  const [journey, setJourney] = useState<journeyMilestone[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setJourney(data.JourneyData)
      } catch (error) {
        console.error('Error fetching journey:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const pathD = buildCurvyPath(journey.length)

  return (
    <section id='Journey' className='relative bg-grey overflow-hidden'>
      <div className='container mx-auto max-w-6xl px-4 relative'>
        <div className='text-center'>
          <p className='text-primary text-xl font-normal tracking-widest'>
            OUR JOURNEY
          </p>
          <h2 className='pb-16'>Our journey so far.</h2>
        </div>

        <div className='relative flex flex-col gap-16 sm:gap-28 py-6'>
          {!loading && pathD && (
            <svg
              className='pointer-events-none absolute inset-0 z-0 hidden h-full w-full sm:block'
              viewBox={`0 0 100 ${journey.length * 100}`}
              preserveAspectRatio='none'
              fill='none'>
              <path
                d={pathD}
                stroke='#0066ff'
                strokeOpacity='0.3'
                strokeWidth='3'
                strokeLinecap='round'
                strokeDasharray='2 10'
                vectorEffect='non-scaling-stroke'
              />
            </svg>
          )}

          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className='flex w-full'>
                  <div className='h-40 w-full max-w-xl rounded-3xl bg-white animate-pulse' />
                </div>
              ))
            : journey.map((item, i) => {
                const cardOnLeft = i % 2 === 0

                return (
                  <div
                    key={i}
                    className={`relative z-1 flex flex-col items-center gap-8 sm:gap-10 ${
                      cardOnLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}>
                    {/* card */}
                    <div className='w-full sm:w-1/2'>
                      <div
                        className={`relative max-w-xl rounded-3xl bg-white/60 p-8 shadow-cause-shadow backdrop-blur-sm sm:p-10 ${
                          cardOnLeft ? 'sm:ml-auto' : 'sm:mr-auto'
                        }`}>
                        <div className='mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-sm font-bold text-white sm:h-16 sm:w-16 sm:text-base'>
                          {item.year}
                        </div>
                        <p className='text-base font-normal text-black/70 sm:text-lg'>
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* image, outside the card, opposite side, no frame */}
                    <div className='flex w-full items-center justify-center sm:w-1/2'>
                      {item.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={`${item.year} milestone illustration`}
                          className='h-64 w-64 object-contain sm:h-80 sm:w-80'
                        />
                      )}
                    </div>
                  </div>
                )
              })}
        </div>
      </div>
    </section>
  )
}

export default Journey
