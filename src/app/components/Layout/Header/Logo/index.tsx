import Image from 'next/image'
import Link from 'next/link'

const Logo: React.FC = () => {
  return (
    <Link href='/' className='flex items-center'>
      <Image
        src='/images/logo/logo.png'
        alt='Right Angle Solutions'
        width={1873}
        height={561}
        className='h-10 w-auto'
        priority
      />
    </Link>
  )
}

export default Logo
