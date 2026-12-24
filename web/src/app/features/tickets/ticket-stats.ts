import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  effect,
  inject,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TicketApiService } from '../../core/ticket-api.service';

@Component({
  selector: 'app-ticket-stats',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-stats.html',
  styleUrl: './ticket-stats.css',
})
export class TicketStatsPanel implements OnInit {
  readonly ticketApi = inject(TicketApiService);
  private readonly document = inject(DOCUMENT);

  constructor() {
    effect(() => {
      const stats = this.ticketApi.stats();
      this.document.title = stats
        ? `${stats.total} tickets · Issueflow`
        : 'Issueflow · Ticket tracker';
    });
  }

  ngOnInit(): void {
    this.ticketApi.refreshStats();
  }
}
