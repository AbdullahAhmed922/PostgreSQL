// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { ExtractJwt, Strategy } from 'passport-jwt';
// import { ConfigService } from '@nestjs/config';
// import { createClient } from '@supabase/supabase-js';

// @Injectable()
// export class SupabaseStrategy extends PassportStrategy(Strategy, 'supabase') {
//   private supabase;

//   constructor(private configService: ConfigService) {
//     super({
//       jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//       ignoreExpiration: false,
//       secretOrKey: configService.get('SUPABASE_JWT_SECRET'), // REQUIRED
//     });

//     this.supabase = createClient(
//       configService.get('SUPABASE_URL'),
//       configService.get('SUPABASE_SERVICE_ROLE_KEY'),
//     );
//   }

//   async validate(payload: any) {
//     // payload = decoded JWT
//     const { data, error } = await this.supabase.auth.getUser(payload.sub);

//     if (error || !data?.user) {
//       throw new UnauthorizedException();
//     }

//     return data.user; // attached to request.user
//   }
// }
