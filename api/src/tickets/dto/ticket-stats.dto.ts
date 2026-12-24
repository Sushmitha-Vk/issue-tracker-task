import { ApiProperty } from '@nestjs/swagger';

export class TicketStatusCountsDto {
  @ApiProperty({ example: 5 })
  open!: number;

  @ApiProperty({ example: 2 })
  in_progress!: number;

  @ApiProperty({ example: 8 })
  done!: number;
}

export class TicketPriorityCountsDto {
  @ApiProperty({ example: 3 })
  low!: number;

  @ApiProperty({ example: 7 })
  medium!: number;

  @ApiProperty({ example: 5 })
  high!: number;
}

export class TicketStatsDto {
  @ApiProperty({ example: 15 })
  total!: number;

  @ApiProperty({ type: TicketStatusCountsDto })
  byStatus!: TicketStatusCountsDto;

  @ApiProperty({ type: TicketPriorityCountsDto })
  byPriority!: TicketPriorityCountsDto;
}
