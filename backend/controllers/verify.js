

import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const verify = async (token, email) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailConfigurations = {
      from: process.env.EMAIL,
      to: email,
      subject: "Email Verification",
      text: `Please verify your email using this token: ${token}`,
    };

    const info = await transporter.sendMail(mailConfigurations);

    console.log("Email sent successfully:", info.response);

    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};