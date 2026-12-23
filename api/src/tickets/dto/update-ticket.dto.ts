import { PartialType } from '@nestjs/mapped-types';
import { CreateTicketDto } from './create-ticket.dto';

// PartialType makes every field from CreateTicketDto optional for PATCH updates.
// This is done for you once you fill in CreateTicketDto.
export class UpdateTicketDto extends PartialType(CreateTicketDto) {}
