import { NextResponse } from 'next/server'

import { HeaderItem } from '@/app/types/menu'
import { aboutdata } from '@/app/types/aboutdata'
import { workdata } from '@/app/types/workdata'
import { featureddata } from '@/app/types/featureddata'
import { testimonials } from '@/app/types/testimonials'
import { journeyMilestone } from '@/app/types/journey'
import { footerlinks } from '@/app/types/footerlinks'
import { clientlogo } from '@/app/types/clients'

// header nav-links data
const headerData: HeaderItem[] = [
  { label: 'Our Story', href: '/#About' },
  { label: 'Team', href: '/#Team' },
  { label: 'FAQ', href: '/#FAQ' },
  { label: 'Journey', href: '/our-story#Journey' },
]

// about data
const Aboutdata: aboutdata[] = [
  {
    heading: 'Our Story.',
    imgSrc: '/images/aboutus/imgOne.svg',
    paragraph:
      'Started by Dhana Siddharth Selvam in a 100 sq.ft. space in Koduvai back in 2019, Right Angle Solutions has grown into a team of 180+ professionals serving 250+ clients across 30+ countries.',
    link: 'Learn more',
    href: '/our-story',
  },
  {
    heading: 'What We Do.',
    imgSrc: '/images/aboutus/imgTwo.svg',
    paragraph:
      'We build CRM tools on spreadsheets, ERP systems as an official Odoo Ready partner, data and inventory management apps, Google Workspace solutions, and Android/iOS apps.',
    link: 'Learn more',
    href: '/what-we-do',
  },
  {
    heading: 'Our Approach.',
    imgSrc: '/images/aboutus/imgThree.svg',
    paragraph:
      'Every engagement starts with understanding your operations, then we design custom, no-code/low-code and cloud solutions - backed by a 24/7 helpdesk and transparent communication.',
    link: 'Learn more',
    href: '/our-approach',
  },
]

// client logos
const ClientsData: clientlogo[] = [
  { name: 'ComparePower', logo: '/images/clients/image1.png' },
  { name: 'Gambhirs', logo: '/images/clients/image2.png' },
  { name: 'Just Casuals', logo: '/images/clients/image214.png' },
  { name: 'Why Institute', logo: '/images/clients/image3.png' },
  { name: 'Terre des Hommes', logo: '/images/clients/image354.png' },
  { name: 'Bull', logo: '/images/clients/image36.png' },
  { name: '', logo: '/images/clients/image4.png' },
  { name: 'Dam Easy Flood Barriers', logo: '/images/clients/image5.png' },
  { name: 'New Incentives', logo: '/images/clients/image54.png' },
  { name: 'GoGo', logo: '/images/clients/image56.png' },
  { name: 'Half Machine', logo: '/images/clients/image56321.png' },
  { name: 'Med Learnity', logo: '/images/clients/image6.png' },
  { name: 'VersaPile', logo: '/images/clients/image7.png' },
  { name: 'Business English Academy', logo: '/images/clients/image78.png' },
  { name: 'CID Super Decor', logo: '/images/clients/image8.png' },
  { name: '', logo: '/images/clients/image9.png' },
  { name: '', logo: '/images/clients/image986.png' },
  { name: 'Lively', logo: '/images/clients/lively.png' },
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

// journey milestones
const JourneyData: journeyMilestone[] = [
  {
    year: '2019',
    description:
      'Dhana Siddharth Selvam started Right Angle Solutions in a 100 sq.ft. space in the quaint village of Koduvai. With just three fresh graduates on the team, we embarked on a journey with a clear mission: "Innovate to create impactful solutions for businesses and individuals." Our initial focus was on providing macro services, laying a strong foundation for our future endeavors.',
  },
  {
    year: '2020',
    description:
      "Our team grew to four dedicated professionals. We expanded our service offerings to include Web Application Development, embracing the digital landscape and delivering innovative solutions to meet our clients' evolving needs.",
    image: '/images/journey/2020.gif',
  },
  {
    year: '2021',
    description:
      'By 2021, our team had expanded to 15 talented individuals. This year marked a significant milestone as we ventured into Data Management Services.',
    image: '/images/journey/2021.gif',
  },
  {
    year: '2022',
    description:
      'Our team saw remarkable growth in 2022, reaching 61 members. We broadened our service portfolio to include customer support, ensuring that our clients received top-notch assistance and care.',
    image: '/images/journey/2022.gif',
  },
  {
    year: '2023',
    description:
      'In 2023, our team grew to 149 employees, and we introduced App Development Services for both Android and iOS platforms.',
    image: '/images/journey/2023.gif',
  },
  {
    year: '2024',
    description:
      '2024 was a landmark year for us as we celebrated the completion of our very first IT company building. Our team has now grown to over 180 professionals, and we proudly serve more than 250 clients across 30+ countries. This achievement marks our commitment to growth, innovation, and delivering exceptional solutions on a global scale.',
    image: '/images/journey/2024.png',
  },
  {
    year: '2025',
    description:
      'In 2025, we strengthened our technical expertise with industry-recognized certifications in Odoo and Cloud Database Engineering. Alongside delivering scalable solutions, we invested in talent development through internships and campus hiring, recruiting multiple candidates from three well-reputed colleges. This year marked a significant milestone in strengthening our commitment to quality and future-ready expertise.',
    image: '/images/journey/2025.png',
  },
]

// footer links data
const FooterLinksData: footerlinks[] = [
  {
    section: 'Menu',
    links: [
      { label: 'Our Story', href: '/#About' },
      { label: 'Team', href: '/#Team' },
      { label: 'FAQ', href: '/#FAQ' },
      { label: 'Journey', href: '/our-story#Journey' },
    ],
  },
  {
    section: 'Services',
    links: [
      { label: 'CRM & Spreadsheets', href: '/#About' },
      { label: 'ERP & Odoo Solutions', href: '/#About' },
      { label: 'Data & Inventory', href: '/#About' },
      { label: 'Google Workspace', href: '/#About' },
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
    ClientsData,
    WorkData,
    FeaturedData,
    TestimonialsData,
    JourneyData,
    FooterLinksData,
  })
}
