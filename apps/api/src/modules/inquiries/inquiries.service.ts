import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { EmailService } from "../../integrations/email/email.service";
import { adminNotificationTemplate } from "../../integrations/email/templates/admin-notification";
import { contactConfirmationTemplate } from "../../integrations/email/templates/contact-confirmation";
import type { CreateInquiryDto } from "./dto/create-inquiry.dto";

@Injectable()
export class InquiriesService {
  constructor(
    private readonly db: DatabaseService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateInquiryDto) {
    let stored = false;

    if (this.db.isConfigured()) {
      await this.db.query(
        `INSERT INTO public."Inquiry" (id, "fullName", email, phone, subject, message, status)
         VALUES ($1, $2, $3, $4, $5, $6, 'NEW')`,
        [
          crypto.randomUUID(),
          dto.fullName,
          dto.email,
          dto.phone || null,
          dto.subject,
          dto.message,
        ],
      );
      stored = true;
    }

    await Promise.allSettled([
      this.email.sendNotification(
        `New Inquiry: ${dto.subject}`,
        adminNotificationTemplate("New Customer Inquiry", [
          { label: "Name", value: dto.fullName },
          { label: "Email", value: dto.email },
          { label: "Phone", value: dto.phone || "N/A" },
          { label: "Subject", value: dto.subject },
          { label: "Message", value: dto.message },
        ]),
      ),
      this.email.sendEmail(
        dto.email,
        `Inquiry Received — ${dto.subject}`,
        contactConfirmationTemplate(dto.fullName, dto.subject),
      ),
    ]);

    return {
      received: true,
      stored,
      message: "Your inquiry has been received. Our team will respond shortly.",
    };
  }
}
