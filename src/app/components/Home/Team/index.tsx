import React from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'

const capabilities = [
  {
    icon: 'tabler:code',
    heading: 'Development',
    paragraph:
      'Craft robust, scalable software architectures and build, test, and deploy high-performance applications using modern technologies and best coding practices.',
  },
  {
    icon: 'tabler:bug',
    heading: 'Testing & QA',
    paragraph:
      'Run extensive automated test suites and adhere to rigorous quality standards, catching issues at every stage before release.',
  },
  {
    icon: 'tabler:headset',
    heading: 'Support & Maintenance',
    paragraph:
      '24/7 technical support with prompt resolution, plus proactive maintenance to keep systems secure and performing optimally.',
  },
  {
    icon: 'tabler:database',
    heading: 'Data Transcription',
    paragraph:
      'Convert content into accurate, well-structured digital text and consolidate data from multiple sources into organized, error-free records.',
  },
]

const stats = [
  { value: '180+', label: 'Professionals' },
  { value: '250+', label: 'Clients' },
  { value: '30+', label: 'Countries' },
]

const Team = () => {
  return (
    <section id='Team' className='overflow-x-hidden'>
      <div className='container mx-auto max-w-7xl px-4 relative'>
        <h2 className='text-center max-w-5xl mx-auto'>
          From three graduates to 180+ professionals.
        </h2>
        <h5 className='font-medium text-center pt-10 text-black/50 max-w-3xl mx-auto'>
          What started in a 100 sq.ft. space in Koduvai in 2019 has grown
          into a team serving 250+ clients across 30+ countries.
        </h5>

        <div className='grid grid-cols-3 gap-4 sm:gap-10 max-w-2xl mx-auto mt-14'>
          {stats.map((stat, i) => (
            <div key={i} className='text-center'>
              <h3 className='text-primary'>{stat.value}</h3>
              <p className='text-black/50 font-medium'>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className='grid grid-cols-1 mt-16'>
          <Image
            src='/images/team/team.webp'
            alt='office-image'
            height={684}
            width={1296}
            className='relative z-1 rounded-3xl'
          />
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16'>
          {capabilities.map((item, i) => (
            <div
              key={i}
              className='hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group'>
              <Icon
                icon={item.icon}
                width='36'
                height='36'
                className='text-primary group-hover:text-white mb-5'
              />
              <h6 className='group-hover:text-white mb-3'>{item.heading}</h6>
              <p className='text-base font-normal text-black/70 group-hover:text-white/80'>
                {item.paragraph}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
