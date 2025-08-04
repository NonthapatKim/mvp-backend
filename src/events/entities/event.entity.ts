import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Session } from '../../entities/session.entity';
import { TicketType } from '../../entities/tickettype.entity';

@Entity('events')
export class Events {
  @PrimaryGeneratedColumn('uuid')
  event_id: string;

  @Column({ type: 'char', length: 36 })
  event_type_id: string;

  @Column()
  event_name: string;

  @Column()
  event_image_url: string;

  @Column()
  event_artist: string;

  @Column()
  event_venue: string;

  @Column({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @OneToMany(() => Session, (session) => session.event)
  sessions: Session[];

  @OneToMany(() => TicketType, (ticketType) => ticketType.event)
  ticket_types: TicketType[];
}
