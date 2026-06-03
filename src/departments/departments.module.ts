import { Module } from '@nestjs/common';
import { InjectConnection, MongooseModule } from '@nestjs/mongoose';
import { Department, DepartmentSchema } from './schemas/departments.schema';
import { DepartmentsService } from './departments.service';
import { DepartmentsController } from './departments.controller';
import { Connection } from 'mongoose';
import { ConfigModule } from 'src/config/config.module';
import {
  UserProfile,
  UserProfileSchema,
} from 'src/user-profile/schemas/user-profile.schema';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forFeature([
      { name: Department.name, schema: DepartmentSchema },
      { name: UserProfile.name, schema: UserProfileSchema },
    ]),
  ],
  providers: [DepartmentsService],
  controllers: [DepartmentsController],
})
export class DepartmentsModule {}
