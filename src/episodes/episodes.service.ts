import { Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Episode } from './schemas/episode.schema';
import { Connection } from 'mongoose';

@Injectable()
export class EpisodesService {
  constructor(
    @InjectModel(Episode.name) private episodeModel: Model<Episode>,
    @InjectConnection() private connection: Connection,
  ) {}
  findAll() {
    return this.episodeModel.find().exec();
  }

  create(data: Partial<Episode>) {
    return this.episodeModel.create(data);
  }
}
