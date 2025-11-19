import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { ItemsService } from './items.service';
import { Item } from './item.model';

describe('ItemsService', () => {
  let service: ItemsService;

  const mockItemModel = {
    findAndCountAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ItemsService,
        {
          provide: getModelToken(Item),
          useValue: mockItemModel,
        },
      ],
    }).compile();

    service = module.get<ItemsService>(ItemsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return items and total count', async () => {
      const mockItems = [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' },
      ];
      mockItemModel.findAndCountAll.mockResolvedValue({
        rows: mockItems,
        count: 2,
      });

      const result = await service.findAll({ limit: 10, offset: 0 });

      expect(result).toEqual({ items: mockItems, total: 2 });
      expect(mockItemModel.findAndCountAll).toHaveBeenCalledWith({
        limit: 10,
        offset: 0,
        order: [['id', 'ASC']],
      });
    });

    it('should use default values', async () => {
      mockItemModel.findAndCountAll.mockResolvedValue({
        rows: [],
        count: 0,
      });

      const result = await service.findAll({ limit: 100, offset: 0 });

      expect(result).toEqual({ items: [], total: 0 });
    });
  });
});
