import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    Relation,
} from 'typeorm';
import { Group } from '../../groups/entities/group.entity';

@Entity()
export class BuyingList {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ type: 'boolean', nullable: true })
    inCart: boolean;

    @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
    price: number;

    @ManyToOne(() => Group, (group) => group.buyingLists, {
        onDelete: 'CASCADE',
        nullable: true,
    })
    group: Relation<Group>;

    @Column({ type: 'boolean', nullable: true })
    isActive: boolean;

    @Column({ type: 'text', nullable: false })
    owner: string;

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
