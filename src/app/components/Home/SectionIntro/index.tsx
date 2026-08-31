import Image from 'next/image'

interface SectionIntroProps {
  icon: string
  eyebrow: string
  heading: string
  paragraph: string
}

const SectionIntro = ({ icon, eyebrow, heading, paragraph }: SectionIntroProps) => {
  return (
    <section>
      <div className='container mx-auto max-w-3xl px-4 text-center'>
        <Image src={icon} alt={eyebrow} width={72} height={72} className='mx-auto mb-6' />
        <p className='text-primary text-xl font-normal tracking-widest uppercase'>{eyebrow}</p>
        <h2 className='pb-8'>{heading}</h2>
        <p className='text-lg font-normal text-black/70'>{paragraph}</p>
      </div>
    </section>
  )
}

export default SectionIntro
