import { Injectable } from '@nestjs/common';
import { CreateBuyingListDto } from './dto/create-buying-list.dto';
import { UpdateBuyingListDto } from './dto/update-buying-list.dto';

@Injectable()
export class BuyingListService {
    create(createBuyingListDto: CreateBuyingListDto) {
        return 'This action adds a new buyingList';
    }

    findAll() {
        return `This action returns all buyingList`;
    }

    findOne(id: string) {
        return `This action returns a #${id} buyingList`;
    }

    update(id: string, updateBuyingListDto: UpdateBuyingListDto) {
        return `This action updates a #${id} buyingList`;
    }

    remove(id: string) {
        return `This action removes a #${id} buyingList`;
    }
}
