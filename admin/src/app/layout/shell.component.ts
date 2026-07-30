import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { map } from 'rxjs/operators';
import { AuthService } from '../core/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
  ],
  template: `
    <mat-sidenav-container class="shell">
      <mat-sidenav
        class="shell-nav"
        [mode]="isHandset() ? 'over' : 'side'"
        [opened]="!isHandset()"
        #sidenav
      >
        <div class="brand">
          <mat-icon class="brand-icon">restaurant</mat-icon>
          <div>
            <div class="brand-name">MealPlan Admin</div>
            <div class="brand-sub">Portfolio demo</div>
          </div>
        </div>
        <mat-nav-list>
          @for (item of navItems; track item.route) {
            <a
              mat-list-item
              [routerLink]="item.route"
              routerLinkActive="active-link"
              (click)="isHandset() && sidenav.close()"
            >
              <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
              <span matListItemTitle>{{ item.label }}</span>
            </a>
          }
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar class="topbar">
          @if (isHandset()) {
            <button mat-icon-button (click)="sidenav.toggle()" aria-label="Toggle navigation">
              <mat-icon>menu</mat-icon>
            </button>
          }
          <span class="spacer"></span>
          <span class="demo-chip">Demo data — not real</span>
          <button mat-icon-button [matMenuTriggerFor]="userMenu" aria-label="Account">
            <mat-icon>account_circle</mat-icon>
          </button>
          <mat-menu #userMenu="matMenu">
            <div class="menu-user">{{ auth.user()?.email }}</div>
            <button mat-menu-item (click)="signOut()">
              <mat-icon>logout</mat-icon>
              <span>Sign out</span>
            </button>
          </mat-menu>
        </mat-toolbar>
        <router-outlet />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    .shell {
      height: 100%;
    }

    .shell-nav {
      width: 240px;
      border-right: 1px solid var(--mat-sys-outline-variant);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 16px 12px;
    }

    .brand-icon {
      color: var(--mat-sys-primary);
    }

    .brand-name {
      font: var(--mat-sys-title-medium);
    }

    .brand-sub {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }

    .active-link {
      background: var(--mat-sys-secondary-container);
      border-radius: 24px;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      gap: 12px;
      border-bottom: 1px solid var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface);
    }

    .spacer {
      flex: 1;
    }

    .menu-user {
      padding: 8px 16px;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class ShellComponent {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly isHandset = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width: 959px)')
      .pipe(map((result) => result.matches)),
    { initialValue: false },
  );

  protected readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Plans', icon: 'menu_book', route: '/plans' },
    { label: 'Products', icon: 'lunch_dining', route: '/products' },
    { label: 'Delivery slots', icon: 'schedule', route: '/delivery-slots' },
    { label: 'Orders', icon: 'receipt_long', route: '/orders' },
    { label: 'Reports', icon: 'insights', route: '/reports' },
    { label: 'Customers', icon: 'group', route: '/users' },
    { label: 'Code lists', icon: 'list_alt', route: '/code-lists' },
    { label: 'Settings', icon: 'settings', route: '/settings' },
  ];

  protected signOut(): void {
    this.auth.signOut();
    this.router.navigateByUrl('/auth/sign-in');
  }
}
