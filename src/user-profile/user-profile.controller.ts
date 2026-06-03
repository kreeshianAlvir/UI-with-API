import {
  Controller,
  Get,
  Post,
  Query,
  Body,
  Param,
  HttpException,
  HttpStatus,
  NotFoundException,
  Put,
  Delete,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UserProfileService } from './user-profile.service';
import { ConfigService } from 'src/config/config.service';
import { UserProfile } from './schemas/user-profile.schema';
import { CreateUserProfileDto } from './dto/create-user-profile.dto';

@Controller('userProfile')
export class UserProfileController {
  constructor(
    private userProfileService: UserProfileService,
    // private configService: ConfigService,
  ) {}
  //   get query params
  @Get()
  findAll(@Query('sort') sort: 'asc' | 'desc' = 'desc') {
    return this.userProfileService.findAll();
  }

  // find user by department
  @Get('/department/:departmentId')
  findByDepartment(@Param('departmentId') departmentId: string) {
    return this.userProfileService.findByDepartment(departmentId);
  }

  //   get id from params
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.userProfileService.findOne(id);
  }

  //    get input from body
  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  create(@Body() input: CreateUserProfileDto) {
    console.log(input);
    return this.userProfileService.create(input);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() input: Partial<UserProfile>) {
    return this.userProfileService.update(id, input);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userProfileService.delete(id);
  }
}
