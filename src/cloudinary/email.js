const nodemailer = require("nodemailer");

// Configura tu transporte SMTP (puede ser Gmail, Outlook, etc.)
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true para 465, false para otros
    auth: {
        user: process.env.EMAIL_USER, // tu correo
        pass: process.env.EMAIL_PASS  // tu contraseña o app password
    }
});

async function enviarCorreo({ para, asunto, texto, html }) {
    const mailOptions = {
        from: process.env.EMAIL_FROM || `"Tienda" <${process.env.EMAIL_USER}>`,
        to: para,
        subject: asunto,
        text: texto,
        html: html || `<p>${texto}</p>`
    };

    await transporter.sendMail(mailOptions);
}

module.exports = { enviarCorreo };
