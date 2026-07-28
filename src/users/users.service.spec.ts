import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

describe('UsersService', () => {
    let service: UsersService;
    let repository: {
        create: jest.Mock;
        find: jest.Mock;
        findOne: jest.Mock;
        save: jest.Mock;
        softDelete: jest.Mock;
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UsersService,
                {
                    provide: getRepositoryToken(User),
                    useValue: {
                        create: jest.fn(),
                        find: jest.fn(),
                        findOne: jest.fn(),
                        save: jest.fn(),
                        softDelete: jest.fn(),
                    },
                },
            ],
        }).compile();

        service = module.get<UsersService>(UsersService);
        repository = module.get(getRepositoryToken(User));
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    it('should create a user from a DTO', () => {
        const createUserDto: CreateUserDto = {
            name: 'Ana',
            email: 'ana@example.com',
            password: 'secret',
        };
        const createdUser = { id: '1', ...createUserDto } as User;
        repository.create.mockReturnValue(createdUser);

        const result = service.create(createUserDto);

        expect(result).toEqual(createdUser);
        expect(repository.create).toHaveBeenCalledWith(createUserDto);
    });

    it('should return all users with selected fields', async () => {
        const users = [{ id: '1', name: 'Ana', email: 'ana@example.com' }];
        repository.find.mockResolvedValue(users);

        await expect(service.findAll()).resolves.toEqual(users);
        expect(repository.find).toHaveBeenCalledWith({
            select: { id: true, email: true, name: true },
        });
    });

    it('should return one user when found', async () => {
        const user = { id: '1', name: 'Ana', email: 'ana@example.com' } as User;
        repository.findOne.mockResolvedValue(user);

        await expect(service.findOne('1')).resolves.toEqual(user);
        expect(repository.findOne).toHaveBeenCalledWith({
            where: { id: '1' },
            select: { id: true, email: true, name: true },
        });
    });

    it('should throw an error when a user is not found', async () => {
        repository.findOne.mockResolvedValue(null);

        await expect(service.findOne('missing-id')).rejects.toThrow(
            'User with ID missing-id not found',
        );
    });

    it('should update a user and persist the id', async () => {
        const existingUser = {
            id: '1',
            name: 'Ana',
            email: 'ana@example.com',
            password: 'secret',
        } as User;
        const updateUserDto: UpdateUserDto = { name: 'Ana Updated' };
        const updatedUser = { ...existingUser, ...updateUserDto } as User;

        repository.findOne.mockResolvedValue(existingUser);
        repository.save.mockResolvedValue(updatedUser);

        await expect(service.update('1', updateUserDto)).resolves.toEqual(
            updatedUser,
        );
        expect(repository.findOne).toHaveBeenCalledWith({
            where: { id: '1' },
            select: { id: true, email: true, password: true, name: true },
        });
        expect(repository.save).toHaveBeenCalledWith({
            ...updateUserDto,
        });
    });

    it('should remove a user using soft delete', async () => {
        const existingUser = {
            id: '1',
            name: 'Ana',
            email: 'ana@example.com',
            password: 'secret',
        } as User;
        const deleteResult = { affected: 1 };

        repository.findOne.mockResolvedValue(existingUser);
        repository.softDelete.mockResolvedValue(deleteResult);

        await expect(service.remove('1')).resolves.toEqual(deleteResult);
        expect(repository.findOne).toHaveBeenCalledWith({ where: { id: '1' } });
        expect(repository.softDelete).toHaveBeenCalledWith('1');
    });

    it('should throw when trying to remove a non-existing user', async () => {
        repository.findOne.mockResolvedValue(null);

        await expect(service.remove('missing-id')).rejects.toThrow(
            'User with ID missing-id not found',
        );
    });
});
