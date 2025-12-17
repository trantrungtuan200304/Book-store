import nodemailer from 'nodemailer';

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export const sendEmailVerification = async (
    email: string,
    token: string,
    lastName: string
) => {
    const verificationLink = `${process.env.CLIENT_URL}/api/auth/verify/${token}`;

  await transporter.sendMail({
    from: 'Book Store',
    to: email,
    subject: "Xác minh tài khoản của bạn",
    html: `
            Xin chào **${lastName}**,
            <br><br>
            Cảm ơn bạn đã đăng ký. Vui lòng click vào link sau để xác minh tài khoản:
            <br>
            <a href="${verificationLink}">${verificationLink}</a>
            <br><br>
            Link này sẽ hết hạn sau **24 giờ**.
        `,
  });
}