import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

const requiredEnv = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "CONTACT_EMAIL"] as const

function getEnv() {
  const env = {
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT || "587",
    SMTP_SECURE: process.env.SMTP_SECURE === "true",
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    CONTACT_EMAIL: process.env.CONTACT_EMAIL,
  }
  const missing = requiredEnv.filter((key) => !env[key])
  return { env, missing }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, subject, message" },
        { status: 400 }
      )
    }

    const { env, missing } = getEnv()
    if (missing.length > 0) {
      console.error("Contact API: missing env vars:", missing.join(", "))
      return NextResponse.json(
        { error: "Email is not configured. Please try again later." },
        { status: 503 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: parseInt(env.SMTP_PORT!, 10),
      secure: env.SMTP_SECURE,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${env.SMTP_USER}>`,
      to: env.CONTACT_EMAIL,
      replyTo: email,
      subject: `[Contact] ${subject}`,
      text: [
        `From: ${name} <${email}>`,
        ``,
        subject,
        ``,
        message,
      ].join("\n"),
      html: [
        `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>`,
        `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>`,
        `<hr/>`,
        `<pre style="white-space: pre-wrap; font-family: inherit;">${escapeHtml(message)}</pre>`,
      ].join("\n"),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Contact API error:", err)
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    )
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}
