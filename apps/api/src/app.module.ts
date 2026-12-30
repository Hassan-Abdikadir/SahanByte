import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { DatabaseModule } from "./database/database.module";
import { HealthModule } from "./health/health.module";
import { EmailModule } from "./integrations/email/email.module";
import { StorageModule } from "./integrations/storage/storage.module";
import { SupabaseModule } from "./integrations/supabase/supabase.module";
import { AdminModule } from "./modules/admin/admin.module";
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
    DatabaseModule,
    SupabaseModule,
    EmailModule,
    StorageModule,
    HealthModule,
    AuthModule,
    AdminModule,
    ServicesModule,
    ProjectsModule,
    InquiriesModule,
    QuotesModule,
    ContactsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
