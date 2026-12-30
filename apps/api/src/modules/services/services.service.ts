import { Injectable, NotFoundException } from "@nestjs/common";
import type { ServiceItem } from "@sahanbyte/shared";
import { DatabaseService } from "../../database/database.service";
import type { CreateServiceDto } from "./dto/create-service.dto";
import type { UpdateServiceDto } from "./dto/update-service.dto";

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

  async findAllForAdmin() {
    const result = await this.db.query(
      `SELECT id, slug, title, description, content, icon, "imageUrl", status, "sortOrder", "createdAt", "updatedAt"
       FROM public."Service"
       ORDER BY "sortOrder" ASC, "createdAt" DESC`,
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

  async findById(id: string) {
    const result = await this.db.query(
      `SELECT id, slug, title, description, content, icon, "imageUrl", status, "sortOrder", "createdAt", "updatedAt"
       FROM public."Service"
       WHERE id = $1
       LIMIT 1`,
      [id],
    );
    if (!result.rows[0]) {
      throw new NotFoundException(`Service "${id}" not found`);
    }
    return result.rows[0];
  }

  async create(dto: CreateServiceDto) {
    const result = await this.db.query(
      `INSERT INTO public."Service" (id, title, slug, description, content, icon, "imageUrl", status, "sortOrder")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, slug, title, description, content, icon, "imageUrl", status, "sortOrder", "createdAt", "updatedAt"`,
      [
        crypto.randomUUID(),
        dto.title,
        dto.slug,
        dto.description,
        dto.content ?? null,
        dto.icon ?? null,
        dto.imageUrl ?? null,
        dto.status ?? "DRAFT",
        dto.sortOrder ?? 0,
      ],
    );
    return result.rows[0];
  }

  async update(id: string, dto: UpdateServiceDto) {
    const existing = (await this.findById(id)) as Record<string, unknown>;
    const result = await this.db.query(
      `UPDATE public."Service"
       SET title = $2, slug = $3, description = $4, content = $5,
           icon = $6, "imageUrl" = $7, status = $8, "sortOrder" = $9, "updatedAt" = now()
       WHERE id = $1
       RETURNING id, slug, title, description, content, icon, "imageUrl", status, "sortOrder", "createdAt", "updatedAt"`,
      [
        id,
        dto.title ?? existing.title,
        dto.slug ?? existing.slug,
        dto.description ?? existing.description,
        dto.content !== undefined ? dto.content : existing.content,
        dto.icon !== undefined ? dto.icon : existing.icon,
        dto.imageUrl !== undefined ? dto.imageUrl : existing.imageUrl,
        dto.status ?? existing.status,
        dto.sortOrder ?? existing.sortOrder,
      ],
    );
    return result.rows[0];
  }

  async remove(id: string) {
    await this.findById(id);
    await this.db.query('DELETE FROM public."Service" WHERE id = $1', [id]);
    return { deleted: true, id };
  }
}
