import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entiity';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
})
export class UserModule {}
