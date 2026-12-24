import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tickets',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/tickets/ticket-list').then((m) => m.TicketList),
  },
  {
    path: 'tickets/new',
    loadComponent: () =>
      import('./features/tickets/ticket-form').then((m) => m.TicketForm),
  },
  {
    path: 'tickets/:id/edit',
    loadComponent: () =>
      import('./features/tickets/ticket-form').then((m) => m.TicketForm),
  },
  {
    path: 'tickets/:id',
    loadComponent: () =>
      import('./features/tickets/ticket-detail').then((m) => m.TicketDetail),
  },
  { path: '', pathMatch: 'full', redirectTo: 'tickets' },
  { path: '**', redirectTo: 'tickets' },
];
