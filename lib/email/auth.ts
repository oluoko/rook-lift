"use server";

import { getResponsiveEmailTemplate } from "@/lib/email/mail";
import { resend } from "@/lib/email/resend";
import { emailStyles } from "@/lib/email/styles";

export async function sendAuthEmail({
  to,
  subject,
  meta,
}: {
  to: string;
  subject: string;
  meta: {
    description: string;
    link: string;
  };
}) {
  const emailContent = `
    <!-- Header Section -->
    <div style="${emailStyles.header}" class="header">
      <h1 style="${emailStyles.brand}" class="brand">Rook Lift</h1>
    </div>
    
    <!-- Content Section -->
    <div style="${emailStyles.content}" class="content">
      <h2 style="${emailStyles.title}" class="title">${subject}</h2>
      
      <p style="${emailStyles.description}" class="description">${
        meta.description
      }</p>
      
      <!-- Security Notice -->
      <div style="${emailStyles.securityNotice}">
        <p style="${emailStyles.securityText}">
          🔒 This is a secure authentication link that will expire for your safety.
        </p>
      </div>
      
      <!-- CTA Button -->
      <div style="${emailStyles.buttonContainer}">
        <a href="${meta.link}" style="${emailStyles.button}" class="button">
          Continue Authentication
        </a>
      </div>
      
      <!-- Alternative Link -->
      <hr style="${emailStyles.divider}">
      <div style="text-align: center; margin: 16px 0;" class="appleLinksGrey">
        <p style="font-size: 13px; color: #718096; margin: 0 0 8px 0;">
          Having trouble with the button? Copy and paste this link:
        </p>
        <p style="margin: 0; padding: 8px; background: #f8f9fa; border-radius: 4px;">
          <a href="${meta.link}" style="${emailStyles.linkText}">${
            meta.link
          }</a>
        </p>
      </div>
    </div>
    
    <!-- Footer Section -->
    <div style="${emailStyles.footer}" class="footer">
      <p style="${emailStyles.footerText}">
        This email was sent to ${to}<br>
        If you didn't request this, please ignore this email.
      </p>
      <p style="${emailStyles.footerText}; margin-top: 12px;">
        © ${new Date().getFullYear()} Rook Lift. All rights reserved.
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Rook Lift Authentication <auth@oluoko.dev>",
      to,
      subject: `Rook Lift - ${subject}`,
      html: await getResponsiveEmailTemplate(emailContent),
    });
    return { success: true };
  } catch (err) {
    console.error("Error sending auth email:", err);
    return { success: false };
  }
}

export async function sendAuthEmailOtp({
  to,
  subject,
  meta,
}: {
  to: string;
  subject: string;
  meta: {
    description: string;
    code: string;
    expiryMinutes?: number;
  };
}) {
  const expiryTime = meta.expiryMinutes || 10;

  const emailContent = `
    <!-- Header Section -->
    <div style="${emailStyles.header}" class="header">
      <h1 style="${emailStyles.brand}" class="brand">Rook Lift</h1>
    </div>
    
    <!-- Content Section -->
    <div style="${emailStyles.content}" class="content">
      <h2 style="${emailStyles.title}" class="title">${subject}</h2>
      
      <p style="${emailStyles.description}" class="description">${
        meta.description
      }</p>
      
      <!-- OTP Code Section -->
      <div style="${emailStyles.otpContainer}" class="otpContainer">
        <p style="${emailStyles.otpLabel}">Your Verification Code</p>
        <div style="${emailStyles.otpCode}" class="otpCode">${meta.code}</div>
      </div>
      
      <!-- Expiry Notice -->
      <div style="${emailStyles.expiryNotice}">
        <p style="${emailStyles.expiryText}">
          ⏱️ This code will expire in ${expiryTime} minutes for your security.
        </p>
      </div>
      
      <!-- Security Notice -->
      <div style="${emailStyles.securityNotice}">
        <p style="${emailStyles.securityText}">
          🔒 Never share this code with anyone. Rook Lift staff will never ask for your verification code.
        </p>
      </div>
      
      <!-- Instructions -->
      <hr style="${emailStyles.divider}">
      <div style="margin: 16px 0;">
        <p style="font-size: 15px; color: #4a5568; margin: 0 0 12px 0; font-weight: 500; text-align: center;">
          How to use this code:
        </p>
        <div style="font-size: 14px; color: #718096; text-align: left; max-width: 400px; margin: 0 auto;">
          <p style="margin: 8px 0;">1. Return to the Rook Lift sign-in page</p>
          <p style="margin: 8px 0;">2. Enter the verification code above</p>
          <p style="margin: 8px 0;">3. Complete your sign-in process</p>
        </div>
      </div>
    </div>
    
    <!-- Footer Section -->
    <div style="${emailStyles.footer}" class="footer">
      <p style="${emailStyles.footerText}">
        This email was sent to ${to}<br>
        If you didn't request this verification code, please ignore this email.
      </p>
      <p style="${emailStyles.footerText}; margin-top: 12px;">
        © ${new Date().getFullYear()} Rook Lift. All rights reserved.
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Rook Lift Authentication OTP <auth-OTP@oluoko.dev>",
      to,
      subject: `Rook Lift - ${subject}`,
      html: await getResponsiveEmailTemplate(emailContent),
    });
    return { success: true };
  } catch (err) {
    console.error("Error sending OTP email 'sendAuthEmailOtp' action:", err);
    return { success: false };
  }
}
