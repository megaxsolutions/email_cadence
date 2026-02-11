import { Controller, Get, Post, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { CadenceService } from './cadence.service';
import { CreateEnrollmentDto, UpdateCadenceStepsDto } from './dto';

@Controller('enrollments')
export class EnrollmentController {
  constructor(
    private readonly enrollmentService: EnrollmentService,
    private readonly cadenceService: CadenceService,
  ) {}

  @Post()
  async create(@Body() createEnrollmentDto: CreateEnrollmentDto) {
    const cadence = this.cadenceService.findOne(createEnrollmentDto.cadenceId);
    if (!cadence) {
      throw new HttpException('Cadence not found', HttpStatus.NOT_FOUND);
    }

    return await this.enrollmentService.create(
      createEnrollmentDto.cadenceId,
      createEnrollmentDto.contactEmail,
      cadence.steps,
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const enrollment = await this.enrollmentService.findOne(id);
    if (!enrollment) {
      throw new HttpException('Enrollment not found', HttpStatus.NOT_FOUND);
    }
    return enrollment;
  }

  @Post(':id/update-cadence')
  async updateCadence(
    @Param('id') id: string,
    @Body() updateCadenceStepsDto: UpdateCadenceStepsDto,
  ) {
    try {
      await this.enrollmentService.updateCadence(id, updateCadenceStepsDto.steps);
      return { success: true, message: 'Cadence updated successfully' };
    } catch (error: any) {
      throw new HttpException(
        error?.message || 'Failed to update cadence',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
