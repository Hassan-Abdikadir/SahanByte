import { Injectable } from "@nestjs/common";
import { EmailService } from "../../integrations/email/email.service";
import { SupabaseService } from "../../integrations/supabase/supabase.service";
import type { CreateQuoteDto } from "./dto/create-quote.dto";

@Injectable()
export class QuotesService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateQuoteDto) {
    const client = this.supabase.getClient();
    let stored = false;

    if (client) {
      const { error } = await client.from("Quote").insert({
        id: crypto.randomUUID(),
        fullName: dto.fullName,
        email: dto.email,
        companyName: dto.companyName || null,
        serviceType: dto.serviceType,
        budget: dto.budget || null,
        description: dto.description,
        status: "PENDING",
      });
      stored = !error;
    }

    await this.email.sendNotification(
      `New Quote Request: ${dto.serviceType}`,
      `<p><strong>From:</strong> ${dto.fullName} (${dto.email})</p><p><strong>Company:</strong> ${dto.companyName || "N/A"}</p><p><strong>Budget:</strong> ${dto.budget || "Not specified"}</p><p>${dto.description}</p>`,
    );

    return {
      received: true,
      stored,
      message: "Your quote request has been received. We will prepare an estimate soon.",
    };
  }
}
