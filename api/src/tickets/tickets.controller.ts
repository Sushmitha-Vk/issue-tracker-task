import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { TicketFiltersDto } from './dto/ticket-filters.dto';
import { TicketStatsDto } from './dto/ticket-stats.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { Ticket, TicketPriority, TicketStatus } from './ticket.entity';
import { TicketsService } from './tickets.service';

@ApiTags('tickets')
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a ticket' })
  @ApiCreatedResponse({ description: 'The created ticket', type: Ticket })
  @ApiBadRequestResponse({ description: 'The ticket payload is invalid' })
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List tickets with optional filters' })
  @ApiQuery({ name: 'status', required: false, enum: TicketStatus })
  @ApiQuery({ name: 'priority', required: false, enum: TicketPriority })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Case-insensitive title substring',
  })
  @ApiOkResponse({ description: 'Matching tickets', type: Ticket, isArray: true })
  @ApiBadRequestResponse({ description: 'A filter value is invalid' })
  findAll(@Query() filters: TicketFiltersDto) {
    return this.ticketsService.findAll(filters);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get ticket counts by status and priority' })
  @ApiOkResponse({ description: 'Ticket summary counts', type: TicketStatsDto })
  stats() {
    return this.ticketsService.stats();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a ticket by ID' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'The requested ticket', type: Ticket })
  @ApiNotFoundResponse({ description: 'Ticket was not found' })
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a ticket' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'The updated ticket', type: Ticket })
  @ApiBadRequestResponse({ description: 'The ticket payload is invalid' })
  @ApiNotFoundResponse({ description: 'Ticket was not found' })
  update(@Param('id') id: string, @Body() dto: UpdateTicketDto) {
    return this.ticketsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a ticket' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'The deleted ticket', type: Ticket })
  @ApiNotFoundResponse({ description: 'Ticket was not found' })
  remove(@Param('id') id: string) {
    return this.ticketsService.remove(id);
  }
}
