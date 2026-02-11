import { Controller, Get, Post, Put, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { CadenceService } from './cadence.service';
import { CreateCadenceDto, UpdateCadenceDto } from './dto';

@Controller('cadences')
export class CadenceController {
  constructor(private readonly cadenceService: CadenceService) {}

  @Post()
  create(@Body() createCadenceDto: CreateCadenceDto) {
    return this.cadenceService.create(
      createCadenceDto.name,
      createCadenceDto.steps
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const cadence = this.cadenceService.findOne(id);
    if (!cadence) {
      throw new HttpException('Cadence not found', HttpStatus.NOT_FOUND);
    }
    return cadence;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCadenceDto: UpdateCadenceDto) {
    const cadence = this.cadenceService.update(
      id,
      updateCadenceDto.name,
      updateCadenceDto.steps
    );
    if (!cadence) {
      throw new HttpException('Cadence not found', HttpStatus.NOT_FOUND);
    }
    return cadence;
  }
}
