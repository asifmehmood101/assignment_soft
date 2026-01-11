'use client';
import Link from "next/link";

export default function PrototypeSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* CENTER CONTENT */}
        <div className="flex flex-col items-center gap-9 text-center justify-center">

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl text-black italic font-semibold">
            <span className="block">Explore the Interactive</span>
            <span className="block">Prototype</span>
          </h2>

          {/* Paragraph */}
          <p className="max-w-2xl text-sm sm:text-base md:text-lg text-black leading-relaxed">
            Get a closer look at the user flow, layout decisions, and refined interactions.
            Click below to open the full Figma prototype and experience the design as intended.
          </p>

          {/* Button */}
          <Link
            href="#"
            className="inline-block rounded-full border-2 border-black bg-white px-8 py-4 text-base md:px-12 md:py-5 md:text-lg lg:text-xl text-black transition-colors duration-300 hover:bg-black hover:text-white"
          >
            View The Live Prototype
          </Link>

        </div>
      </div>
    </section>
  );
}
