import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { getHttpErrorMessage } from '../../core/http-error-message';
import { TicketApiService } from '../../core/ticket-api.service';
import {
  Ticket,
  TicketPayload,
  TicketPriority,
  TicketStatus,
} from './ticket.models';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.css',
})
export class TicketForm implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ticketApi = inject(TicketApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly ticketId = this.route.snapshot.paramMap.get('id');
  readonly isEdit = this.ticketId !== null;
  readonly loading = signal(this.isEdit);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly submitted = signal(false);
  readonly statuses: { value: TicketStatus; label: string }[] = [
    { value: 'open', label: 'Open' },
    { value: 'in_progress', label: 'In progress' },
    { value: 'done', label: 'Done' },
  ];
  readonly priorities: { value: TicketPriority; label: string }[] = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ];
  readonly cancelLink = this.isEdit && this.ticketId
    ? ['/tickets', this.ticketId]
    : ['/tickets'];

  readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(120),
      ],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(2000)],
    }),
    status: new FormControl<TicketStatus>('open', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^(open|in_progress|done)$/),
      ],
    }),
    priority: new FormControl<TicketPriority | null>(null, {
      validators: [
        Validators.required,
        Validators.pattern(/^(low|medium|high)$/),
      ],
    }),
    assignee: new FormControl('', { nonNullable: true }),
  });

  ngOnInit(): void {
    if (this.ticketId) {
      this.loadTicket(this.ticketId);
    }
  }

  retryLoad(): void {
    if (this.ticketId) {
      this.loadTicket(this.ticketId);
    }
  }

  save(): void {
    this.submitted.set(true);
    this.error.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    if (value.priority === null) {
      this.form.controls.priority.markAsTouched();
      return;
    }

    const payload: TicketPayload = {
      title: value.title,
      description: value.description,
      status: value.status,
      priority: value.priority,
      assignee: value.assignee,
    };

    this.saving.set(true);
    const request = this.ticketId
      ? this.ticketApi.update(this.ticketId, payload)
      : this.ticketApi.create(payload);

    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (ticket) => {
        this.saving.set(false);
        void this.router.navigate(['/tickets', ticket.id]);
      },
      error: (error: unknown) => {
        this.error.set(getHttpErrorMessage(error));
        this.saving.set(false);
      },
    });
  }

  private loadTicket(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.ticketApi
      .get(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (ticket: Ticket) => {
          this.form.patchValue({
            title: ticket.title,
            description: ticket.description ?? '',
            status: ticket.status,
            priority: ticket.priority,
            assignee: ticket.assignee ?? '',
          });
          this.loading.set(false);
        },
        error: (error: unknown) => {
          this.error.set(getHttpErrorMessage(error));
          this.loading.set(false);
        },
      });
  }
}
