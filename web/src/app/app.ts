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
              <path d="M5 6.5h5.25a3 3 0 0 1 0 6H9.2a3 3 0 0 0 0 6h9.3" />
              <path d="m15.5 15.5 3 3-3 3" />
              <circle cx="5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
              <circle cx="9.2" cy="12.5" r="1.25" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span class="brand-copy">
            <span class="brand-name">Issueflow</span>
            <span class="brand-caption">ISSUE TRACKING</span>
          </span>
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
