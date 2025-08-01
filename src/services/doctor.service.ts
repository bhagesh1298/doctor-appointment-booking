import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from '../entities/doctor.entity';
import { CreateDoctorDto, UpdateDoctorDto, DoctorQueryDto } from '../dto/doctor.dto';

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepository: Repository<Doctor>,
  ) {}

  async create(createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    try {
      const doctor = this.doctorRepository.create(createDoctorDto);
      return await this.doctorRepository.save(doctor);
    } catch (error) {
      if (error.code === '23505') { // Unique constraint violation
        throw new BadRequestException('Doctor with this email already exists');
      }
      throw error;
    }
  }

  async findAll(query: DoctorQueryDto): Promise<{ doctors: Doctor[]; total: number; page: number; limit: number }> {
    const { specialization, page = 1, limit = 10 } = query;
    
    const queryBuilder = this.doctorRepository.createQueryBuilder('doctor')
      .where('doctor.isActive = :isActive', { isActive: true });

    if (specialization) {
      queryBuilder.andWhere('LOWER(doctor.specialization) LIKE LOWER(:specialization)', {
        specialization: `%${specialization}%`
      });
    }

    const total = await queryBuilder.getCount();
    
    const doctors = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('doctor.createdAt', 'DESC')
      .getMany();

    return {
      doctors,
      total,
      page,
      limit
    };
  }

  async findOne(id: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { id, isActive: true },
      relations: ['appointments']
    });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    return doctor;
  }

  async update(id: string, updateDoctorDto: UpdateDoctorDto): Promise<Doctor> {
    const doctor = await this.findOne(id);
    
    try {
      Object.assign(doctor, updateDoctorDto);
      return await this.doctorRepository.save(doctor);
    } catch (error) {
      if (error.code === '23505') { // Unique constraint violation
        throw new BadRequestException('Doctor with this email already exists');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    const doctor = await this.findOne(id);
    doctor.isActive = false;
    await this.doctorRepository.save(doctor);
  }

  async getSpecializations(): Promise<string[]> {
    const result = await this.doctorRepository
      .createQueryBuilder('doctor')
      .select('DISTINCT doctor.specialization', 'specialization')
      .where('doctor.isActive = :isActive', { isActive: true })
      .getRawMany();

    return result.map(item => item.specialization);
  }
}
