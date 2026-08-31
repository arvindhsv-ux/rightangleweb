'use client'
import React from 'react'
import Link from 'next/link'
import { useHashNav } from '@/lib/useHashNav'

const Beliefs = () => {
  const handleHashNav = useHashNav()
  return (
    <section className='bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
          {/* COLUMN-1 */}

          <div className='bg-purple flex h-full flex-col pt-12 px-10 sm:px-24 pb-12 rounded-3xl'>
            <p className='text-lg font-normal text-white tracking-widest mb-5 text-center sm:text-start uppercase'>
              mission
            </p>
            <h3 className='text-white mb-5 text-center sm:text-start'>
              Innovate{' '}
              <span className='text-white/60'>
                to create impactful solutions for businesses and individuals.
              </span>
            </h3>
            <p className='text-lg text-white/75 pt-2 text-center sm:text-start'>
              It's the mission we started with in a 100 sq.ft. space in
              Koduvai back in 2019 - and it still drives every product we
              build today.
            </p>
            <div className='text-center sm:text-start mt-auto pt-10'>
              <Link
                href='/#join'
                className='text-xl py-5 px-14 mt-5 font-semibold text-white rounded-full duration-300 bg-primary border border-primary hover:bg-darkmode hover:border-darkmode'>
                Start a project
              </Link>
            </div>
          </div>

          {/* COLUMN-2 */}
          <div className="bg-[#D6FFEB] flex h-full flex-col pt-12 px-10 sm:px-24 pb-52 md:pb-70 rounded-3xl bg-[url('/images/beliefs/bg.svg')] bg-no-repeat bg-bottom">
            <p className='text-lg font-normal text-primary tracking-widest mb-5 text-center sm:text-start uppercase'>
              GLOBAL REACH
            </p>
            <h3 className='text-black mb-5 text-center sm:text-start'>
              <span className='text-primary'>Serving</span> 250+ clients
              across 30+ countries.
            </h3>
            <p className='pt-2 text-center sm:text-start text-black/75 text-lg'>
              From our first office in Koduvai to teams supporting clients
              worldwide, we've scaled without losing our commitment to
              quality.
            </p>
            <div className='text-center sm:text-start mt-auto pt-10'>
              <Link
                href='/#About'
                onClick={(e) => handleHashNav(e, '/#About')}
                className='text-xl py-5 px-14 mt-5 font-semibold text-white rounded-full bg-primary border border-primary hover:bg-darkmode hover:border-darkmode'>
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Beliefs
