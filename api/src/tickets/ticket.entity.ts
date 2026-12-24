import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';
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
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ minLength: 3, maxLength: 120 })
  @Column({ length: 120 })
  title!: string;

  @ApiPropertyOptional({ maxLength: 2000 })
  @Column({ type: 'text', nullable: true })
  description?: string;

  @ApiProperty({ enum: TicketStatus, default: TicketStatus.Open })
  @Column({
    type: 'simple-enum',
    enum: TicketStatus,
    default: TicketStatus.Open,
  })
  status!: TicketStatus;

  @ApiProperty({ enum: TicketPriority })
  @Column({ type: 'simple-enum', enum: TicketPriority })
  priority!: TicketPriority;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  assignee?: string;

  @ApiProperty()
  @CreateDateColumn()
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt!: Date;
}
