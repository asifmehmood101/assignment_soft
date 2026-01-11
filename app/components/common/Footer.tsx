'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-700 text-sm md:text-base">
          Loreine Noble © {currentYear}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

