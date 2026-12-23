import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * TODO (you implement): model the Ticket.
 * Required fields from the brief:
 *   title      string   required, 3..120 chars
 *   description string  optional, max 2000 chars
 *   status     'open' | 'in_progress' | 'done'   default 'open'
 *   priority   'low' | 'medium' | 'high'         required
 *   assignee   string   optional
 *
 * The id + timestamps below are done for you. Add the columns above.
 */
@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // TODO: add your columns here, e.g.
  // @Column({ length: 120 })
  // title: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
