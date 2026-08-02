import {
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    UpdateDateColumn,
    PrimaryGeneratedColumn,
    Column,
    ManyToMany,
    OneToMany,
    JoinTable,
    Relation,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { BuyingList } from '../../buying-list/entities/buying-list.entity';

@Entity()
export class Group {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @OneToMany(() => BuyingList, (buyingList) => buyingList.group)
    buyingLists: Relation<BuyingList>[];

    @ManyToMany(() => User, (user) => user.groups)
    @JoinTable()
    users: User[];

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @UpdateDateColumn({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;

    @DeleteDateColumn({ type: 'timestamp', nullable: true })
    deletedUserAt: Date;
}
