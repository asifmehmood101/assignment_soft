'use client';

export default function Problem() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-black text-center mb-5 italic font-semibold">
          Problem
        </h2>

        {/* Paragraph */}
        <p className="text-sm sm:text-base md:text-lg text-black text-center leading-relaxed">
          Watersport enthusiasts struggle to find reliable, activity-specific forecasts. Existing apps are cluttered with generic weather data, forcing users to check multiple sources and piece together the information they need, which creates frustration and can compromise safety.
        </p>
      </div>
    </section>
  );
}

