import { PartialType } from '@nestjs/mapped-types';
import { CreateBuyingListDto } from './create-buying-list.dto';

export class UpdateBuyingListDto extends PartialType(CreateBuyingListDto) {
    id: string;
}
