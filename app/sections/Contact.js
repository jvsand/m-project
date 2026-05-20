export default function Contact() {
  return (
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
    </section>);
}

// 'use client'
// import { useState } from 'react'

// export default function Contact() {
//   const [status, setStatus] = useState('')

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setStatus('Sending...')

//     const form = new FormData(e.target)
//     const data = {
//       name: form.get('name'),
//       email: form.get('email'),
//       message: form.get('message')
//     }

//     const res = await fetch('/api/contact', {
//       method: 'POST',
//       body: JSON.stringify(data)
//     })

//     if (res.ok) setStatus('Sent!')
//     else setStatus('Error')
//   }

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Contact</h1>
//       <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//         <input name="name" placeholder="Name" className="border p-2" required />
//         <input name="email" type="email" placeholder="Email" className="border p-2" required />
//         <textarea name="message" placeholder="Message" className="border p-2" required />
//         <button className="bg-black text-white p-2 rounded">Send</button>
//       </form>
//       <p className="mt-2">{status}</p>
//     </div>
//   )
// }
