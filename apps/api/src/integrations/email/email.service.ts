import { Injectable } from "@nestjs/common";
import { Resend } from "resend";

@Injectable()
export class EmailService {
  private readonly resend: Resend | null;

  constructor() {
    const apiKey = process.env.RESEND_API_KEY;
    this.resend = apiKey ? new Resend(apiKey) : null;
  }

  async sendNotification(subject: string, html: string): Promise<boolean> {
    const to = process.env.CONTACT_EMAIL;
    if (!this.resend || !to) {
      return false;
    }

    try {
      await this.resend.emails.send({
        from: "Sahanbyte Platform <noreply@sahanbyte.com>",
        to: [to],
        subject,
        html,
      });
      return true;
    } catch (error) {
      console.error("[EmailService] Failed to send email:", error);
      return false;
    }
  }
}
