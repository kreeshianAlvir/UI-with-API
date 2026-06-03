import { Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { Department } from './schemas/departments.schema';
import { UserProfile } from '../user-profile/schemas/user-profile.schema';

@Injectable()
export class DepartmentsService {
  constructor(
    @InjectModel(Department.name) private departmentModel: Model<Department>,
    @InjectModel(UserProfile.name) private userProfileModel: Model<UserProfile>,
    @InjectConnection() private connection: Connection,
  ) {
    if (this.connection.readyState !== 1) {
      throw new Error('Connection to MongoDB failed');
    }

    console.log('connection is successful');
  }

  async findAll() {
    // get all users
    const users = await this.userProfileModel
      .find()
      .select('departmentId')
      .lean()
      .exec();
    const departments = await this.departmentModel.find().lean().exec();
    const [usersList, departmentsList] = await Promise.all([
      users,
      departments,
    ]);

    const countByDept = new Map<string, number>();
    for (const user of usersList) {
      if (user.departmentId) {
        countByDept.set(
          user.departmentId,
          (countByDept.get(user.departmentId) || 0) + 1,
        );
      }
    }

    const result = departmentsList.map((department) => ({
      departmentId: department._id,
      departmentName: department.name,
      userCount: countByDept.get(department._id.toString()) || 0,
    }));

    return result;
  }

  create(data: Partial<Department>) {
    return this.departmentModel.create(data);
  }

  findOne(id: string) {
    return this.departmentModel.findById(id).exec();
  }

  update(id: string, data: Partial<Department>) {
    return this.departmentModel
      .findByIdAndUpdate(id, data, { new: false })
      .exec();
  }

  delete(id: string) {
    return this.departmentModel.findByIdAndDelete(id).exec();
  }
}
