import { Test, TestingModule } from '@nestjs/testing';
import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';

describe('ItemsController', () => {
  let controller: ItemsController;

  const mockItemsService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemsController],
      providers: [
        {
          provide: ItemsService,
          useValue: mockItemsService,
        },
      ],
    }).compile();

    controller = module.get<ItemsController>(ItemsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return items and total', async () => {
      const mockResult = {
        items: [{ id: 1, name: 'Item 1' }],
        total: 1,
      };
      mockItemsService.findAll.mockResolvedValue(mockResult);

      const result = await controller.findAll({ limit: 10, offset: 0 });

      expect(result).toEqual(mockResult);
      expect(mockItemsService.findAll).toHaveBeenCalledWith({
        limit: 10,
        offset: 0,
      });
    });
  });
});
