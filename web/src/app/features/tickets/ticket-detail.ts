import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { getHttpErrorMessage } from '../../core/http-error-message';
import { TicketApiService } from '../../core/ticket-api.service';
import { Ticket, TicketStatus } from './ticket.models';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-detail.html',
  styleUrl: './ticket-detail.css',
})
export class TicketDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ticketApi = inject(TicketApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly ticketId = this.route.snapshot.paramMap.get('id');
  readonly ticket = signal<Ticket | null>(null);
  readonly loading = signal(true);
  readonly statusSaving = signal(false);
  readonly deleting = signal(false);
  readonly error = signal<string | null>(null);
  readonly statusControl = new FormControl<TicketStatus>('open', {
    nonNullable: true,
  });
  readonly statuses: { value: TicketStatus; label: string }[] = [
    { value: 'open', label: 'Open' },
    { value: 'in_progress', label: 'In progress' },
    { value: 'done', label: 'Done' },
  ];

  ngOnInit(): void {
    if (!this.ticketId) {
      this.error.set('No ticket ID was provided.');
      this.loading.set(false);
      return;
    }

    this.loadTicket(this.ticketId);
  }

  retryLoad(): void {
    if (this.ticketId) {
      this.loadTicket(this.ticketId);
    }
  }

  private loadTicket(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.ticketApi
      .get(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (ticket) => {
          this.ticket.set(ticket);
          this.statusControl.setValue(ticket.status);
          this.loading.set(false);
        },
        error: (error: unknown) => {
          this.error.set(getHttpErrorMessage(error));
          this.loading.set(false);
        },
      });
  }

  changeStatus(): void {
    const current = this.ticket();
    const status = this.statusControl.value;
    if (!current || status === current.status || this.statusSaving()) {
      return;
    }

    this.error.set(null);
    this.statusSaving.set(true);
    this.ticketApi
      .update(current.id, { status })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (updated) => {
          this.ticket.set(updated);
          this.statusSaving.set(false);
        },
        error: (error: unknown) => {
          this.statusControl.setValue(current.status);
          this.error.set(getHttpErrorMessage(error));
          this.statusSaving.set(false);
        },
      });
  }

  deleteTicket(): void {
    const current = this.ticket();
    if (!current || this.deleting()) {
      return;
    }

    const confirmed = window.confirm(
      `Delete "${current.title}"? This action cannot be undone.`,
    );
    if (!confirmed) {
      return;
    }

    this.error.set(null);
    this.deleting.set(true);
    this.ticketApi
      .delete(current.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          void this.router.navigate(['/tickets']);
        },
        error: (error: unknown) => {
          this.error.set(getHttpErrorMessage(error));
          this.deleting.set(false);
        },
      });
  }
}
