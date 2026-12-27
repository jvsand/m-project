"use client";

import { useEffect, useRef, useState } from "react";

const photos = [
  { src: "/concept1.jpg", alt: "M-Project concept 1" },
  { src: "/concept2.jpg", alt: "M-Project concept 2" },
];

function FadeInRight({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div
        className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
          visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
        }`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
}

export default function Concept() {
  return (
    <section
      id="concept"
      className="min-h-screen overflow-hidden border-t border-gray-200 px-8 py-32"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold mb-16">CONCEPT</h2>

        <p className="text-lg leading-9 text-gray-700">
          Every sound system should reflect the listener’s
          lifestyle, space, and emotion.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {photos.map((photo, i) => (
            <FadeInRight key={photo.src} delay={i * 200}>
              <img
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/3] w-full object-cover"
              />
            </FadeInRight>
          ))}
        </div>
      </div>
    </section>
  );
}
