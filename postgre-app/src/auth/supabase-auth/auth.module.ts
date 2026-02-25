import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupabaseAuthGuard } from './supabase-auth.guard';

@Module({
  imports: [
    ConfigModule, // so ConfigService works
  ],
  providers: [
    SupabaseAuthGuard, // register the guard
  ],
  exports: [
    SupabaseAuthGuard, // allow other modules to use it
  ],
})
export class AuthModule {}
