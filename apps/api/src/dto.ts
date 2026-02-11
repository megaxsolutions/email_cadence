import { IsString, IsEmail } from 'class-validator';

export class CreateCadenceDto {
  @IsString()
  name: string;

  steps: any[];
}

export class UpdateCadenceDto {
  @IsString()
  name?: string;

  steps?: any[];
}

export class CreateEnrollmentDto {
  @IsString()
  cadenceId: string;

  @IsEmail()
  contactEmail: string;
}

export class UpdateCadenceStepsDto {
  steps: any[];
}
