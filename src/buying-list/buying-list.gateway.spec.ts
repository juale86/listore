import { Test, TestingModule } from '@nestjs/testing';
import { BuyingListGateway } from './buying-list.gateway';
import { BuyingListService } from './buying-list.service';

describe('BuyingListGateway', () => {
    let gateway: BuyingListGateway;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [BuyingListGateway, BuyingListService],
        }).compile();

        gateway = module.get<BuyingListGateway>(BuyingListGateway);
    });

    it('should be defined', () => {
        expect(gateway).toBeDefined();
    });
});
