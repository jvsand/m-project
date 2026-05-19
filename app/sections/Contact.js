
'use client'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Sending...')

    const form = new FormData(e.target)
    const data = {
      name: form.get('name'),
      email: form.get('email'),
      message: form.get('message')
    }

    const res = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data)
    })

    if (res.ok) setStatus('Sent!')
    else setStatus('Error')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Contact</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="name" placeholder="Name" className="border p-2" required />
        <input name="email" type="email" placeholder="Email" className="border p-2" required />
        <textarea name="message" placeholder="Message" className="border p-2" required />
        <button className="bg-black text-white p-2 rounded">Send</button>
      </form>
      <p className="mt-2">{status}</p>
    </div>
  )
}
