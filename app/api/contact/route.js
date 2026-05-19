
import nodemailer from 'nodemailer'

export async function POST(req) {
  const body = await req.text()
  const { name, email, message } = JSON.parse(body)

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: process.env.MAIL_USER,
      subject: 'Contact Form',
      text: `Name: ${name}
Email: ${email}
Message: ${message}`,
    })

    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  } catch (e) {
    return new Response(JSON.stringify({ ok: false }), { status: 500 })
  }
}
