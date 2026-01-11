'use client'

export default function ReflectionsSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[10px] bg-black p-8">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-8 md:gap-12 lg:gap-16 items-center">

            {/* LEFT — TITLE */}
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif italic font-semibold text-white">
                Reflections
              </h2>
            </div>

            {/* RIGHT — PARAGRAPH */}
            <div>
              <p className="text-base md:text-lg font-serif text-white leading-relaxed">
                Vela was my first step into the world of UX, and it reshaped how I see design.
                I came in thinking the goal was to create something polished, but I quickly
                learned that real value comes from grounding every decision in user feedback.
                I discovered how important it is to step outside my own assumptions and really
                listen. What looked clear and elegant to me often felt cluttered or confusing
                to participants. Hearing their perspectives opened my eyes to improvements I
                wouldn’t have noticed on my own.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
