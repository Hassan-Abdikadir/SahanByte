import { Injectable } from "@nestjs/common";
import type { ProjectItem } from "@sahanbyte/shared";

@Injectable()
export class ProjectsService {
  // Returns published projects from database once Supabase/Prisma is connected.
  // No fabricated client projects are hardcoded.
  findAllPublished(): ProjectItem[] {
    return [];
  }

  findBySlug(_slug: string): ProjectItem | undefined {
    return undefined;
  }
}
