import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Doctor } from '../entities/doctor.entity';
import { Appointment } from '../entities/appointment.entity';
import { seedDatabase } from './seeds';

async function runSeeds() {
  const configService = new ConfigService();
  
  const dataSource = new DataSource({
    type: 'postgres',
    host: configService.get('DB_HOST') || 'localhost',
    port: +configService.get('DB_PORT') || 5432,
    username: configService.get('DB_USERNAME') || 'postgres',
    password: configService.get('DB_PASSWORD') || 'password',
    database: configService.get('DB_NAME') || 'doctor_appointment_booking',
    entities: [Doctor, Appointment],
    synchronize: true,
  });

  try {
    await dataSource.initialize();
    console.log('✅ Database connection established');

    await seedDatabase(dataSource);
    
    await dataSource.destroy();
    console.log('✅ Seeding completed successfully');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
}

runSeeds();
