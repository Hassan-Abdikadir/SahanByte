import { Injectable } from "@nestjs/common";
import type { ProjectItem } from "@sahanbyte/shared";
import { DatabaseService } from "../../database/database.service";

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
}
