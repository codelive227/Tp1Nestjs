import strict from "assert/strict";
import { Entity, PrimaryGeneratedColumn, Column,  } from "typeorm";


@Entity('task')
export class Task {
    @PrimaryGeneratedColumn()
    id: number;

    @Column( {length: 255 } )
    titre: string

    @Column({ length: 255 })
    description: string

    @Column({ default: false})
    done: boolean

}
