import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { DeliverySlot } from '../entities';
import { DeliverySlotsController } from './delivery-slots.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DeliverySlot]), AuthModule],
  controllers: [DeliverySlotsController],
})
export class DeliverySlotsModule {}
