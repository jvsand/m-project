'use client'
export default function Product1Page() {
  const sections = [
    {
      title: 'Crafted for Everyday Use',
      text: 'Product 1 is designed to balance simplicity and performance. Its clean silhouette and durable materials make it suitable for both casual and professional environments.',
      image: '/PCB_temp.jpg',
    },
    {
      title: 'Minimal Yet Powerful',
      text: 'Inspired by modern industrial aesthetics, the design emphasizes clarity, texture, and usability while maintaining a premium atmosphere.',
      image: '/sch_temp.png',
    },
    {
      title: 'Built Around Experience',
      text: 'Every detail was carefully refined to create a smooth and memorable experience from the very first interaction.',
      image: '/audiorack_temp.jpg',
    },
  ]

  return (
    <main className="bg-white text-gray-900 min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative px-6 md:px-16 py-24 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-4">
            Product Series
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Product 1
          </h1>

          <p className="max-w-2xl text-lg text-gray-600 leading-relaxed">
            A refined product page with staggered imagery and storytelling sections.
            Designed to create depth, rhythm, and a premium presentation.
          </p>
        </div>
      </section>

      {/* Zigzag Sections */}
      <section className="py-24 px-6 md:px-16">
        <div className="max-w-6xl mx-auto space-y-32">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              {/* Image */}
              <div className="relative">
                <div
                  className={`overflow-hidden rounded-[2rem] shadow-2xl ${
                    index % 2 === 0
                      ? 'md:translate-y-10'
                      : 'md:-translate-y-10'
                  } transition-transform duration-500`}
                >
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-[420px] object-cover"
                  />
                </div>

                <div className="absolute -z-10 inset-0 bg-gray-100 rounded-[2rem] translate-x-6 translate-y-6" />
              </div>

              {/* Text */}
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight">
                  {section.title}
                </h2>

                <p className="text-gray-600 leading-relaxed text-lg">
                  {section.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 md:px-16 pb-24">
        <div className="max-w-5xl mx-auto rounded-[2rem] bg-black text-white p-12 md:p-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Discover the Details
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Continue exploring the craftsmanship, materials, and philosophy behind Product 1.
          </p>

          <button className="bg-white text-black px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform">
            Learn More
          </button>
        </div>
      </section>
    </main>
  )
}
