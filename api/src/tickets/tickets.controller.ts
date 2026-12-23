import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TicketsService } from './tickets.service';

/**
 * TODO (you implement): the REST endpoints from the brief.
 *   POST   /tickets           create (201)
 *   GET    /tickets           list with ?status= ?priority= ?search=
 *   GET    /tickets/stats     summary  <-- declare this BEFORE :id so it isn't
 *                                           captured by the /:id route
 *   GET    /tickets/:id       one (404 if missing)
 *   PATCH  /tickets/:id       partial update
 *   DELETE /tickets/:id       delete (404 if missing)
 *
 * Keep logic in the service. Use @Query, @Param, @Body as needed.
 */
@ApiTags('tickets')
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  // Sample route so the server boots and Swagger shows something.
  // Delete or keep as you build out the real endpoints.
  @Get('ping')
  ping() {
    return this.ticketsService.ping();
  }
}
