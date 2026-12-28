import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const MAX_LENGTH = { name: 100, email: 254, phone: 30, message: 5000 };

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const field = (key: keyof typeof MAX_LENGTH) => (typeof data?.[key] === "string" ? data[key].trim() : "");
    const name = field("name").replace(/\s+/g, " ");
    const email = field("email");
    const phone = field("phone");
    const message = field("message");

    if (!name || !email || !message) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
      return NextResponse.json({ message: "Invalid email address" }, { status: 400 });
    }
    if (name.length > MAX_LENGTH.name || email.length > MAX_LENGTH.email || phone.length > MAX_LENGTH.phone || message.length > MAX_LENGTH.message) {
      return NextResponse.json({ message: "Message is too long" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.gmail.com",
      port: Number(process.env.EMAIL_PORT || 465),
      secure: process.env.EMAIL_SECURE !== "false",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: { name, address: process.env.EMAIL_USER || "" },
      replyTo: { name, address: email }, // so Reply goes to the visitor, not back to this mailbox
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: `New Contact Request from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "(not provided)"}\n\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Phone:</strong> ${escapeHtml(phone) || "(not provided)"}</p><p><strong>Message:</strong><br />${escapeHtml(message).replaceAll("\n", "<br />")}</p>`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Email sent" }, { status: 200 });
  } catch (error) {
    console.error("send-mail error", error);
    return NextResponse.json({ message: "Email send failed" }, { status: 500 });
  }
}
