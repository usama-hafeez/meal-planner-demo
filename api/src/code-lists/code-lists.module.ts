import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { CodeList } from '../entities';
import { CodeListsController } from './code-lists.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CodeList]), AuthModule],
  controllers: [CodeListsController],
})
export class CodeListsModule {}
