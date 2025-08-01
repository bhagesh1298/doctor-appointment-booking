import { IsEmail, IsString, IsDateString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({ example: 'Jane Smith' })
  @IsString()
  patientName: string;

  @ApiProperty({ example: 'jane.smith@email.com' })
  @IsEmail()
  patientEmail: string;

  @ApiProperty({ example: '2024-01-15T10:00:00.000Z' })
  @IsDateString()
  appointmentDate: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  doctorId: string;
}

export class TimeSlotDto {
  @ApiProperty({ example: '2024-01-15T10:00:00.000Z' })
  startTime: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  endTime: string;

  @ApiProperty({ example: true })
  isAvailable: boolean;
}
