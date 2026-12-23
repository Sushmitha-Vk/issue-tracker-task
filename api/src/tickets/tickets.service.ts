import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from './ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';

/**
 * The repository is already injected for you. Put ALL business logic in here
 * (not in the controller). Throw NotFoundException for a missing id — Nest turns
 * it into a 404 automatically.
 */
@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketsRepo: Repository<Ticket>,
  ) {}

  // TODO: create(dto) -> save and return the new ticket
  // TODO: findAll(filters) -> support ?status= ?priority= ?search=
  // TODO: findOne(id) -> return one or throw NotFoundException
  // TODO: update(id, dto) -> partial update
  // TODO: remove(id) -> delete or throw NotFoundException
  // TODO: stats() -> counts by status and by priority, plus total,
  //        with every bucket present even when 0.

  // Sample so the app boots and you can confirm the repo is wired:
  async ping(): Promise<{ ok: true; count: number }> {
    const count = await this.ticketsRepo.count();
    return { ok: true, count };
  }
}
