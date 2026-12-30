import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Public } from "../common/decorators/public.decorator";
import { SupabaseService } from "../integrations/supabase/supabase.service";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  constructor(private readonly supabase: SupabaseService) {}

  @Public()
  @Get()
  check() {
    return {
      status: "ok",
      service: "sahanbyte-api",
      supabaseConfigured: this.supabase.isConfigured(),
      uptimeSeconds: Math.floor(process.uptime()),
    };
  }
}
