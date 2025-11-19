import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken, getConnectionToken } from '@nestjs/sequelize';
import { ItemsService } from './items.service';
import { Item } from './item.model';

describe('ItemsService', () => {
  let service: ItemsService;

  const mockItemModel = {};

  const mockSequelize = {
    query: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ItemsService,
        {
          provide: getModelToken(Item),
          useValue: mockItemModel,
        },
        {
          provide: getConnectionToken(),
          useValue: mockSequelize,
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
        { id: 1, name: 'Item 1', created_at: new Date() },
        { id: 2, name: 'Item 2', created_at: new Date() },
      ];

      mockSequelize.query
        .mockResolvedValueOnce(mockItems)
        .mockResolvedValueOnce([{ count: '2' }]);

      const result = await service.findAll({ limit: 10, offset: 0 });

      expect(result).toEqual({ items: mockItems, total: 2 });
      expect(mockSequelize.query).toHaveBeenCalledTimes(2);
    });

    it('should use default values', async () => {
      mockSequelize.query
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([{ count: '0' }]);

      const result = await service.findAll({ limit: 100, offset: 0 });

      expect(result).toEqual({ items: [], total: 0 });
    });
  });
});
