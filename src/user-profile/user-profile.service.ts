import {
  Injectable,
  NotFoundException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { UserProfile } from './schemas/user-profile.schema';
import { CreateUserProfileDto } from './dto/create-user-profile.dto';

@Injectable()
export class UserProfileService {
  constructor(
    @InjectModel(UserProfile.name) private userProfileModel: Model<UserProfile>,
    @InjectConnection() private connection: Connection,
  ) {
    if (this.connection.readyState !== 1) {
      throw new Error('Connection to MongoDB failed');
    }

    console.log('connection is successful');
  }

  findAll(limit: number = 10, page: number = 1) {
    return this.userProfileModel.find().limit(limit).exec();
  }

  create(data: CreateUserProfileDto) {
    return this.userProfileModel.create(data);
  }

  async findOne(id: string) {
    const profile = await this.userProfileModel.findById(id).exec();
    return profile;
  }

  update(id: string, data: Partial<UserProfile>) {
    return this.userProfileModel
      .findByIdAndUpdate(id, data, { new: false })
      .exec();
  }

  delete(id: string) {
    return this.userProfileModel.findByIdAndDelete(id).exec();
  }

  async findByDepartment(departmentId: string) {
    const department = await this.userProfileModel
      .find({ departmentId })
      .exec();

    if (!department.length)
      throw new NotFoundException('No users found in this department');
    return department;
  }
}
