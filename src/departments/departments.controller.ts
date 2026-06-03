import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { DepartmentsService } from './departments.service';
import { Department } from './schemas/departments.schema';

@Controller('departments')
export class DepartmentsController {
  constructor(private departmentsService: DepartmentsService) {}

  @Get()
  findAll() {
    return this.departmentsService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.departmentsService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Department>) {
    return this.departmentsService.create(data);
  }
}
