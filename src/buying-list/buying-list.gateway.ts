import {
    WebSocketGateway,
    SubscribeMessage,
    MessageBody,
} from '@nestjs/websockets';
import { BuyingListService } from './buying-list.service';
import { CreateBuyingListDto } from './dto/create-buying-list.dto';
import { UpdateBuyingListDto } from './dto/update-buying-list.dto';

@WebSocketGateway()
export class BuyingListGateway {
    constructor(private readonly buyingListService: BuyingListService) {}

    @SubscribeMessage('createBuyingList')
    create(@MessageBody() createBuyingListDto: CreateBuyingListDto) {
        return this.buyingListService.create(createBuyingListDto);
    }

    @SubscribeMessage('findAllBuyingList')
    findAll() {
        return this.buyingListService.findAll();
    }

    @SubscribeMessage('findOneBuyingList')
    findOne(@MessageBody() id: string) {
        return this.buyingListService.findOne(id);
    }

    @SubscribeMessage('updateBuyingList')
    update(@MessageBody() updateBuyingListDto: UpdateBuyingListDto) {
        return this.buyingListService.update(
            updateBuyingListDto.id,
            updateBuyingListDto,
        );
    }

    @SubscribeMessage('removeBuyingList')
    remove(@MessageBody() id: string) {
        return this.buyingListService.remove(id);
    }
}
