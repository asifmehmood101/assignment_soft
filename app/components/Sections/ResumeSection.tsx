'use client';

export default function ResumeSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black rounded-[14px] p-8 md:p-12 lg:p-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8">
            {/* Left Side - Title */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl text-white italic font-semibold">
              Resume/Hoja de vida
            </h2>

            {/* Right Side - Download Button */}
            <button className="px-8 md:px-12 py-4 md:py-5 bg-transparent border-2 border-white rounded-full font-serif text-base md:text-lg lg:text-xl text-white hover:bg-white hover:text-black transition-colors duration-300 whitespace-nowrap">
              Download
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

