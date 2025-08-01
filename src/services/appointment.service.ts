import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Appointment } from '../entities/appointment.entity';
import { CreateAppointmentDto, TimeSlotDto } from '../dto/appointment.dto';
import { DoctorService } from './doctor.service';
import { Doctor } from '../entities/doctor.entity';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
    private doctorService: DoctorService,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    try {
      const doctor = await this.doctorService.findOne(createAppointmentDto.doctorId);

      const appointmentDate = new Date(createAppointmentDto.appointmentDate);
      const isAvailable = await this.isTimeSlotAvailable(doctor, appointmentDate);

      if (!isAvailable) {
        throw new BadRequestException('The doctor is not available at this time');
      }

      const appointment = this.appointmentRepository.create({
        patientName: createAppointmentDto.patientName,
        patientEmail: createAppointmentDto.patientEmail,
        appointmentDate,
        doctor,
      });

      return await this.appointmentRepository.save(appointment);
    } catch (error) {
      console.error('Error in create appointment:', error);
      throw error;
    }
  }

  async findAvailableTimeSlots(doctorId: string, date: string): Promise<TimeSlotDto[]> {
    try {
      const doctor = await this.doctorService.findOne(doctorId);
      const dateObj = new Date(date);

      // Get day of week
      const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
      const workingHours = doctor.workingHours.find(wh => wh.day === dayOfWeek);

      if (!workingHours) {
        return [];
      }

      // Get existing appointments
      const startOfDay = new Date(dateObj);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(dateObj);
      endOfDay.setHours(23, 59, 59, 999);

      const appointments = await this.appointmentRepository.find({
        where: {
          doctor: { id: doctor.id },
          appointmentDate: Between(startOfDay, endOfDay),
        },
      });

      // Generate slots
      const availableSlots: TimeSlotDto[] = [];
      const [startHour, startMinute] = workingHours.startTime.split(':').map(Number);
      const [endHour, endMinute] = workingHours.endTime.split(':').map(Number);
      
      const startTime = new Date(dateObj);
      startTime.setHours(startHour, startMinute, 0, 0);
      
      const endTime = new Date(dateObj);
      endTime.setHours(endHour, endMinute, 0, 0);

      let current = new Date(startTime);
      while (current < endTime) {
        const slotEnd = new Date(current.getTime() + doctor.slotDurationMinutes * 60 * 1000);

        if (slotEnd <= endTime) {
          const isBooked = appointments.some(app =>
            Math.abs(app.appointmentDate.getTime() - current.getTime()) < 60 * 1000
          );

          if (!isBooked) {
            availableSlots.push({
              startTime: current.toISOString(),
              endTime: slotEnd.toISOString(),
              isAvailable: true,
            });
          }
        }

        current = new Date(current.getTime() + doctor.slotDurationMinutes * 60 * 1000);
      }

      return availableSlots;
    } catch (error) {
      console.error('Error in findAvailableTimeSlots:', error);
      throw error;
    }
  }

  private async isTimeSlotAvailable(doctor: Doctor, appointmentDate: Date): Promise<boolean> {
    const existingAppointments = await this.appointmentRepository.find({
      where: {
        doctor: { id: doctor.id },
        appointmentDate: Between(
          new Date(appointmentDate.getTime() - 60 * 1000 * doctor.slotDurationMinutes), 
          new Date(appointmentDate.getTime() + 60 * 1000 * doctor.slotDurationMinutes)
        )
      }
    });

    return existingAppointments.length === 0;
  }
}

