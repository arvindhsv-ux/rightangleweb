'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { clientlogo } from '@/app/types/clients'

const LogoCard = ({ item }: { item: clientlogo }) => (
  <div className='mx-3 flex h-48 w-56 shrink-0 flex-col items-center justify-center gap-4 p-6'>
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
      <p className='text-sm font-medium text-black/50 text-center'>{item.name}</p>
    )}
  </div>
)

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

      <div className='clients-marquee overflow-hidden'>
        {loading ? (
          <div className='flex'>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className='mx-3 h-48 w-56 shrink-0 rounded-2xl bg-grey animate-pulse' />
            ))}
          </div>
        ) : (
          <div className='clients-marquee-track flex w-fit'>
            {clients.map((item, i) => (
              <LogoCard key={`a-${i}`} item={item} />
            ))}
            {clients.map((item, i) => (
              <LogoCard key={`b-${i}`} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Clients
