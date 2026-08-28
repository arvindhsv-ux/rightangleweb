'use client'
import { useEffect, useState } from 'react'
import { journeyMilestone } from '@/app/types/journey'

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

  return (
    <section id='Journey' className='relative bg-grey overflow-hidden'>
      <div className='container mx-auto max-w-5xl px-4 relative'>
        <div className='text-center'>
          <p className='text-primary text-xl font-normal tracking-widest'>
            OUR JOURNEY
          </p>
          <h2 className='pb-16'>Our journey so far.</h2>
        </div>

        <div className='relative'>
          <div className='absolute left-7 sm:left-10 top-2 bottom-2 w-px bg-border' />
          <div className='flex flex-col gap-12'>
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className='relative pl-20 sm:pl-28'>
                    <div className='absolute left-0 top-0 w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white animate-pulse' />
                    <div className='h-4 bg-white rounded-full w-full max-w-xl mb-3 animate-pulse' />
                    <div className='h-4 bg-white rounded-full w-3/4 animate-pulse' />
                  </div>
                ))
              : journey.map((item, i) => (
                  <div key={i} className='relative pl-20 sm:pl-28'>
                    <div className='absolute left-0 top-0 flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-primary text-white font-bold text-sm sm:text-lg z-1'>
                      {item.year}
                    </div>
                    <div className='bg-white rounded-3xl shadow-cause-shadow p-6 sm:p-8'>
                      <p className='text-base sm:text-lg font-normal text-black/70'>
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journey
