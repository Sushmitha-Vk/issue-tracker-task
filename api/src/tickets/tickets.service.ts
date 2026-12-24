import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { Ticket, TicketPriority, TicketStatus } from './ticket.entity';

export interface TicketFilters {
  status?: TicketStatus;
  priority?: TicketPriority;
  search?: string;
}

export interface TicketStats {
  total: number;
  byStatus: Record<TicketStatus, number>;
  byPriority: Record<TicketPriority, number>;
}

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketsRepo: Repository<Ticket>,
  ) {}

  create(dto: CreateTicketDto): Promise<Ticket> {
    return this.ticketsRepo.save(this.ticketsRepo.create(dto));
  }

  findAll(filters: TicketFilters): Promise<Ticket[]> {
    const query = this.ticketsRepo.createQueryBuilder('ticket');

    if (filters.status) {
      query.andWhere('ticket.status = :status', { status: filters.status });
    }

    if (filters.priority) {
      query.andWhere('ticket.priority = :priority', {
        priority: filters.priority,
      });
    }

    if (filters.search) {
      query.andWhere('LOWER(ticket.title) LIKE LOWER(:search)', {
        search: `%${filters.search}%`,
      });
    }

    return query.getMany();
  }

  async findOne(id: string): Promise<Ticket> {
    const ticket = await this.ticketsRepo.findOne({ where: { id } });

    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    return ticket;
  }

  async update(id: string, dto: UpdateTicketDto): Promise<Ticket> {
    const ticket = await this.findOne(id);
    this.ticketsRepo.merge(ticket, dto);
    return this.ticketsRepo.save(ticket);
  }

  async remove(id: string): Promise<Ticket> {
    const ticket = await this.findOne(id);
    return this.ticketsRepo.remove(ticket);
  }

  async stats(): Promise<TicketStats> {
    const [total, statusCounts, priorityCounts] = await Promise.all([
      this.ticketsRepo.count(),
      this.ticketsRepo
        .createQueryBuilder('ticket')
        .select('ticket.status', 'status')
        .addSelect('COUNT(ticket.id)', 'count')
        .groupBy('ticket.status')
        .getRawMany<{ status: TicketStatus; count: string }>(),
      this.ticketsRepo
        .createQueryBuilder('ticket')
        .select('ticket.priority', 'priority')
        .addSelect('COUNT(ticket.id)', 'count')
        .groupBy('ticket.priority')
        .getRawMany<{ priority: TicketPriority; count: string }>(),
    ]);

    const byStatus: Record<TicketStatus, number> = {
      [TicketStatus.Open]: 0,
      [TicketStatus.InProgress]: 0,
      [TicketStatus.Done]: 0,
    };
    const byPriority: Record<TicketPriority, number> = {
      [TicketPriority.Low]: 0,
      [TicketPriority.Medium]: 0,
      [TicketPriority.High]: 0,
    };

    for (const row of statusCounts) {
      byStatus[row.status] = Number(row.count);
    }

    for (const row of priorityCounts) {
      byPriority[row.priority] = Number(row.count);
    }

    return { total, byStatus, byPriority };
  }
}
