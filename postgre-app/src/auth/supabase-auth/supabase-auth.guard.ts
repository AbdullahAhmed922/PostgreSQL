import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  private readonly logger = new Logger(SupabaseAuthGuard.name);

  constructor(private configService: ConfigService) { }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      this.logger.error('Missing API Key');
      throw new UnauthorizedException('Missing API Key');
    }

    const validApiKey = this.configService.get<string>('API_KEY') || 'default-key';

    if (apiKey !== validApiKey) {
      this.logger.error('Invalid API Key');
      throw new UnauthorizedException('Invalid API Key');
    }

    // Set a simple user object on the request
    request['user'] = { authenticated: true, timestamp: new Date() };
    return true;
  }
}