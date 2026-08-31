import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Group } from './groups/entities/group.entity';
import { BuyingList } from './buying-list/entities/buying-list.entity';
import { Item } from './item/entities/item.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BuyingListModule } from './buying-list/buying-list.module';
import { GroupsModule } from './groups/groups.module';
import { ItemModule } from './item/item.module';

@Module({
    imports: [
        UsersModule,
        GroupsModule,
        BuyingListModule,
        ItemModule,
        ConfigModule.forRoot({
            envFilePath: ['.env', '.env.development.local'],
            isGlobal: true,
        }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get('DB_HOST'),
                port: Number(configService.get('DB_PORT')),
                username: configService.get('DB_USERNAME'),
                password: configService.get('DB_PASSWORD'),
                database: configService.get('DB_NAME'),
                entities: [User, Group, BuyingList, Item],
                synchronize: configService.get('DEVELOPMENT') === 'true',
            }),
        }),
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
