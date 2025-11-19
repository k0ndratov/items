import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Item } from './item.model';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(Item)
    private itemModel: typeof Item,
  ) {}

  async onModuleInit() {
    await this.seed();
  }

  async seed() {
    const count = await this.itemModel.count();

    if (count >= 50000) {
      this.logger.log(`Database already has ${count} items, skipping seed`);
      return;
    }

    this.logger.log('Seeding database with 50000 items...');

    // Clear existing data
    await this.itemModel.destroy({ where: {}, truncate: true });

    // Insert in batches for better performance
    const batchSize = 1000;
    const totalItems = 50000;

    for (let i = 0; i < totalItems; i += batchSize) {
      const items = [];
      for (let j = 0; j < batchSize && i + j < totalItems; j++) {
        items.push({
          name: `Item ${i + j + 1}`,
          createdAt: new Date(),
        });
      }
      await this.itemModel.bulkCreate(items);

      if ((i + batchSize) % 10000 === 0) {
        this.logger.log(
          `Inserted ${Math.min(i + batchSize, totalItems)} items...`,
        );
      }
    }

    this.logger.log('Seeding completed: 50000 items created');
  }
}
