const colors = {
  tide: "#BBB5AA",
  shark: "#1B1D23",
  nutmeg: "#762F2D",
  red: "#c50000",
  white: "#ffffff",
  lightGray: "#F5F4F2",
  textPrimary: "#1B1D23",
  textSecondary: "#4a5568",
  textMuted: "#6B7280",
};

export const emailStyles = {
  container: `
    max-width: 600px;
    margin: 0 auto;
    background: ${colors.white};
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  `,
  header: `
    background: linear-gradient(135deg, ${colors.nutmeg} 0%, ${colors.shark} 100%);
    padding: 30px 20px;
    text-align: center;
  `,
  brand: `
    color: ${colors.white};
    font-size: 24px;
    font-weight: 700;
    margin: 0;
    letter-spacing: -0.5px;
  `,
  content: `
    padding: 30px 20px;
    background: ${colors.white};
  `,
  title: `
    font-size: 20px;
    font-weight: 600;
    color: ${colors.textPrimary};
    margin: 0 0 16px 0;
    line-height: 1.3;
  `,
  description: `
    font-size: 16px;
    color: ${colors.textSecondary};
    line-height: 1.6;
    margin: 0 0 24px 0;
  `,
  buttonContainer: `
    text-align: center;
    margin: 24px 0;
  `,
  button: `
    display: inline-block;
    padding: 12px 24px;
    background: linear-gradient(135deg, ${colors.nutmeg} 0%, ${colors.shark} 100%);
    color: ${colors.white};
    text-decoration: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 4px rgba(118, 47, 45, 0.3);
    min-width: 200px;
    word-break: keep-all;
  `,
  footer: `
    background: ${colors.lightGray};
    padding: 20px;
    border-top: 1px solid ${colors.tide};
    text-align: center;
  `,
  footerText: `
    font-size: 13px;
    color: ${colors.textMuted};
    line-height: 1.5;
    margin: 0;
  `,
  securityNotice: `
    background: ${colors.lightGray};
    border: 1px solid ${colors.nutmeg};
    border-radius: 8px;
    padding: 16px;
    margin: 16px 0;
  `,
  securityText: `
    font-size: 14px;
    color: ${colors.nutmeg};
    margin: 0;
    line-height: 1.5;
  `,
  divider: `
    height: 1px;
    background: linear-gradient(90deg, transparent, ${colors.tide}, transparent);
    margin: 24px 0;
    border: none;
  `,
  messageBox: `
    background: ${colors.lightGray};
    border: 1px solid ${colors.tide};
    border-radius: 8px;
    padding: 16px;
    margin: 16px 0;
    border-left: 4px solid ${colors.nutmeg};
  `,
  messageText: `
    font-size: 14px;
    color: ${colors.textPrimary};
    line-height: 1.5;
    margin: 0;
    white-space: pre-wrap;
  `,
  expiryNotice: `
    background: ${colors.lightGray};
    border: 1px solid ${colors.tide};
    border-radius: 8px;
    padding: 16px;
    margin: 16px 0;
  `,
  expiryText: `
    font-size: 14px;
    color: ${colors.nutmeg};
    margin: 0;
    line-height: 1.5;
    text-align: center;
  `,
  otpContainer: `
    text-align: center;
    margin: 24px 0;
    padding: 24px 16px;
    background: linear-gradient(135deg, ${colors.lightGray} 0%, ${colors.white} 100%);
    border-radius: 12px;
    border: 2px solid ${colors.tide};
  `,
  otpLabel: `
    font-size: 12px;
    color: ${colors.textMuted};
    font-weight: 500;
    margin: 0 0 12px 0;
    text-transform: uppercase;
    letter-spacing: 1px;
  `,
  otpCode: `
    font-size: 28px;
    font-weight: 700;
    color: ${colors.textPrimary};
    letter-spacing: 4px;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    margin: 0;
    padding: 16px 12px;
    background: ${colors.white};
    border: 2px solid ${colors.nutmeg};
    border-radius: 8px;
    display: inline-block;
    min-width: 160px;
    word-break: keep-all;
  `,
  linkText: `
    color: ${colors.nutmeg};
    word-break: break-all;
    font-size: 12px;
    line-height: 1.4;
  `,
  mobileResponsive: `
    @media screen and (max-width: 600px) {
      .container { margin: 0 !important; border-radius: 0 !important; }
      .content { padding: 24px 16px !important; }
      .header { padding: 24px 16px !important; }
      .brand { font-size: 22px !important; }
      .title { font-size: 18px !important; }
      .description { font-size: 15px !important; }
      .button { padding: 14px 20px !important; font-size: 15px !important; min-width: 180px !important; }
      .otpCode { font-size: 24px !important; letter-spacing: 3px !important; padding: 14px 10px !important; min-width: 140px !important; }
      .otpContainer { padding: 20px 12px !important; margin: 20px 0 !important; }
      .footer { padding: 16px !important; }
    }
  `,
};

// Export colors for use elsewhere if needed
export { colors };
