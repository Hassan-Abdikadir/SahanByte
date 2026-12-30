import { Controller, Get, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { Roles } from "../../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { DatabaseService } from "../../database/database.service";

@ApiTags("Admin")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("SUPER_ADMIN", "ADMIN", "EDITOR", "SALES_MANAGER", "HR_MANAGER")
@Controller("admin")
export class AdminController {
  constructor(private readonly db: DatabaseService) {}

  @Get("overview")
  async getOverview() {
    const [services, projects, inquiries, quotes, contacts, products, blogPosts, careers] =
      await Promise.all([
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Service"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Project"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Inquiry"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Quote"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Contact"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Product"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."BlogPost"'),
        this.db.query<{ count: string }>('SELECT count(*) FROM public."Career"'),
      ]);

    return {
      services: Number(services.rows[0].count),
      projects: Number(projects.rows[0].count),
      inquiries: Number(inquiries.rows[0].count),
      quotes: Number(quotes.rows[0].count),
      contacts: Number(contacts.rows[0].count),
      products: Number(products.rows[0].count),
      blogPosts: Number(blogPosts.rows[0].count),
      careers: Number(careers.rows[0].count),
    };
  }

  @Roles("SUPER_ADMIN", "ADMIN", "SALES_MANAGER")
  @Get("inquiries")
  async listInquiries() {
    const result = await this.db.query(
      `SELECT id, "fullName", email, phone, subject, message, status, "createdAt"
       FROM public."Inquiry"
       ORDER BY "createdAt" DESC
       LIMIT 100`,
    );
    return result.rows;
  }

  @Roles("SUPER_ADMIN", "ADMIN", "SALES_MANAGER")
  @Get("quotes")
  async listQuotes() {
    const result = await this.db.query(
      `SELECT id, "fullName", email, "companyName", "serviceType", budget, description, status, "createdAt"
       FROM public."Quote"
       ORDER BY "createdAt" DESC
       LIMIT 100`,
    );
    return result.rows;
  }

  @Roles("SUPER_ADMIN", "ADMIN", "SALES_MANAGER")
  @Get("contacts")
  async listContacts() {
    const result = await this.db.query(
      `SELECT id, name, email, subject, message, "createdAt"
       FROM public."Contact"
       ORDER BY "createdAt" DESC
       LIMIT 100`,
    );
    return result.rows;
  }
}
