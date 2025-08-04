import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Events } from '../events/entities/event.entity';

@Entity('ticket_types')
export class TicketType {
  @PrimaryGeneratedColumn('uuid')
  ticket_type_id: string;

  @Column()
  event_id: string;

  @ManyToOne(() => Events, (event) => event.ticket_types, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'event_id' })
  event: Events;

  @Column()
  type_name: string;

  @Column()
  price: string;

  @Column()
  quantity: string;
}
