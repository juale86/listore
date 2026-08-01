import { Module } from '@nestjs/common';
import { BuyingListService } from './buying-list.service';
import { BuyingListGateway } from './buying-list.gateway';

@Module({
    providers: [BuyingListGateway, BuyingListService],
})
export class BuyingListModule {}
