import SectionIntro from '@/app/components/Home/SectionIntro'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What We Do | Right Angle Solutions',
}

export default function Page() {
  return (
    <main className='pt-10'>
      <SectionIntro
        icon='/images/aboutus/imgTwo.svg'
        eyebrow='What We Do'
        heading='Software that fits how your team already works.'
        paragraph="We're a team of engineers, consultants and product designers who build the software layer businesses actually run on. That means CRM tools built directly on top of spreadsheets your team already knows, so adoption doesn't require retraining anyone. As an official Odoo Ready partner, we implement and customize full ERP systems for companies that have outgrown spreadsheets entirely. We build data and inventory management apps that keep warehouses, stock counts and fulfillment in sync in real time. For teams living inside Google Workspace, we build custom solutions that plug directly into Docs, Sheets and Drive rather than forcing a switch to a separate platform. And when the work needs to live in someone's pocket, we ship native Android and iOS apps end to end. Whatever the tool, the goal is the same: software that fits how your team already works, not the other way around."
      />
    </main>
  )
}
