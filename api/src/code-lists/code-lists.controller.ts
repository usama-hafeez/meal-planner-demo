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
  Query,
  UseGuards,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CodeList } from '../entities';

interface SaveCodeDto {
  listKey: string;
  code: string;
  label: string;
  sortOrder?: number;
  active?: boolean;
}

@Controller('code-lists')
@UseGuards(JwtAuthGuard)
export class CodeListsController {
  constructor(@InjectRepository(CodeList) private readonly codes: Repository<CodeList>) {}

  @Get()
  findAll(@Query('listKey') listKey?: string) {
    return this.codes.find({
      where: listKey ? { listKey } : {},
      order: { listKey: 'ASC', sortOrder: 'ASC' },
    });
  }

  @Post()
  create(@Body() dto: SaveCodeDto) {
    return this.codes.save(this.codes.create(dto));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: SaveCodeDto) {
    const existing = await this.codes.findOneBy({ id });
    if (!existing) throw new NotFoundException(`Code ${id} not found`);
    await this.codes.update(id, dto);
    return this.codes.findOneBy({ id });
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const existing = await this.codes.findOneBy({ id });
    if (!existing) throw new NotFoundException(`Code ${id} not found`);
    await this.codes.delete(id);
    return { deleted: true };
  }
}
