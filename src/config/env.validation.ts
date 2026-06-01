import { plainToInstance } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  validateSync,
} from 'class-validator';

class EnvironmentVariables {
  @IsOptional()
  @IsString()
  NODE_ENV?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  APP_PORT?: number;

  @IsOptional()
  @IsString()
  FRONTEND_URL?: string;

  @IsOptional()
  @IsString()
  BASE_DOMAIN?: string;

  @IsString()
  @IsNotEmpty()
  DB_HOST!: string;

  @IsInt()
  @Min(1)
  DB_PORT!: number;

  @IsString()
  @IsNotEmpty()
  DB_USER!: string;

  @IsString()
  @IsNotEmpty()
  DB_PASSWORD!: string;

  @IsString()
  @IsNotEmpty()
  DB_NAME!: string;

  @IsString()
  @IsNotEmpty()
  SESSION_SECRET!: string;

  @IsOptional()
  @IsBoolean()
  SESSION_COOKIE_SECURE?: boolean;

  @IsOptional()
  @IsBoolean()
  SESSION_COOKIE_HTTP_ONLY?: boolean;

  @IsOptional()
  @IsInt()
  SESSION_COOKIE_MAX_AGE?: number;

  @IsOptional()
  @IsIn(['lax', 'strict', 'none'])
  SESSION_COOKIE_SAME_SITE?: 'lax' | 'strict' | 'none';

  @IsOptional()
  @IsBoolean()
  SYNC_DB?: boolean;
}

export function validateEnv(config: Record<string, unknown>) {
  const validated = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validated, { skipMissingProperties: false });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validated;
}
