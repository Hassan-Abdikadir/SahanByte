import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { EmailService } from "../../integrations/email/email.service";
import { adminNotificationTemplate } from "../../integrations/email/templates/admin-notification";
import { contactConfirmationTemplate } from "../../integrations/email/templates/contact-confirmation";
import type { CreateContactDto } from "./dto/create-contact.dto";

@Injectable()
export class ContactsService {
  constructor(
    private readonly db: DatabaseService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateContactDto) {
    let stored = false;

    if (this.db.isConfigured()) {
      await this.db.query(
        `INSERT INTO public."Contact" (id, name, email, subject, message)
         VALUES ($1, $2, $3, $4, $5)`,
        [crypto.randomUUID(), dto.name, dto.email, dto.subject, dto.message],
      );
      stored = true;
    }

    await Promise.allSettled([
      this.email.sendNotification(
        `New Contact Message: ${dto.subject}`,
        adminNotificationTemplate("New Contact Message", [
          { label: "Name", value: dto.name },
          { label: "Email", value: dto.email },
          { label: "Subject", value: dto.subject },
          { label: "Message", value: dto.message },
        ]),
      ),
      this.email.sendEmail(
        dto.email,
        `We received your message — ${dto.subject}`,
        contactConfirmationTemplate(dto.name, dto.subject),
      ),
    ]);

    return {
      received: true,
      stored,
      message: "Message sent successfully. Thank you for contacting Sahanbyte Technologies.",
    };
  }
}
