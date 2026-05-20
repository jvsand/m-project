
export default function Home() {
  return (
    <main className="bg-white text-black">

      {/* HERO */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-6">

        <h1 className="text-6xl font-bold tracking-tight mb-6">
          Full Custom the Hi-Fi
        </h1>

        <h2 className="text-5xl font-light mb-8">
          M-Project
        </h2>

        <p className="text-lg text-gray-600 tracking-wide">
          Crafted for pure sound.
        </p>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="min-h-screen border-t border-gray-200 px-8 py-32"
      >
        <div className="max-w-5xl mx-auto">

          <h2 className="text-5xl font-bold mb-16">
            ABOUT
          </h2>

          <p className="text-lg leading-9 text-gray-700">
            M-Project is a custom Hi-Fi project focused on
            pure sound, craftsmanship, and individuality.
          </p>

        </div>
      </section>

      {/* CONCEPT */}
      <section
        id="concept"
        className="min-h-screen border-t border-gray-200 px-8 py-32"
      >
        <div className="max-w-5xl mx-auto">

          <h2 className="text-5xl font-bold mb-16">
            CONCEPT
          </h2>

          <p className="text-lg leading-9 text-gray-700">
            Every sound system should reflect the listener’s
            lifestyle, space, and emotion.
          </p>

        </div>
      </section>

      {/* DELIVERABLE */}
      <section
        id="deliverable"
        className="min-h-screen border-t border-gray-200 px-8 py-32"
      >
        <div className="max-w-5xl mx-auto">

          <h2 className="text-5xl font-bold mb-16">
            DELIVERABLE
          </h2>

          <p className="text-lg leading-9 text-gray-700">
            We design and craft fully customized Hi-Fi
            environments for unique experiences.
          </p>

        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="min-h-screen border-t border-gray-200 px-8 py-32"
      >
        <div className="max-w-5xl mx-auto">

          <h2 className="text-5xl font-bold mb-16">
            CONTACT
          </h2>

          <p className="text-lg leading-9 text-gray-700">
            Feel free to contact us.
          </p>
          <form className="flex flex-col gap-6">

            {/* Name */}
            <input
              type="text"
              placeholder="Name"
              className="
          border border-gray-300
          px-4 py-3
          text-lg
          outline-none
          focus:border-black
        "
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              className="
          border border-gray-300
          px-4 py-3
          text-lg
          outline-none
          focus:border-black
        "
            />

            {/* Subject */}
            <input
              type="text"
              placeholder="Subject"
              className="
          border border-gray-300
          px-4 py-3
          text-lg
          outline-none
          focus:border-black
        "
            />

            {/* Message */}
            <textarea
              placeholder="Message"
              rows="8"
              className="
          border border-gray-300
          px-4 py-3
          text-lg
          outline-none
          focus:border-black
        "
            />

            {/* Button */}
            <button
              type="submit"
              className="
          bg-black
          text-white
          py-4
          text-lg
          hover:bg-gray-800
          transition
        "
            >
              Send
            </button>

          </form>

        </div>
      </section>

    </main>
  );
}