import SectionIntro from '@/app/components/Home/SectionIntro'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Approach | Right Angle Solutions',
}

export default function Page() {
  return (
    <main className='pt-10'>
      <SectionIntro
        icon='/images/aboutus/imgThree.svg'
        eyebrow='Our Approach'
        heading='Less a project delivery model, more a partnership.'
        paragraph="Every engagement starts the same way: we sit down with your team and map out how the operation actually runs today, not how the org chart says it should. Only once we understand the real workflow do we start designing a solution, and we lean toward no-code and low-code tools wherever they get the job done, because simpler systems are easier for your team to maintain long after we've moved on. Where custom development is genuinely needed, we build cloud-native from day one so the solution scales with you instead of becoming next year's bottleneck. We stay hands-on after launch too, backed by a 24/7 helpdesk that treats a support ticket the same way we treat a new project. Communication stays transparent throughout - you'll always know what we're building, why we're building it that way, and what's coming next. It's less a project delivery model and more a long-term partnership."
      />
    </main>
  )
}
