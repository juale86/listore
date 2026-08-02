import { Module } from '@nestjs/common';
import { ItemService } from './item.service';
import { ItemGateway } from './item.gateway';

@Module({
    providers: [ItemGateway, ItemService],
})
export class ItemModule {}
