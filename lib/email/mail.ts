"use server";

import { env } from "@/env";
import { emailStyles } from "@/lib/email/styles";

export const getResponsiveEmailTemplate = async (content: string) => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="format-detection" content="telephone=no">
    <meta name="format-detection" content="date=no">
    <meta name="format-detection" content="address=no">
    <meta name="format-detection" content="email=no">
    <title>Rook Lift</title>
    
    <style type="text/css">
      /* Reset emailStyles */
      body, table, td, p, a, li, blockquote { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
      table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
      img { -ms-interpolation-mode: bicubic; }
      
      /* Mobile responsive emailStyles */
      ${emailStyles.mobileResponsive}
      
      /* Outlook specific */
      .ExternalClass { width: 100%; }
      .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div { line-height: 100%; }
      
      /* Prevent auto-linking */
      .appleLinksGrey a { color: #53606D !important; text-decoration: none !important; }
    </style>
    
    <!--[if mso]>
    <noscript>
      <xml>
        <o:OfficeDocumentSettings>
          <o:PixelsPerInch>96</o:PixelsPerInch>
        </o:OfficeDocumentSettings>
      </xml>
    </noscript>
    <![endif]-->
  </head>
  <body style="margin: 0; padding: 10px; background-color: #f7fafc; min-height: 100vh;" class="body">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f7fafc;">
      <tr>
        <td align="center" style="padding: 10px;">
          <div style="${emailStyles.container}" class="container">
            ${content}
          </div>
        </td>
      </tr>
    </table>
  </body>
  </html>
`;

export const getUniqueAdminEmails = async (): Promise<string[]> => {
  const adminEmails = env.ADMIN_EMAILS
    ? env.ADMIN_EMAILS.split(";")
        .map((e) => e.trim())
        .filter(Boolean)
    : [];

  const superAdminEmails = env.SUPER_ADMIN_EMAILS
    ? env.SUPER_ADMIN_EMAILS.split(";")
        .map((e) => e.trim())
        .filter(Boolean)
    : [];

  const allEmails = [...adminEmails, ...superAdminEmails];
  const uniqueEmails = [...new Set(allEmails)];

  return uniqueEmails;
};
