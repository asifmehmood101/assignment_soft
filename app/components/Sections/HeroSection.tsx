'use client'

import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center lg:grid-cols-[1fr_2.5fr]">

          {/* TEXT */}
          <div className="order-2 lg:order-1 text-center lg:text-left w-full max-w-full lg:max-w-[394px] mx-auto lg:mx-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black font-semibold italic">
              The Vela Project
            </h2>

            <p className="mt-2 sm:mt-6 max-w-md mx-auto lg:mx-0 text-sm sm:text-base md:text-lg text-black leading-relaxed">
              Vela is a watersport app that provides personalized forecasts tailored
              to each activity, helping users stay safe and enjoy the water.
              Designed during my UX bootcamp, it features a clean, customizable
              interface for both beginners and experienced athletes.
            </p>
          </div>

          {/* IMAGES */}
          <div className="order-1 lg:order-2 relative w-full">
            <div className="relative w-full aspect-[3/4] sm:aspect-[2/3] md:aspect-[3/4] lg:aspect-[5/5] min-h-[350px] sm:min-h-[450px] md:min-h-[550px] lg:min-h-[700px]">
              <Image
                src="/phones-hero.png"
                alt="Vela app screens - My Sports, Login, and Search"
                fill
                className="object-contain drop-shadow-2xl"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
