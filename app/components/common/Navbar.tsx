'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 md:top-9 left-0 right-0 text-white z-50 bg-black py-4 md:py-0 md:bg-transparent">
      <div className="max-w-6xl mx-auto px-4 bg-black md:rounded-20">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-normal text-lg px-3.5 py-1.5 rounded-[14px] bg-white text-black"
          >
            Loreine Noble
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="#about"
              className="hover:text-gray-300 transition-colors"
            >
              About me
            </Link>
            <Link
              href="#resume"
              className="px-6 py-2 rounded-[14px] border border-white hover:bg-white hover:text-black transition-colors"
            >
              Resume
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700">
            <Link
              href="#about"
              className="block px-4 py-2 hover:bg-gray-900 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About me
            </Link>
            <Link
              href="#resume"
              className="block px-4 py-2 hover:bg-gray-900 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Resume
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
