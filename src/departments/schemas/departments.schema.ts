import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DocumentDocument = HydratedDocument<Department>;

@Schema({ collection: 'department' })
export class Department {
  @Prop()
  name: string;
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);
