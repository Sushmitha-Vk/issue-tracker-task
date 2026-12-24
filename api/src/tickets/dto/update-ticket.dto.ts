import { PartialType } from '@nestjs/mapped-types';
import { CreateTicketDto } from './create-ticket.dto';

// PATCH fields may be omitted, but explicit null values still fail validation.
export class UpdateTicketDto extends PartialType(CreateTicketDto, {
  skipNullProperties: false,
}) {}
