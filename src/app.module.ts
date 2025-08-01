import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DoctorController } from './controllers/doctor.controller';
import { AppointmentController } from './controllers/appointment.controller';
import { DoctorService } from './services/doctor.service';
import { AppointmentService } from './services/appointment.service';
import { Doctor } from './entities/doctor.entity';
import { Appointment } from './entities/appointment.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [Doctor, Appointment],
        synchronize: true, // Only for development
        logging: false,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([Doctor, Appointment]),
  ],
  controllers: [AppController, DoctorController, AppointmentController],
  providers: [AppService, DoctorService, AppointmentService],
})
export class AppModule {}
