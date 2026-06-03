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
} from '@nestjs/common';
import { EpisodesService } from './episodes.service';
import { ConfigService } from 'src/config/config.service';

@Controller('episodes')
export class EpisodesController {
  constructor(
    private episodesService: EpisodesService,
    // private configService: ConfigService,
  ) {}
  //   get query params
  @Get()
  findAll(@Query('sort') sort: 'asc' | 'desc' = 'desc') {
    console.log(sort);
    return this.episodesService.findAll();
  }

  @Get('featured')
  findfeatured() {
    return 'featured episode';
  }

  //   get id from params
  @Get(':id')
  findOne(@Param() id: string) {
    console.log(id);
    return 'one episode';
  }

  //    get input from body
  @Post()
  create(@Body() input: any) {
    console.log(input);
    return 'new episode';
  }
}
