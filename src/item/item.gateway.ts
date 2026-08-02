import {
    WebSocketGateway,
    SubscribeMessage,
    MessageBody,
} from '@nestjs/websockets';
import { ItemService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@WebSocketGateway()
export class ItemGateway {
    constructor(private readonly itemService: ItemService) {}

    @SubscribeMessage('createItem')
    create(@MessageBody() createItemDto: CreateItemDto) {
        return this.itemService.create(createItemDto);
    }

    @SubscribeMessage('findAllItem')
    findAll() {
        return this.itemService.findAll();
    }

    @SubscribeMessage('findOneItem')
    findOne(@MessageBody() id: number) {
        return this.itemService.findOne(id);
    }

    @SubscribeMessage('updateItem')
    update(@MessageBody() updateItemDto: UpdateItemDto) {
        return this.itemService.update(updateItemDto.id, updateItemDto);
    }

    @SubscribeMessage('removeItem')
    remove(@MessageBody() id: number) {
        return this.itemService.remove(id);
    }
}
