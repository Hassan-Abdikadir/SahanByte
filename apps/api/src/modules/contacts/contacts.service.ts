import { Injectable } from "@nestjs/common";
import { EmailService } from "../../integrations/email/email.service";
import { SupabaseService } from "../../integrations/supabase/supabase.service";
import type { CreateContactDto } from "./dto/create-contact.dto";

@Injectable()
export class ContactsService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateContactDto) {
    const client = this.supabase.getClient();
    let stored = false;

    if (client) {
      const { error } = await client.from("Contact").insert({
        id: crypto.randomUUID(),
        name: dto.name,
        email: dto.email,
        subject: dto.subject,
        message: dto.message,
      });
      stored = !error;
    }

    await this.email.sendNotification(
      `New Contact Message: ${dto.subject}`,
      `<p><strong>From:</strong> ${dto.name} (${dto.email})</p><p>${dto.message}</p>`,
    );

    return {
      received: true,
      stored,
      message: "Message sent successfully. Thank you for contacting Sahanbyte Technologies.",
    };
  }
}
