import { DataSource } from 'typeorm';
import { Doctor } from '../entities/doctor.entity';

export async function seedDatabase(dataSource: DataSource) {
  const doctorRepository = dataSource.getRepository(Doctor);

  // Check if doctors already exist
  const existingDoctors = await doctorRepository.count();
  if (existingDoctors > 0) {
    console.log('Database already seeded');
    return;
  }

  const doctorsData = [
    {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@hospital.com',
      specialization: 'Cardiology',
      bio: 'Experienced cardiologist with 15+ years of practice specializing in heart disease treatment and prevention.',
      consultationFee: 200.00,
      workingHours: [
        { day: 'Monday', startTime: '09:00', endTime: '17:00' },
        { day: 'Tuesday', startTime: '09:00', endTime: '17:00' },
        { day: 'Wednesday', startTime: '09:00', endTime: '17:00' },
        { day: 'Thursday', startTime: '09:00', endTime: '17:00' },
        { day: 'Friday', startTime: '09:00', endTime: '15:00' },
      ],
      slotDurationMinutes: 30,
    },
    {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@hospital.com',
      specialization: 'Dermatology',
      bio: 'Board-certified dermatologist specializing in skin conditions, cosmetic procedures, and skin cancer prevention.',
      consultationFee: 150.00,
      workingHours: [
        { day: 'Monday', startTime: '10:00', endTime: '18:00' },
        { day: 'Tuesday', startTime: '10:00', endTime: '18:00' },
        { day: 'Wednesday', startTime: '10:00', endTime: '18:00' },
        { day: 'Thursday', startTime: '10:00', endTime: '18:00' },
        { day: 'Friday', startTime: '10:00', endTime: '16:00' },
      ],
      slotDurationMinutes: 30,
    },
    {
      firstName: 'Michael',
      lastName: 'Davis',
      email: 'michael.davis@hospital.com',
      specialization: 'Neurology',
      bio: 'Neurologist with expertise in treating brain and nervous system disorders including migraines, epilepsy, and stroke.',
      consultationFee: 250.00,
      workingHours: [
        { day: 'Monday', startTime: '08:00', endTime: '16:00' },
        { day: 'Tuesday', startTime: '08:00', endTime: '16:00' },
        { day: 'Wednesday', startTime: '08:00', endTime: '16:00' },
        { day: 'Thursday', startTime: '08:00', endTime: '16:00' },
        { day: 'Friday', startTime: '08:00', endTime: '14:00' },
      ],
      slotDurationMinutes: 45,
    },
    {
      firstName: 'Emily',
      lastName: 'Wilson',
      email: 'emily.wilson@hospital.com',
      specialization: 'Pediatrics',
      bio: 'Pediatrician dedicated to providing comprehensive healthcare for infants, children, and adolescents.',
      consultationFee: 120.00,
      workingHours: [
        { day: 'Monday', startTime: '09:00', endTime: '17:00' },
        { day: 'Tuesday', startTime: '09:00', endTime: '17:00' },
        { day: 'Wednesday', startTime: '09:00', endTime: '17:00' },
        { day: 'Thursday', startTime: '09:00', endTime: '17:00' },
        { day: 'Friday', startTime: '09:00', endTime: '15:00' },
        { day: 'Saturday', startTime: '09:00', endTime: '13:00' },
      ],
      slotDurationMinutes: 30,
    },
    {
      firstName: 'Robert',
      lastName: 'Brown',
      email: 'robert.brown@hospital.com',
      specialization: 'Orthopedics',
      bio: 'Orthopedic surgeon specializing in bone, joint, and muscle disorders with expertise in sports medicine.',
      consultationFee: 180.00,
      workingHours: [
        { day: 'Monday', startTime: '07:00', endTime: '15:00' },
        { day: 'Tuesday', startTime: '07:00', endTime: '15:00' },
        { day: 'Wednesday', startTime: '07:00', endTime: '15:00' },
        { day: 'Thursday', startTime: '07:00', endTime: '15:00' },
        { day: 'Friday', startTime: '07:00', endTime: '13:00' },
      ],
      slotDurationMinutes: 30,
    },
  ];

  const doctors = doctorRepository.create(doctorsData);
  await doctorRepository.save(doctors);

  console.log('✅ Database seeded successfully with sample doctors');
}
