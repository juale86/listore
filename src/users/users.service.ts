import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}
    create(createUserDto: CreateUserDto) {
        const user = this.userRepository.create(createUserDto);
        const newUser = this.userRepository.save(user);
        return newUser;
    }

    async findAll() {
        const users = await this.userRepository.find({
            select: { id: true, email: true, name: true },
        });
        return users;
    }

    async findOne(id: string): Promise<User | null> {
        const user = await this.userRepository.findOne({
            where: { id },
            select: { id: true, email: true, name: true },
        });
        if (!user) {
            throw new Error(`User with ID ${id} not found`);
        }
        return user;
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        const userId = await this.userRepository.findOne({
            where: { id },
            select: { id: true, email: true, password: true, name: true },
        });
        if (!userId) {
            throw new Error(`User with ID ${userId} not found`);
        }
        const user = this.userRepository.save(updateUserDto);
        return user;
    }

    async remove(id: string) {
        const user = await this.userRepository.findOne({
            where: { id },
        });
        if (!user) {
            throw new Error(`User with ID ${id} not found`);
        }
        const userDeleted = await this.userRepository.softDelete(id);
        return userDeleted;
    }
}
