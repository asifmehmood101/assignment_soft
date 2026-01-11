'use client'

import Image from 'next/image'

export default function OutcomeSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center md:gap-8 lg:grid-cols-[1fr_2.5fr]">
          {/* LEFT — TEXT */}
          <div className="order-2 lg:order-1 text-center lg:text-left w-full max-w-full lg:max-w-[394px] mx-auto lg:mx-0">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-black mb-2 italic font-semibold">
              Outcome
            </h2>

            <h3 className="mb-2 text-lg sm:text-xl md:text-2xl lg:text-3xl text-black">
              Vela: Customizable Watersport Forecast App
            </h3>

            <p className="text-sm sm:text-base md:text-lg text-black leading-relaxed">
              Watersport enthusiasts struggle to find reliable, activity-specific
              forecasts. Existing apps are cluttered with generic weather data,
              forcing users to check multiple sources and piece together the
              information they need, which creates frustration and can compromise
              safety.
            </p>
          </div>

          {/* RIGHT — SINGLE IMAGE */}
          <div className="order-1 lg:order-2 w-full">
            <div className="relative mx-auto w-full max-w-3xl aspect-[16/10]">
              <Image
                src="/outcome-phones.png"
                alt="Vela app screens"
                fill
                className="object-contain"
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
