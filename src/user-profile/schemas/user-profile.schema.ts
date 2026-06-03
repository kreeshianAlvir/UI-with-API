import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserProfileDocument = HydratedDocument<UserProfile>;

@Schema({ collection: 'UserProfile' })
export class UserProfile {
  @Prop()
  name?: string;

  @Prop()
  email?: string;

  @Prop()
  age?: number;

  @Prop()
  hobbies?: string[];

  @Prop()
  departmentId?: string;
}

export const UserProfileSchema = SchemaFactory.createForClass(UserProfile);
