"use server";

import {
  getResponsiveEmailTemplate,
  getUniqueAdminEmails,
} from "@/lib/email/mail";
import { emailStyles } from "@/lib/email/styles";
import { resend } from "@/lib/email/resend";

export async function sendContactUsEmail({
  contactData,
}: {
  contactData: {
    firstName: string;
    lastName: string;
    email: string;
    message: string;
  };
}) {
  const { firstName, lastName, email, message } = contactData;

  const adminRecipients = await getUniqueAdminEmails();

  if (adminRecipients.length === 0) {
    console.error("No admin emails configured");
    return { success: false, error: "No recipients configured" };
  }

  const emailContent = `
    <!-- Header Section -->
    <div style="${emailStyles.header}" class="header">
      <h1 style="${emailStyles.brand}" class="brand">Rook Lift</h1>
    </div>
    
    <!-- Content Section -->
    <div style="${emailStyles.content}" class="content">
      <h2 style="${
        emailStyles.title
      }" class="title">New Contact Form Submission</h2>
      
      <p style="${emailStyles.description}" class="description">
        You have received a new message through the contact form on your website.
      </p>
      
      <!-- Contact Details -->
      <div style="margin: 24px 0;">
        <h3 style="color: #303232; font-size: 16px; margin: 0 0 12px 0;">Contact Information:</h3>
        <div style="font-size: 14px; color: #4a5568; line-height: 1.6;">
          <p style="margin: 6px 0;"><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${email}</p>
          <p style="margin: 6px 0;"><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        </div>
      </div>
      
      <!-- Message -->
      <div style="margin: 24px 0;">
        <h3 style="color: #303232; font-size: 16px; margin: 0 0 12px 0;">Message:</h3>
        <div style="${emailStyles.messageBox}">
          <p style="${emailStyles.messageText}">${message}</p>
        </div>
      </div>
      
      <!-- Quick Actions -->
      <div style="${emailStyles.buttonContainer}">
        <a href="mailto:${email}?subject=Re: Your inquiry to Rook Lift" style="${
          emailStyles.button
        }" class="button">
          Reply to ${firstName}
        </a>
      </div>
    </div>
    
    <!-- Footer Section -->
    <div style="${emailStyles.footer}" class="footer">
      <p style="${emailStyles.footerText}">
        This email was automatically generated from your contact form.<br>
        You can reply directly to this email to respond to ${firstName}.
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Rook Lift Contact <contact@oluoko.dev>",
      to: adminRecipients,
      replyTo: email,
      subject: `New Contact Form Submission - ${firstName} ${lastName}`,
      html: await getResponsiveEmailTemplate(emailContent),
    });
    return { success: true };
  } catch (err) {
    console.error("Error sending contact us email:", err);
    return { success: false, error: err };
  }
}

export async function sendContactConfirmationEmail({
  to,
  firstName,
}: {
  to: string;
  firstName: string;
}) {
  const emailContent = `
    <!-- Header Section -->
    <div style="${emailStyles.header}" class="header">
      <h1 style="${emailStyles.brand}" class="brand">Rook Lift</h1>
    </div>
    
    <!-- Content Section -->
    <div style="${emailStyles.content}" class="content">
      <h2 style="${
        emailStyles.title
      }" class="title">Thank you for reaching out!</h2>
      
      <p style="${emailStyles.description}" class="description">
        Hi ${firstName},<br><br>
        Thank you for contacting Rook Lift. We have received your message and our team will review it shortly.
      </p>
      
      <div style="${emailStyles.securityNotice}">
        <p style="${emailStyles.securityText}">
          ✅ We typically respond within 24-48 hours during business days.
        </p>
      </div>
      
      <hr style="${emailStyles.divider}">
      
      <div style="text-align: center; margin: 16px 0;">
        <p style="font-size: 14px; color: #718096; margin: 0;">
          Best regards,<br>
          <strong style="color: #303232;">The Rook Lift Team</strong>
        </p>
      </div>
    </div>
    
    <!-- Footer Section -->
    <div style="${emailStyles.footer}" class="footer">
      <p style="${emailStyles.footerText}">
        This is an automated confirmation email.<br>
        Please do not reply to this email directly.
      </p>
      <p style="${emailStyles.footerText}; margin-top: 12px;">
        © ${new Date().getFullYear()} Rook Lift. All rights reserved.
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Rook Lift Contact <contact@oluoko.dev>",
      to,
      subject: "Thank you for contacting Rook Lift",
      html: await getResponsiveEmailTemplate(emailContent),
    });
    return { success: true };
  } catch (err) {
    console.error("Error sending contact confirmation email:", err);
    return { success: false };
  }
}
