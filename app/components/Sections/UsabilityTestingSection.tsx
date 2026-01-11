'use client'

import UsabilityCard from '../common/UsabilityCard'
import { quotes } from '@/app/utils/constant'

export default function UsabilityTestingSection() {


  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <h2 className="mb-6 md:mb-8 text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-black italic">
          Usability Testing & Feedback
        </h2>

        {/* Intro */}
        <p className="mb-12 md:mb-13  text-center text-sm sm:text-base md:text-lg leading-relaxed text-black font-normal">
          I conducted usability testing with five participants—four unmoderated and one moderated.
          While users successfully completed all tasks, their feedback revealed issues like
          cluttered screens and unclear navigation. These insights guided refinements to
          streamline the layout and highlight key information.
        </p>

        {/* Cards */}
        <div className="relative flex flex-col items-center justify-center gap-6 md:flex-row md:gap-0 md:px-8 lg:px-12">
          {quotes.map((quote, index) => (
            <UsabilityCard
              key={index}
              text={quote.text}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
