import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DeliverySlot } from '../entities';

interface SaveSlotDto {
  name: string;
  mealTime: string;
  startTime: string;
  endTime: string;
  active?: boolean;
}

@Controller('delivery-slots')
@UseGuards(JwtAuthGuard)
export class DeliverySlotsController {
  constructor(@InjectRepository(DeliverySlot) private readonly slots: Repository<DeliverySlot>) {}

  @Get()
  findAll() {
    return this.slots.find({ order: { startTime: 'ASC' } });
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const slot = await this.slots.findOneBy({ id });
    if (!slot) throw new NotFoundException(`Delivery slot ${id} not found`);
    return slot;
  }

  @Post()
  create(@Body() dto: SaveSlotDto) {
    return this.slots.save(this.slots.create(dto));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: SaveSlotDto) {
    await this.findOne(id);
    await this.slots.update(id, dto);
    return this.findOne(id);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.findOne(id);
    await this.slots.delete(id);
    return { deleted: true };
  }
}
