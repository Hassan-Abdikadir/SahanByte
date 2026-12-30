import { Injectable, NotFoundException } from "@nestjs/common";
import type { ProjectItem } from "@sahanbyte/shared";
import { DatabaseService } from "../../database/database.service";
import type { CreateProjectDto } from "./dto/create-project.dto";

@Injectable()
export class ProjectsService {
  constructor(private readonly db: DatabaseService) {}

  async findAllPublished(): Promise<ProjectItem[]> {
    const result = await this.db.query<ProjectItem>(
      `SELECT id, slug, title, "clientName", description, content, thumbnail, technologies, "projectUrl", featured
       FROM public."Project"
       WHERE status = 'PUBLISHED'
       ORDER BY featured DESC, "createdAt" DESC`,
    );
    return result.rows;
  }

  async findAllForAdmin() {
    const result = await this.db.query(
      `SELECT id, slug, title, "clientName", description, content, thumbnail, technologies, "projectUrl", status, featured, "createdAt", "updatedAt"
       FROM public."Project"
       ORDER BY "createdAt" DESC`,
    );
    return result.rows;
  }

  async findBySlug(slug: string): Promise<ProjectItem | undefined> {
    const result = await this.db.query<ProjectItem>(
      `SELECT id, slug, title, "clientName", description, content, thumbnail, technologies, "projectUrl", featured
       FROM public."Project"
       WHERE slug = $1 AND status = 'PUBLISHED'
       LIMIT 1`,
      [slug],
    );
    return result.rows[0];
  }

  async findById(id: string) {
    const result = await this.db.query(
      `SELECT id, slug, title, "clientName", description, content, thumbnail, technologies, "projectUrl", status, featured
       FROM public."Project"
       WHERE id = $1
       LIMIT 1`,
      [id],
    );
    if (!result.rows[0]) {
      throw new NotFoundException(`Project "${id}" not found`);
    }
    return result.rows[0];
  }

  async create(dto: CreateProjectDto) {
    const result = await this.db.query(
      `INSERT INTO public."Project"
       (id, title, slug, "clientName", description, content, thumbnail, technologies, "projectUrl", status, featured)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id, slug, title, "clientName", description, thumbnail, technologies, "projectUrl", status, featured, "createdAt"`,
      [
        crypto.randomUUID(),
        dto.title,
        dto.slug,
        dto.clientName ?? null,
        dto.description,
        dto.content ?? null,
        dto.thumbnail ?? null,
        dto.technologies ?? [],
        dto.projectUrl ?? null,
        dto.status ?? "DRAFT",
        dto.featured ?? false,
      ],
    );
    return result.rows[0];
  }

  async remove(id: string) {
    await this.findById(id);
    await this.db.query('DELETE FROM public."Project" WHERE id = $1', [id]);
    return { deleted: true, id };
  }
}
