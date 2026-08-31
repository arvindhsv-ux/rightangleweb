'use client'
import { useEffect, useState } from 'react'
import { journeyMilestone } from '@/app/types/journey'
import { Timeline } from '@/components/ui/timeline'

const MilestoneCard = ({ year, description, image }: journeyMilestone) => {
  return (
    <div className='flex items-center justify-between gap-4 sm:gap-6'>
      <div className='min-w-0 flex-1 space-y-3'>
        <p className='text-base font-normal text-black/70 sm:text-lg'>{description}</p>
      </div>

      {image && (
        <div className='bg-white flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-cause-shadow sm:size-24 md:size-28'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`${year} milestone illustration`}
            className='size-14 object-contain sm:size-16 md:size-20'
          />
        </div>
      )}
    </div>
  )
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

  return (
    <section id='Journey' className='bg-grey'>
      <div className='container mx-auto max-w-3xl px-4'>
        <div className='text-center'>
          <p className='text-primary text-xl font-normal tracking-widest'>OUR JOURNEY</p>
          <h2 className='pb-16'>Our journey so far.</h2>
        </div>

        {loading ? (
          <div className='space-y-10 sm:space-y-16'>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className='h-32 w-full rounded-3xl bg-white animate-pulse' />
            ))}
          </div>
        ) : (
          <Timeline
            data={journey.map(item => ({
              index: item.year,
              content: <MilestoneCard {...item} />
            }))}
          />
        )}
      </div>
    </section>
  )
}

export default Journey
