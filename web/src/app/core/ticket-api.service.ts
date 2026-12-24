import { Injectable, inject, signal } from '@angular/core';
import { EMPTY, Subscription, catchError, finalize, tap } from 'rxjs';
import { ApiService } from './api.service';
import { getHttpErrorMessage } from './http-error-message';
import {
  Ticket,
  TicketFilters,
  TicketPayload,
  TicketStats,
} from '../features/tickets/ticket.models';

@Injectable({ providedIn: 'root' })
export class TicketApiService {
  private readonly api = inject(ApiService);
  private statsRequest?: Subscription;

  readonly stats = signal<TicketStats | null>(null);
  readonly statsLoading = signal(false);
  readonly statsError = signal<string | null>(null);

  list(filters: TicketFilters = {}) {
    return this.api.get<Ticket[]>('tickets', {
      status: filters.status,
      priority: filters.priority,
      search: filters.search,
    });
  }

  get(id: string) {
    return this.api.get<Ticket>(`tickets/${encodeURIComponent(id)}`);
  }

  create(payload: TicketPayload) {
    return this.api.post<Ticket>('tickets', payload).pipe(
      tap(() => this.refreshStats()),
    );
  }

  update(id: string, payload: Partial<TicketPayload>) {
    return this.api.patch<Ticket>(
      `tickets/${encodeURIComponent(id)}`,
      payload,
    ).pipe(tap(() => this.refreshStats()));
  }

  delete(id: string) {
    return this.api.delete<Ticket>(`tickets/${encodeURIComponent(id)}`).pipe(
      tap(() => this.refreshStats()),
    );
  }

  refreshStats(): void {
    this.statsRequest?.unsubscribe();
    this.statsLoading.set(true);
    this.statsError.set(null);
    this.statsRequest = this.api
      .get<TicketStats>('tickets/stats')
      .pipe(
        tap((stats) => this.stats.set(stats)),
        catchError((error: unknown) => {
          this.statsError.set(getHttpErrorMessage(error));
          return EMPTY;
        }),
        finalize(() => this.statsLoading.set(false)),
      )
      .subscribe();
  }
}
