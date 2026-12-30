import { Injectable } from "@nestjs/common";
import type { ServiceItem } from "@sahanbyte/shared";
import { DatabaseService } from "../../database/database.service";

@Injectable()
export class ServicesService {
  constructor(private readonly db: DatabaseService) {}

  async findAllPublished(): Promise<ServiceItem[]> {
    const result = await this.db.query<ServiceItem>(
      `SELECT id, slug, title, description, content, icon, "imageUrl", "sortOrder"
       FROM public."Service"
       WHERE status = 'PUBLISHED'
       ORDER BY "sortOrder" ASC, "createdAt" ASC`,
    );
    return result.rows;
  }

  async findBySlug(slug: string): Promise<ServiceItem | undefined> {
    const result = await this.db.query<ServiceItem>(
      `SELECT id, slug, title, description, content, icon, "imageUrl", "sortOrder"
       FROM public."Service"
       WHERE slug = $1 AND status = 'PUBLISHED'
       LIMIT 1`,
      [slug],
    );
    return result.rows[0];
  }
}
