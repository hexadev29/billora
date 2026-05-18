import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private mailerService: MailerService) {}

  async sendOtp(email: string, otp: string) {
    await this.mailerService.sendMail({
      from: process.env.EMAIL_NO_REPLY,
      to: email,
      subject: 'Your OTP Code for Billora Login',
      html: `
                <!DOCTYPE html>
                <html>
                <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
                <body style="margin:0;padding:0;background-color:#000000;font-family:Arial,sans-serif;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#000000;padding:40px 0;">
                    <tr>
                    <td align="center">
                        <table width="520" cellpadding="0" cellspacing="0" style="background-color:#1a1a1a;border-radius:16px;padding:40px;max-width:520px;">
                        <tr>
                            <td style="padding-bottom:28px;">
                            <span style="display:inline-block;border:1px solid #555;color:#ccc;font-size:11px;letter-spacing:2px;padding:6px 14px;border-radius:20px;text-transform:uppercase;">Secure Sign-In</span>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:8px;">
                            <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:700;">Billora OTP Verification</h1>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:32px;">
                            <p style="margin:0;color:#999999;font-size:14px;">Use the one-time password below to complete your login.</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:28px;">
                            <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#111111;border:1px solid #333;border-radius:12px;padding:28px;text-align:center;">
                                <tr>
                                <td>
                                    <p style="margin:0 0 12px;color:#888888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">One-Time Password</p>
                                    <p style="margin:0 0 12px;color:#ffffff;font-size:48px;font-weight:700;letter-spacing:10px;">${otp}</p>
                                    <p style="margin:0;color:#666666;font-size:12px;">Valid for 10 minutes &bull; Do not share this code</p>
                                </td>
                                </tr>
                            </table>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:32px;">
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                <td width="48%" style="background-color:#111111;border:1px solid #333;border-radius:10px;padding:16px;vertical-align:top;">
                                    <p style="margin:0 0 4px;color:#ffffff;font-size:13px;font-weight:600;">UAE-ready</p>
                                    <p style="margin:0;color:#777777;font-size:12px;">Built for daily retail operations</p>
                                </td>
                                <td width="4%"></td>
                                <td width="48%" style="background-color:#111111;border:1px solid #333;border-radius:10px;padding:16px;vertical-align:top;">
                                    <p style="margin:0 0 4px;color:#ffffff;font-size:13px;font-weight:600;">Secure access</p>
                                    <p style="margin:0;color:#777777;font-size:12px;">Protected sign-in with OTP</p>
                                </td>
                                </tr>
                            </table>
                            </td>
                        </tr>
                        <tr>
                            <td style="border-top:1px solid #333;padding-top:24px;">
                            <p style="margin:0 0 6px;color:#666666;font-size:12px;">If you did not request this OTP, you can safely ignore this email.</p>
                            <p style="margin:0;color:#444444;font-size:12px;">&copy; Billora Security</p>
                            </td>
                        </tr>
                        </table>
                    </td>
                    </tr>
                </table>
                </body>
                </html>
            `,
    });
  }

  async sendCredentials(email: string, password: string) {
    await this.mailerService.sendMail({
      from: process.env.EMAIL_NO_REPLY,
      to: email,
      subject: 'Your Billora Account Credentials',
      html: `
                <!DOCTYPE html>
                <html>
                <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
                <body style="margin:0;padding:0;background-color:#000000;font-family:Arial,sans-serif;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#000000;padding:40px 0;">
                    <tr>
                    <td align="center">
                        <table width="520" cellpadding="0" cellspacing="0" style="background-color:#1a1a1a;border-radius:16px;padding:40px;max-width:520px;">
                        <tr>
                            <td style="padding-bottom:28px;">
                            <span style="display:inline-block;border:1px solid #555;color:#ccc;font-size:11px;letter-spacing:2px;padding:6px 14px;border-radius:20px;text-transform:uppercase;">Account Access</span>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:8px;">
                            <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:700;">Your Billora Login Credentials</h1>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:32px;">
                            <p style="margin:0;color:#999999;font-size:14px;">Use the details below to sign in to your Billora account.</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:28px;">
                            <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#111111;border:1px solid #333;border-radius:12px;padding:24px;">
                                <tr>
                                <td style="padding-bottom:14px;">
                                    <p style="margin:0 0 6px;color:#888888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Email</p>
                                    <p style="margin:0;color:#ffffff;font-size:16px;font-weight:600;word-break:break-all;">${email}</p>
                                </td>
                                </tr>
                                <tr>
                                <td style="border-top:1px solid #2c2c2c;padding-top:14px;">
                                    <p style="margin:0 0 6px;color:#888888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Temporary Password</p>
                                    <p style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:1px;">${password}</p>
                                </td>
                                </tr>
                            </table>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom:32px;">
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                <td width="48%" style="background-color:#111111;border:1px solid #333;border-radius:10px;padding:16px;vertical-align:top;">
                                    <p style="margin:0 0 4px;color:#ffffff;font-size:13px;font-weight:600;">First login step</p>
                                    <p style="margin:0;color:#777777;font-size:12px;">Change your password immediately after signing in</p>
                                </td>
                                <td width="4%"></td>
                                <td width="48%" style="background-color:#111111;border:1px solid #333;border-radius:10px;padding:16px;vertical-align:top;">
                                    <p style="margin:0 0 4px;color:#ffffff;font-size:13px;font-weight:600;">Security tip</p>
                                    <p style="margin:0;color:#777777;font-size:12px;">Do not share these credentials with anyone</p>
                                </td>
                                </tr>
                            </table>
                            </td>
                        </tr>
                        <tr>
                            <td style="border-top:1px solid #333;padding-top:24px;">
                            <p style="margin:0 0 6px;color:#666666;font-size:12px;">If this account was not created by you, please contact your administrator immediately.</p>
                            <p style="margin:0;color:#444444;font-size:12px;">&copy; Billora Security</p>
                            </td>
                        </tr>
                        </table>
                    </td>
                    </tr>
                </table>
                </body>
                </html>
            `,
    });
  }
}
