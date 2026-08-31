'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react/dist/iconify.js'

const Hero = () => {
  const leftAnimation = {
    initial: { x: '-100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '-100%', opacity: 0 },
    transition: { duration: 0.6 },
  }

  const rightAnimation = {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '100%', opacity: 0 },
    transition: { duration: 0.6 },
  }

  return (
    <section className='relative overflow-hidden z-1'>
      <div className='container mx-auto pt-24 max-w-7xl px-4'>
        <div className='grid grid-cols-12 justify-center items-center'>
          <div className='col-span-12 xl:col-span-5 lg:col-span-6 md:col-span-12 sm:col-span-12'>
            <div className='py-2 px-5 bg-primary/15 rounded-full w-fit'>
              <p className='text-primary text-lg font-bold'>
                TECHNOLOGY SOLUTIONS
              </p>
            </div>
            <h1>
              Technologies for enhanced & efficient business operations.
            </h1>
            <p className='text-xl font-medium text-black/55 mt-5'>
              You can be a startup, a mid-sized company, or an enterprise -
              we can build custom solutions.
            </p>
            <Link href={'#join'}>
              <button className='bg-primary text-white text-xl font-semibold py-5 px-12 rounded-full hover:bg-darkmode hover:cursor-pointer mt-10'>
                Start a project
              </button>
            </Link>
          </div>
          <div className='xl:col-span-7 lg:col-span-6 lg:block hidden'>
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src='/images/hero/banner-image.png'
                alt='banner image'
                width={600}
                height={600}
                className='w-full'
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
