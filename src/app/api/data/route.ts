import { NextResponse } from 'next/server'

import { HeaderItem } from '@/app/types/menu'
import { aboutdata } from '@/app/types/aboutdata'
import { workdata } from '@/app/types/workdata'
import { featureddata } from '@/app/types/featureddata'
import { testimonials } from '@/app/types/testimonials'
import { articles } from '@/app/types/articles'
import { footerlinks } from '@/app/types/footerlinks'

// header nav-links data
const headerData: HeaderItem[] = [
  { label: 'Our Story', href: '#About' },
  { label: 'Team', href: '#Team' },
  { label: 'FAQ', href: '#FAQ' },
  { label: 'Journey', href: '#Blog' },
  { label: 'Docs', href: '/documentation' },
]

// about data
const Aboutdata: aboutdata[] = [
  {
    heading: 'Our Story.',
    imgSrc: '/images/aboutus/imgOne.svg',
    paragraph:
      'Started by Dhana Siddharth Selvam in a 100 sq.ft. space in Koduvai back in 2019, Right Angle Solutions has grown into a team of 180+ professionals serving 250+ clients across 30+ countries.',
    link: 'Learn more',
  },
  {
    heading: 'What We Do.',
    imgSrc: '/images/aboutus/imgTwo.svg',
    paragraph:
      'We build CRM tools on spreadsheets, ERP systems as an official Odoo Ready partner, data and inventory management apps, Google Workspace solutions, and Android/iOS apps.',
    link: 'Learn more',
  },
  {
    heading: 'Our Approach.',
    imgSrc: '/images/aboutus/imgThree.svg',
    paragraph:
      'Every engagement starts with understanding your operations, then we design custom, no-code/low-code and cloud solutions - backed by a 24/7 helpdesk and transparent communication.',
    link: 'Learn more',
  },
]

// work-data
const WorkData: workdata[] = [
  {
    profession: 'Founder & CEO',
    name: 'Dhana Siddharth Selvam',
    imgSrc: '/images/wework/avatar.svg',
  },
  {
    profession: 'Official Odoo Ready Partner Team',
    name: 'ERP & Business Solutions',
    imgSrc: '/images/wework/avatar3.svg',
  },
  {
    profession: 'Android & iOS Team',
    name: 'App Development',
    imgSrc: '/images/wework/avatar4.svg',
  },
  {
    profession: 'No-Code/Low-Code Team',
    name: 'Data Management',
    imgSrc: '/images/wework/avatar.svg',
  },
  {
    profession: '24/7 Helpdesk Team',
    name: 'Customer Support',
    imgSrc: '/images/wework/avatar3.svg',
  },
  {
    profession: 'Workspace & AppSheet Team',
    name: 'Cloud & Google Workspace',
    imgSrc: '/images/wework/avatar4.svg',
  },
]

// featured data
const FeaturedData: featureddata[] = [
  {
    heading: 'Enhancing child health through targeted vaccination programs.',
    imgSrc: '/images/featured/feat1.jpg',
  },
  {
    heading:
      'QR-based inventory and asset tracking across manufacturing, retail and logistics.',
    imgSrc: '/images/featured/feat2.jpg',
  },
  {
    heading: 'Enhancing child health through targeted vaccination programs.',
    imgSrc: '/images/featured/feat1.jpg',
  },
  {
    heading:
      'QR-based inventory and asset tracking across manufacturing, retail and logistics.',
    imgSrc: '/images/featured/feat2.jpg',
  },
]

