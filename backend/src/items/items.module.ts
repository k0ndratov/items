import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Item } from './item.model';
import { ItemsService } from './items.service';
import { ItemsController } from './items.controller';
import { SeedService } from './seed.service';

@Module({
  imports: [SequelizeModule.forFeature([Item])],
  controllers: [ItemsController],
  providers: [ItemsService, SeedService],
  exports: [ItemsService],
})
export class ItemsModule {}
