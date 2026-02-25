import { SupabaseAuthGuard } from './supabase-auth.guard';
import { ConfigService } from '@nestjs/config';

describe('SupabaseAuthGuard', () => {
  it('should be defined', () => {
    const configService = { get: jest.fn() } as unknown as ConfigService;
    expect(new SupabaseAuthGuard(configService)).toBeDefined();
  });
});
