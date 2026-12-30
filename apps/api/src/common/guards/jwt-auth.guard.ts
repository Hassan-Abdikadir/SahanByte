import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { DatabaseService } from "../../database/database.service";
import { IS_PUBLIC_KEY } from "../decorators/public.decorator";

interface ProfileRow {
  id: string;
  email: string;
  role: string;
  active: boolean;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  private jwks?: ReturnType<typeof createRemoteJWKSet>;

  constructor(
    private readonly reflector: Reflector,
    private readonly db: DatabaseService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      headers: { authorization?: string };
      user?: { id: string; email?: string; role: string };
    }>();

    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing or invalid Authorization header");
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    if (!supabaseUrl) {
      throw new UnauthorizedException("Authentication provider is not configured");
    }

    const token = authHeader.slice(7);

    try {
      const issuer = `${supabaseUrl}/auth/v1`;
      if (!this.jwks) {
        this.jwks = createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`));
      }

      const { payload } = await jwtVerify(token, this.jwks, {
        issuer,
        audience: "authenticated",
      });

      if (!payload.sub) {
        throw new UnauthorizedException("Invalid token subject");
      }

      // Always verify role & active status from PostgreSQL — never trust client input
      const profileResult = await this.db.query<ProfileRow>(
        `SELECT id, email, role, active
         FROM public."Profile"
         WHERE id = $1
         LIMIT 1`,
        [String(payload.sub)],
      );

      const profile = profileResult.rows[0];
      if (!profile || !profile.active) {
        throw new UnauthorizedException("User profile not found or inactive");
      }

      request.user = {
        id: profile.id,
        email: typeof payload.email === "string" ? payload.email : profile.email,
        role: profile.role,
      };

      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException("Invalid or expired access token");
    }
  }
}
