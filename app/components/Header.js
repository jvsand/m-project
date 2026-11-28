"use client";

import Link from "next/link";
export default function Header() {
  return (
    <header className="w-full border-b border-gray-300 bg-white">

      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center">

        {/* Left Side */}
        <div className="flex items-center gap-6 shrink-0">

          {/* Catch Copy */}
          <Link
            href="/"
            className="
              text-4xl
              font-bold
              text-black
              tracking-tight
              whitespace-nowrap
            "
          >
            “Full Custom the Hi-Fi: M-Project.”
          </Link>

          {/* Logo */}
          <img
            src="/logo.png"
            alt="M-Project Logo"
            className="w-16 h-auto"
          />

        </div>

        {/* Space */}
        <div className="flex-1" />

        {/* Navigation */}
        <nav className="flex items-center gap-10 whitespace-nowrap">

          <Link 
            href="/#about"
            className="
              text-sm
              uppercase
              tracking-widest
              text-black
              hover:text-gray-500
              transition
            "
          >
            About us
          </Link>

          <Link
            href="/#concept"
            className="
              text-sm
              uppercase
              tracking-widest
              text-black
              hover:text-gray-500
              transition
            "
          >
            Concept
          </Link>

          <Link
            href="/#deliverable"
            className="
              text-sm
              uppercase
              tracking-widest
              text-black
              hover:text-gray-500
              transition
            "
          >
            Deliverable
          </Link>

          <Link
            href="/#contact"
            className="
              text-sm
              uppercase
              tracking-widest
              text-black
              hover:text-gray-500
              transition
            "
          >
            Contact
          </Link>

        </nav>
      </div>
    </header>
  );
}