import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  EMPTY,
  Subject,
  catchError,
  combineLatest,
  concat,
  debounceTime,
  distinctUntilChanged,
  finalize,
  of,
  startWith,
  switchMap,
  tap,
} from 'rxjs';
import { getHttpErrorMessage } from '../../core/http-error-message';
import { TicketApiService } from '../../core/ticket-api.service';
import {
  Ticket,
  TicketPriority,
  TicketStatus,
} from './ticket.models';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css',
})
export class TicketList implements OnInit {
  private readonly ticketApi = inject(TicketApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly refresh$ = new Subject<void>();

  readonly tickets = signal<Ticket[]>([]);
  readonly resultCountLabel = computed(() => {
    const count = this.tickets().length;
    return `${count} ${count === 1 ? 'result' : 'results'}`;
  });
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly searchControl = new FormControl('', { nonNullable: true });
  readonly statusControl = new FormControl<TicketStatus | ''>('', {
    nonNullable: true,
  });
  readonly priorityControl = new FormControl<TicketPriority | ''>('', {
    nonNullable: true,
  });
  readonly statuses = [
    { value: 'open' as const, label: 'Open' },
    { value: 'in_progress' as const, label: 'In progress' },
    { value: 'done' as const, label: 'Done' },
  ];
  readonly priorities = [
    { value: 'low' as const, label: 'Low' },
    { value: 'medium' as const, label: 'Medium' },
    { value: 'high' as const, label: 'High' },
  ];

  ngOnInit(): void {
    combineLatest([
      this.statusControl.valueChanges.pipe(startWith(this.statusControl.value)),
      this.priorityControl.valueChanges.pipe(
        startWith(this.priorityControl.value),
      ),
      concat(
        of(this.searchControl.value),
        this.searchControl.valueChanges.pipe(
          debounceTime(300),
          distinctUntilChanged(),
        ),
      ),
      this.refresh$.pipe(startWith(undefined)),
    ])
      .pipe(
        switchMap(([status, priority, search]) => {
          this.loading.set(true);
          this.error.set(null);

          return this.ticketApi
            .list({
              status: status || undefined,
              priority: priority || undefined,
              search: search.trim() || undefined,
            })
            .pipe(
              tap((tickets) => this.tickets.set(tickets)),
              catchError((error: unknown) => {
                this.error.set(getHttpErrorMessage(error));
                this.tickets.set([]);
                return EMPTY;
              }),
              finalize(() => this.loading.set(false)),
            );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.statusControl.setValue('');
    this.priorityControl.setValue('');
  }

  retry(): void {
    this.refresh$.next();
  }

  statusLabel(status: TicketStatus): string {
    return this.statuses.find((option) => option.value === status)?.label ?? status;
  }

  priorityLabel(priority: TicketPriority): string {
    return this.priorities.find((option) => option.value === priority)?.label ?? priority;
  }
}
