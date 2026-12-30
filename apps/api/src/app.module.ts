import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { HealthModule } from "./health/health.module";
import { EmailModule } from "./integrations/email/email.module";
import { StorageModule } from "./integrations/storage/storage.module";
import { SupabaseModule } from "./integrations/supabase/supabase.module";
import { AuthModule } from "./modules/auth/auth.module";
import { ContactsModule } from "./modules/contacts/contacts.module";
import { InquiriesModule } from "./modules/inquiries/inquiries.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { QuotesModule } from "./modules/quotes/quotes.module";
import { ServicesModule } from "./modules/services/services.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 60,
      },
    ]),
    SupabaseModule,
    EmailModule,
    StorageModule,
    HealthModule,
    AuthModule,
    ServicesModule,
    ProjectsModule,
    InquiriesModule,
    QuotesModule,
    ContactsModule,
  ],
})
export class AppModule {}
