const nodemailer = require('nodemailer');

const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587) })
  : null;

async function sendMail(to, subject, text) {
  if (!transport) {
    console.log(`[mail] to=${to} subject="${subject}"`);
    return;
  }
  await transport.sendMail({ from: process.env.MAIL_FROM, to, subject, text });
}

module.exports = { sendMail };
