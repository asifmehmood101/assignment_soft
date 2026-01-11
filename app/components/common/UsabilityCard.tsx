'use client'

import Image from 'next/image'

type UsabilityCardProps = {
  text: string
  index: number
}

export default function UsabilityCard({ text, index }: UsabilityCardProps) {
  const positionStyles =
    index === 0
      ? 'md:-mr-8 lg:-mr-4 md:z-10'
      : index === 1
      ? 'md:z-20'
      : 'md:-ml-8 lg:-ml-4 md:z-10'

  return (
    <div
      className={`w-full border border-white md:w-[calc(33.333%-2rem)] lg:w-[calc(33.333%-3rem)] max-w-sm
      bg-black py-6 px-7 rounded-xl shadow-xl relative ${positionStyles}`}
    >

      <div className="mb-3 w-10 sm:w-12 md:w-14">
        <Image
          src="/quote.svg"
          alt="Quote icon"
          width={68}
          height={72}
          className="w-full h-auto"
        />
      </div>

      {/* Quote Text */}
      <p className="text-white text-sm sm:text-base leading-relaxed">
        {text}
      </p>
    </div>
  )
}
