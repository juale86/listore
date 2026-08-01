import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Group } from './groups/entities/group.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BuyingListModule } from './buying-list/buying-list.module';
import { GroupsModule } from './groups/groups.module';

@Module({
    imports: [
        UsersModule,
        GroupsModule,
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
                entities: [User, Group],
                synchronize: configService.get('DEVELOPMENT') === 'true',
            }),
        }),
        BuyingListModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
