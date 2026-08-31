import SectionIntro from '@/app/components/Home/SectionIntro'
import Journey from '@/app/components/Home/Journey'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Story | Right Angle Solutions',
}

export default function Page() {
  return (
    <main className='pt-10'>
      <SectionIntro
        icon='/images/aboutus/imgOne.svg'
        eyebrow='Our Story'
        heading='How Right Angle Solutions came to be.'
        paragraph="It started in 2019, when Dhana Siddharth Selvam set up shop in a 100 sq.ft. space in Koduvai with nothing more than a laptop and a conviction that small businesses deserved better software. Back then it was one person solving one problem at a time. Word spread, the problems got bigger, and so did the team we built to solve them. Today that team has grown to 180+ professionals serving 250+ clients across 30+ countries, but the way we work hasn't changed - we still start every engagement by understanding the operations behind it before writing a line of code. We've built CRM tools on spreadsheets, become an official Odoo Ready partner, and shipped everything from inventory systems to mobile apps along the way. What follows is a look at the milestones that got us here."
      />
      <Journey />
    </main>
  )
}
