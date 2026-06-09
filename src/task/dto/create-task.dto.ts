import {
  IsDate,
  IsEnum,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

enum TaskPriority {
  'LOW' = 'LOW',
  'MEDIUM' = 'MEDIUM',
  'HIGH' = 'HIGH',
}

export class CreateTaskDto {
  @IsString({ message: 'Name is required' })
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsString({ message: 'Description is not a string' })
  @IsOptional()
  description?: string;

  @IsISO8601()
  @IsOptional()
  dueDate: string;

  @IsEnum(TaskPriority, {
    message: `Priority is required for enum value ${TaskPriority.LOW} | ${TaskPriority.MEDIUM} | ${TaskPriority.HIGH}`,
  })
  priority: TaskPriority;
}