'use client'

import Image from 'next/image'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

export default function HeroPage() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('what-we-do')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <section
        id='hero'
        className='relative min-h-[95vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-0'
      >
        {/* Background Image */}
        <div className='absolute inset-0 z-0 pb-16 md:pb-24'>
          <Image
            src='/img/tailfin.jpg'
            alt='Sperm whale tail diving into ocean, symbolizing deep software solutions'
            fill
            priority
            className='object-cover'
            sizes='100vw'
          />
          {/* Dark Overlay */}
          <div className='absolute inset-0 bg-[#001F3F] opacity-20'></div>
        </div>
        <Image
          src='/img/bg-logo-removebg-preview.png'
          alt='Sperm whale tail diving into ocean, symbolizing deep software solutions'
          width={48}
          height={48}
          priority
          className='object-cover h-16 w-16 absolute top-8 left-8 transition-opacity duration-300'
        />

        {/* Wave Transition at Bottom of Section */}
        <div className='absolute bottom-0 left-0 right-0 z-10 pointer-events-none'>
          <svg
            className='w-full h-16 md:h-24 block'
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 64 1440 160'
            preserveAspectRatio='none'
          >
            <defs>
              <clipPath id='waveClip'>
                <rect x='0' y='64' width='1440' height='160' />
              </clipPath>
            </defs>
            <g clipPath='url(#waveClip)'>
              <path
                fill='#ffffff'
                d='M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'
              >
                <animate
                  attributeName='d'
                  dur='4s'
                  repeatCount='indefinite'
                  values='M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                  M0,128L48,133.3C96,139,192,149,288,154.7C384,160,480,160,576,138.7C672,117,768,75,864,80C960,85,1056,139,1152,149.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                  M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'
                />
              </path>
            </g>
          </svg>
        </div>

        {/* Content Container */}
        <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center leading-0'>
          <div className='max-w-4xl mx-auto leading-0'>
            {/* Main Headline */}
            <h1 className='text-4xl font-museo-moderno sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6'>
              <span className='text-outline-transparent leading-0'>
                Deep-Dive Software
              </span>{' '}
              <br />
              <span className='text-outline-navy text-5xl leading-0'>for</span>
              <br />
              <span className='font-museo-moderno-bold leading-0'>
                Ambitious Businesses
              </span>
            </h1>

            {/* Subheadline */}
            <p className='text-lg sm:text-xl md:text-2xl text-white/90 mb-6 leading-relaxed max-w-3xl mx-auto'>
              From MVP to full-scale product: We turn your ideas into
              intelligent, scalable web and mobile software that drives real
              growth.
            </p>

            {/* Tagline */}
            {/* <p className='text-base sm:text-lg md:text-xl text-white/80 italic mb-10 flex items-center justify-center gap-2 flex-wrap'>
              <svg
                className='w-6 h-6 md:w-8 md:h-8 text-[#007BFF] flex-shrink-0'
                fill='currentColor'
                viewBox='0 0 24 24'
                aria-hidden='true'
              > */}
            {/* Simple whale shape */}
            {/* <ellipse cx='12' cy='12' rx='8' ry='5' />
                <ellipse cx='6' cy='12' rx='3' ry='4' />
                <circle cx='9' cy='11' r='1' fill='white' opacity='0.9' />
                <path
                  d='M18 10 Q20 9 20 11 Q20 13 18 12'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  fill='none'
                  strokeLinecap='round'
                />
              </svg>
              <span>
                Like the sperm whale – intelligent, adaptable, and built for the
                depths.
              </span>
            </p> */}

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center mb-16'>
              <a
                href='#contact'
                className='w-full sm:w-auto px-8 py-4 bg-[#007BFF] text-white font-semibold rounded-lg shadow-lg hover:bg-[#0056b3] transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:ring-offset-2 focus:ring-offset-[#001F3F]'
              >
                Book Free Discovery Call
              </a>
              <a
                href='#what-we-do'
                className='w-full sm:w-auto px-8 py-4 border-2 border-[#007BFF] text-[#007BFF] font-semibold rounded-lg bg-transparent hover:bg-[#007BFF] hover:text-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:ring-offset-2 focus:ring-offset-[#001F3F]'
              >
                See Our Process
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToNext}
          className='absolute bottom-24 md:bottom-32 left-1/2 transform -translate-x-1/2 z-20 animate-bounce focus:outline-none focus:ring-2 focus:ring-[#007BFF] rounded-full p-2'
          aria-label='Scroll to next section'
        >
          <ChevronDownIcon className='w-8 h-8 md:w-10 md:h-10 text-white' />
        </button>
      </section>

      {/* Placeholder for "What We Do" section */}
      <section id='what-we-do' className='min-h-screen bg-white py-20'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-4xl font-bold text-[#001F3F] text-center mb-12'>
            What We Do
          </h2>
          <p className='text-center text-gray-600'>
            Services overview section will go here...
          </p>
        </div>
      </section>
    </>
  )
}
