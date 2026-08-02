import { forwardRef, Module } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { GroupsController } from './groups.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Group } from './entities/group.entity';
import { BuyingListModule } from '../buying-list/buying-list.module';

@Module({
    controllers: [GroupsController],
    providers: [GroupsService],
    imports: [
        TypeOrmModule.forFeature([Group]),
        forwardRef(() => BuyingListModule),
    ],
})
export class GroupsModule {}
