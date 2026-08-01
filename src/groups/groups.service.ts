import { Injectable } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';

@Injectable()
export class GroupsService {
    create(createGroupDto: CreateGroupDto) {
        return 'This action adds a new group';
    }

    findAll() {
        return `This action returns all groups`;
    }

    findOne(id: string) {
        return `This action returns a #${id} group`;
    }

    update(id: string, updateGroupDto: UpdateGroupDto) {
        return `This action updates a #${id} group`;
    }

    remove(id: string) {
        return `This action removes a #${id} group`;
    }
}
