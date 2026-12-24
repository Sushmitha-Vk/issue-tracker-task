import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { TicketStatsPanel } from './features/tickets/ticket-stats';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, TicketStatsPanel],
  template: `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" routerLink="/tickets" aria-label="Issueflow home">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 5.75h14v12.5H5z" />
              <path d="m8 10 2.2 2.2L16 7" />
              <path d="M8 15h8" />
            </svg>
          </span>
          <span>issueflow</span>
        </a>

        <div class="workspace-label">WORKSPACE</div>
        <nav class="main-nav" aria-label="Main navigation">
          <a
            class="nav-link"
            routerLink="/tickets"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: false }"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M8 9h8M8 12h8M8 15h5" />
            </svg>
            <span>Tickets</span>
          </a>
          <a class="nav-link" routerLink="/tickets/new">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 8v8M8 12h8" />
            </svg>
            <span>Create ticket</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <div class="sidebar-avatar">IF</div>
          <div class="sidebar-user">
            <strong>Issueflow</strong>
            <span>Personal workspace</span>
          </div>
          <span class="online-dot" aria-label="Workspace active"></span>
        </div>
      </aside>

      <main class="main-area">
        <header class="topbar">
          <div class="breadcrumb">
            <span>Workspace</span>
            <span class="breadcrumb-divider">/</span>
            <strong>Issue tracker</strong>
          </div>
          <div class="topbar-status">Ticket workspace</div>
        </header>

        <div class="content-area">
          <app-ticket-stats />
          <router-outlet />
        </div>
      </main>
    </div>
  `,
})
export class App {}
