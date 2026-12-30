import { Injectable } from "@nestjs/common";
import { SupabaseService } from "../supabase/supabase.service";

@Injectable()
export class StorageService {
  constructor(private readonly supabase: SupabaseService) {}

  getPublicUrl(bucket: string, filePath: string): string | null {
    const client = this.supabase.getClient();
    if (!client) return null;
    const { data } = client.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  }
}
