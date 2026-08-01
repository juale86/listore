import { Test, TestingModule } from '@nestjs/testing';
import { BuyingListService } from './buying-list.service';

describe('BuyingListService', () => {
    let service: BuyingListService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [BuyingListService],
        }).compile();

        service = module.get<BuyingListService>(BuyingListService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
