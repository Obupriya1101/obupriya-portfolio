import { Router } from 'express';
import nodemailer from 'nodemailer';
import { insertMessage } from '../db.js';

const router = Router();

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'obupriya1101@gmail.com';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildTransporter() {
  // Works with Gmail SMTP (using an App Password) or any SMTP provider
  // (SendGrid, Mailgun, Resend, etc.) — just set the env vars in .env
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

router.post('/', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email and message are all required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  try {
    // 1. Always save the message to the SQL database first, so nothing is lost
    //    even if the email step fails (e.g. SMTP not configured yet).
    insertMessage({ name: name.trim(), email: email.trim(), message: message.trim() });
  } catch (err) {
    console.error('DB insert failed:', err);
    return res.status(500).json({ error: 'Could not save your message. Please try again.' });
  }

  // 2. Try to email the message. If SMTP isn't configured yet, don't fail the
  //    request — the message is already safely stored in the database.
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = buildTransporter();
      await transporter.sendMail({
        from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
        to: CONTACT_TO_EMAIL,
        replyTo: email.trim(),
        subject: `New portfolio message from ${name.trim()}`,
        text: `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`,
        html: `
          <p><strong>From:</strong> ${name.trim()} (${email.trim()})</p>
          <p><strong>Message:</strong></p>
          <p>${message.trim().replace(/\n/g, '<br>')}</p>
        `
      });
    } catch (err) {
      console.error('Email send failed (message was still saved to the database):', err);
      // Message is safe in the DB — still return success to the visitor.
    }
  } else {
    console.warn('SMTP not configured — message saved to database only. See server/.env.example');
  }

  return res.status(200).json({ ok: true });
});

export default router;