// testimonial data
const TestimonialsData: testimonials[] = [
  {
    name: 'Anna Miller',
    profession: 'Client',
    comment:
      'She packed her seven versalia, put her initial into the belt and made herself on the way. When she reached the first hills of the Italic Mountains.',
    imgSrc: '/images/testimonial/user1.svg',
    rating: 4,
  },
  {
    name: 'Sushant Gupta',
    profession: 'Client',
    comment:
      'The Big Oxmox advised her not to do so, because there were thousands of bad Commas, devious Semikoli, but the Little Blind Text didn’t listen.',
    imgSrc: '/images/testimonial/user2.svg',
    rating: 4,
  },
  {
    name: 'John Smith',
    profession: 'Client',
    comment:
      'The Big Oxmox advised her not to do so, because there were thousands of bad Commas, devious Semikoli, but the Little Blind Text didn’t listen.',
    imgSrc: '/images/testimonial/user3.svg',
    rating: 4,
  },
  {
    name: 'Gracy Woods',
    profession: 'Client',
    comment:
      'She packed her seven versalia, put her initial into the belt and made herself on the way. When she reached the first hills of the Italic Mountains.',
    imgSrc: '/images/testimonial/user1.svg',
    rating: 4,
  },
  {
    name: 'Anna Miller',
    profession: 'Client',
    comment:
      'She packed her seven versalia, put her initial into the belt and made herself on the way. When she reached the first hills of the Italic Mountains.',
    imgSrc: '/images/testimonial/user2.svg',
    rating: 4,
  },
  {
    name: 'Sushant Gupta',
    profession: 'Client',
    comment:
      'The Big Oxmox advised her not to do so, because there were thousands of bad Commas, devious Semikoli, but the Little Blind Text didn’t listen.',
    imgSrc: '/images/testimonial/user3.svg',
    rating: 4,
  },
]

// artical data
const ArticlesData: articles[] = [
  {
    time: '2 min',
    heading: 'Where it all began:',
    heading2: 'a 100 sq.ft. space in Koduvai',
    name: '2019',
    date: 'Founded by Dhana Siddharth Selvam with 3 graduates',
    imgSrc: '/images/articles/article.png',
  },
  {
    time: '2 min',
    heading: 'Venturing into',
    heading2: 'Data Management Services',
    name: '2021',
    date: 'Team grows to 15 members',
    imgSrc: '/images/articles/article2.png',
  },
  {
    time: '2 min',
    heading: 'Launching App',
    heading2: 'Development for Android & iOS',
    name: '2023',
    date: 'Team grows to 149 employees',
    imgSrc: '/images/articles/article3.png',
  },
  {
    time: '3 min',
    heading: 'Our first office building,',
    heading2: '250+ clients in 30+ countries',
    name: '2024',
    date: 'Team grows to 180+ professionals',
    imgSrc: '/images/articles/article.png',
  },
  {
    time: '2 min',
    heading: 'Now an official',
    heading2: 'Odoo Ready Partner',
    name: '2025',
    date: 'Odoo & Cloud Database certifications',
    imgSrc: '/images/articles/article2.png',
  },
  {
    time: '2 min',
    heading: 'Broadening into',
    heading2: 'Customer Support Services',
    name: '2022',
    date: 'Team grows to 61 members',
    imgSrc: '/images/articles/article3.png',
  },
]

// footer links data
const FooterLinksData: footerlinks[] = [
  {
    section: 'Menu',
    links: [
      { label: 'Our Story', href: '#About' },
      { label: 'Team', href: '#Team' },
      { label: 'FAQ', href: '#FAQ' },
      { label: 'Journey', href: '#Blog' },
    ],
  },
  {
    section: 'Services',
    links: [
      { label: 'CRM & Spreadsheets', href: '#About' },
      { label: 'ERP & Odoo Solutions', href: '#About' },
      { label: 'Data & Inventory', href: '#About' },
      { label: 'Google Workspace', href: '#About' },
    ],
  },
  {
    section: 'India Office',
    links: [
      {
        label: 'Velliyampalayam, Koduvai, Tiruppur - 638660',
        href: '#',
      },
      { label: '+91 8438943229', href: 'tel:+918438943229' },
      { label: 'info@rightangle.dev', href: 'mailto:info@rightangle.dev' },
    ],
  },
  {
    section: 'USA Office',
    links: [
      {
        label: '2003 N Fall Harvest Dr, Mechanicsburg, PA 17055',
        href: '#',
      },
      { label: '+1 (717) 502-2908', href: 'tel:+17175022908' },
      { label: 'usa@rightangle.dev', href: 'mailto:usa@rightangle.dev' },
    ],
  },
]

export const GET = () => {
  return NextResponse.json({
    headerData,
    Aboutdata,
    WorkData,
    FeaturedData,
    TestimonialsData,
    ArticlesData,
    FooterLinksData,
  })
}
