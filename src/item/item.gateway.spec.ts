import { Test, TestingModule } from '@nestjs/testing';
import { ItemGateway } from './item.gateway';
import { ItemService } from './item.service';

describe('ItemGateway', () => {
    let gateway: ItemGateway;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [ItemGateway, ItemService],
        }).compile();

        gateway = module.get<ItemGateway>(ItemGateway);
    });

    it('should be defined', () => {
        expect(gateway).toBeDefined();
    });
});
