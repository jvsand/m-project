"use client"; // Next.js（App Router）で必要。Viteでは消してもOK

import { useEffect, useRef, useState } from "react";

const photos = [
  { src: "/about1.jpg", alt: "M-Project photo 1" },
  { src: "/about2.jpg", alt: "M-Project photo 2" },
  { src: "/about3.jpg", alt: "M-Project photo 3" },
];

function FadeInLeft({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // 一度表示したら監視を終了
        }
      },
      { threshold: 0.2 } // 20%見えたら開始
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div
        className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
          visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
        }`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen overflow-hidden border-t border-gray-200 px-8 py-32"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold mb-16">ABOUT</h2>

        <p className="text-lg leading-9 text-gray-700">
          M-Project is a custom Hi-Fi project focused on
          pure sound, craftsmanship, and individuality.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {photos.map((photo, i) => (
            <FadeInLeft key={photo.src} delay={i * 200}>
              <img
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/5] w-full object-cover"
              />
            </FadeInLeft>
          ))}
        </div>
      </div>
    </section>
  );
}
