import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum TicketStatus {
  Open = 'open',
  InProgress = 'in_progress',
  Done = 'done',
}

export enum TicketPriority {
  Low = 'low',
  Medium = 'medium',
  High = 'high',
}

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({
    type: 'simple-enum',
    enum: TicketStatus,
    default: TicketStatus.Open,
  })
  status!: TicketStatus;

  @Column({ type: 'simple-enum', enum: TicketPriority })
  priority!: TicketPriority;

  @Column({ type: 'text', nullable: true })
  assignee?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
