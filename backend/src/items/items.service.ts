import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Item } from './item.model';
import { GetItemsDto } from './dto/get-items.dto';

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item)
    private itemModel: typeof Item,
  ) {}

  async findAll(dto: GetItemsDto): Promise<{ items: Item[]; total: number }> {
    const { limit, offset } = dto;

    const { rows: items, count: total } = await this.itemModel.findAndCountAll({
      limit,
      offset,
      order: [['id', 'ASC']],
    });

    return { items, total };
  }
}
