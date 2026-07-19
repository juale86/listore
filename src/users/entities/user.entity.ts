import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    BeforeInsert,
    BeforeUpdate,
    AfterLoad,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';
import bcrypt from 'bcrypt';

@Entity({ name: 'users' })
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true, nullable: false })
    name: string;

    @Column({ select: false, nullable: false, type: 'varchar', length: 60 })
    password: string;

    @Column({ unique: true, nullable: false })
    email: string;

    @DeleteDateColumn({ type: 'timestamp', nullable: true })
    deletedUserAt: Date;

    // @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @UpdateDateColumn({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;

    private originalPassword: string | undefined;

    @AfterLoad()
    retrieveOriginalPassword(): void {
        this.originalPassword = this.password;
    }

    @BeforeInsert()
    @BeforeUpdate()
    async updatePassword(): Promise<void> {
        if (this.password !== this.originalPassword) {
            const saltRounds = 10;
            const hashedPassword: string = await bcrypt.hash(
                this.password,
                saltRounds,
            );
            if (typeof hashedPassword !== 'string') {
                throw new Error('bcrypt.hash returned non-string');
            }
            this.password = hashedPassword;
        }
    }
}
