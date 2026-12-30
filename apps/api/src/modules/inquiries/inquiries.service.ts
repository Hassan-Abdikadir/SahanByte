import { Injectable } from "@nestjs/common";
import { EmailService } from "../../integrations/email/email.service";
import { SupabaseService } from "../../integrations/supabase/supabase.service";
import type { CreateInquiryDto } from "./dto/create-inquiry.dto";

@Injectable()
export class InquiriesService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateInquiryDto) {
    const client = this.supabase.getClient();
    let stored = false;

    if (client) {
      const { error } = await client.from("Inquiry").insert({
        id: crypto.randomUUID(),
        fullName: dto.fullName,
        email: dto.email,
        phone: dto.phone || null,
        subject: dto.subject,
        message: dto.message,
        status: "NEW",
      });
      stored = !error;
    }

    await this.email.sendNotification(
      `New Inquiry: ${dto.subject}`,
      `<p><strong>From:</strong> ${dto.fullName} (${dto.email})</p><p>${dto.message}</p>`,
    );

    return {
      received: true,
      stored,
      message: "Your inquiry has been received. Our team will respond shortly.",
    };
  }
}
