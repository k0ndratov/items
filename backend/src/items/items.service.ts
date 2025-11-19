import { Injectable } from '@nestjs/common';
import { InjectModel, InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { QueryTypes } from 'sequelize';
import { Item } from './item.model';
import { GetItemsDto } from './dto/get-items.dto';

export interface ItemRow {
  id: number;
  name: string;
  created_at: Date;
}

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item)
    private itemModel: typeof Item,
    @InjectConnection()
    private sequelize: Sequelize,
  ) {}

  async findAll(
    dto: GetItemsDto,
  ): Promise<{ items: ItemRow[]; total: number }> {
    const { limit, offset } = dto;

    const [items, countResult] = await Promise.all([
      this.sequelize.query<ItemRow>(
        'SELECT id, name, created_at FROM items ORDER BY id LIMIT $1 OFFSET $2',
        { bind: [limit, offset], type: QueryTypes.SELECT },
      ),
      this.sequelize.query<{ count: string }>(
        'SELECT COUNT(*) as count FROM items',
        { type: QueryTypes.SELECT },
      ),
    ]);

    return { items, total: parseInt(countResult[0].count, 10) };
  }
}
