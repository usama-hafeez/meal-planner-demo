import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Plan, PlanPriceHistory, PlanProduct, Product } from '../entities';
import { PlansController } from './plans.controller';
import { PlansService } from './plans.service';

@Module({
  imports: [TypeOrmModule.forFeature([Plan, PlanProduct, PlanPriceHistory, Product]), AuthModule],
  controllers: [PlansController],
  providers: [PlansService],
})
export class PlansModule {}
