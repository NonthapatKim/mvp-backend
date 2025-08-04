import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Events } from '../events/entities/event.entity';

@Entity('sessions')
export class Session {
  @PrimaryGeneratedColumn('uuid')
  session_id: string;

  @Column()
  event_id: string;

  @ManyToOne(() => Events, (event) => event.sessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'event_id' })
  event: Events;

  @Column({ type: 'timestamp' })
  start_time: Date;

  @Column({ type: 'timestamp', nullable: true })
  end_time: Date;
}
