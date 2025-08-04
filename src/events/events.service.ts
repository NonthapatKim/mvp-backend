import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Events } from './entities/event.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Events)
    private readonly eventRepository: Repository<Events>,
  ) {}

  async findAllWithSessionsStartTime() {
    const events = await this.eventRepository.find({
      relations: ['sessions', 'ticket_types'],
      order: { createdAt: 'DESC' },
    });

    // map response เฉพาะข้อมูลที่ต้องการ
    return events.map((event) => ({
      event_id: event.event_id,
      event_type_id: event.event_type_id,
      event_name: event.event_name,
      event_image_url: event.event_image_url,
      event_artist: event.event_artist,
      event_venue: event.event_venue,
      sessions: event.sessions.map((session) => ({
        session_id: session.session_id,
        start_time: session.start_time,
      })),
      ticket_types: event.ticket_types.map((ticketType) => ({
        ticket_type_id: ticketType.ticket_type_id,
        event_id: ticketType.event_id,
        type_name: ticketType.type_name,
        price: ticketType.price,
        quantity: ticketType.quantity,
      })),
    }));
  }
}
