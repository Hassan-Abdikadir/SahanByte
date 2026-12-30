import { Injectable } from "@nestjs/common";
import { randomBytes } from "crypto";
import { DatabaseService } from "../../database/database.service";
import { EmailService } from "../../integrations/email/email.service";
import { adminNotificationTemplate } from "../../integrations/email/templates/admin-notification";
import { quoteConfirmationTemplate } from "../../integrations/email/templates/quote-confirmation";
import type { CreateQuoteDto } from "./dto/create-quote.dto";

@Injectable()
export class QuotesService {
  constructor(
    private readonly db: DatabaseService,
    private readonly email: EmailService,
  ) {}

  private generateReference(): string {
    const year = new Date().getFullYear();
    const suffix = randomBytes(2).toString("hex").toUpperCase();
    return `SB-QT-${year}-${suffix}`;
  }

  async create(dto: CreateQuoteDto) {
    const reference = this.generateReference();
    let stored = false;

    if (this.db.isConfigured()) {
      await this.db.query(
        `INSERT INTO public."Quote" (id, "fullName", email, "companyName", "serviceType", budget, description, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'PENDING')`,
        [
          reference,
          dto.fullName,
          dto.email,
          dto.companyName || null,
          dto.serviceType,
          dto.budget || null,
          dto.description,
        ],
      );
      stored = true;
    }

    // Use allSettled so email failures never lose saved database records
    await Promise.allSettled([
      this.email.sendNotification(
        `New Quote Request [${reference}]: ${dto.serviceType}`,
        adminNotificationTemplate(`New Quote Request (${reference})`, [
          { label: "Reference", value: reference },
          { label: "Name", value: dto.fullName },
          { label: "Email", value: dto.email },
          { label: "Company", value: dto.companyName || "N/A" },
          { label: "Service", value: dto.serviceType },
          { label: "Budget", value: dto.budget || "Not specified" },
          { label: "Description", value: dto.description },
        ]),
      ),
      this.email.sendEmail(
        dto.email,
        `Quote Request Received [${reference}] — ${dto.serviceType}`,
        quoteConfirmationTemplate(dto.fullName, dto.serviceType, reference),
      ),
    ]);

    return {
      received: true,
      stored,
      reference,
      message: "Your quote request has been received. We will prepare an estimate soon.",
    };
  }
}
