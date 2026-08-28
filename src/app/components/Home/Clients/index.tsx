'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { clientlogo } from '@/app/types/clients'

const settings = {
  dots: false,
  infinite: true,
  slidesToShow: 6,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  speed: 4000,
  autoplaySpeed: 0,
  cssEase: 'linear',
  pauseOnHover: true,
  responsive: [
    {
      breakpoint: 1200,
      settings: { slidesToShow: 4 },
    },
    {
      breakpoint: 800,
      settings: { slidesToShow: 3 },
    },
    {
      breakpoint: 450,
      settings: { slidesToShow: 2 },
    },
  ],
}

const Clients = () => {
  const [clients, setClients] = useState<clientlogo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setClients(data.ClientsData)
      } catch (error) {
        console.error('Error fetching clients:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id='Clients' className='overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <p className='text-center text-primary text-lg tracking-widest uppercase'>
          our clients
        </p>
        <h2 className='text-center pb-16'>
          Some of the businesses we've built for.
        </h2>
      </div>

      <div className='clients-slider'>
        <Slider {...settings}>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i}>
                  <div className='mx-3 h-48 rounded-2xl bg-grey animate-pulse' />
                </div>
              ))
            : clients.map((item, i) => (
                <div key={i}>
                  <div className='mx-3 h-48 flex flex-col items-center justify-center gap-4 p-6'>
                    <div className='h-20 flex items-center justify-center'>
                      <Image
                        src={item.logo}
                        alt={item.name ? `${item.name} logo` : 'client logo'}
                        width={220}
                        height={80}
                        className='max-h-20 w-auto object-contain'
                      />
                    </div>
                    {item.name && (
                      <p className='text-sm font-medium text-black/50 text-center'>
                        {item.name}
                      </p>
                    )}
                  </div>
                </div>
              ))}
        </Slider>
      </div>
    </section>
  )
}

export default Clients
