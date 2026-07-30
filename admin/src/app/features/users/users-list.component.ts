import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AppUser } from '../../models';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-users-list',
  imports: [
    DatePipe,
    MatCardModule,
    MatExpansionModule,
    MatIconModule,
    MatChipsModule,
    MatListModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Customers</h1>
      </div>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else {
        <mat-accordion multi>
          @for (user of users(); track user.id) {
            <mat-expansion-panel>
              <mat-expansion-panel-header>
                <mat-panel-title>
                  <mat-icon class="avatar">account_circle</mat-icon>
                  {{ user.firstName }} {{ user.lastName }}
                  @if (!user.active) {
                    <span class="inactive">inactive</span>
                  }
                </mat-panel-title>
                <mat-panel-description>{{ user.email }}</mat-panel-description>
              </mat-expansion-panel-header>

              <dl class="details">
                <dt>Phone</dt>
                <dd>{{ user.phone }}</dd>
                <dt>Customer since</dt>
                <dd>{{ user.createdAt | date: 'mediumDate' }}</dd>
              </dl>

              <h3 class="addr-title">Addresses</h3>
              @if (user.addresses.length === 0) {
                <div class="empty-state">No addresses on file.</div>
              } @else {
                <mat-list>
                  @for (address of user.addresses; track address.id) {
                    <mat-list-item>
                      <mat-icon matListItemIcon>{{ address.label === 'Home' ? 'home' : 'apartment' }}</mat-icon>
                      <span matListItemTitle>
                        {{ address.label }}
                        @if (address.isDefault) {
                          <span class="default-chip">default</span>
                        }
                      </span>
                      <span matListItemLine>{{ address.line1 }}, {{ address.city }} — zone {{ address.zone }}</span>
                    </mat-list-item>
                  }
                </mat-list>
              }
            </mat-expansion-panel>
          }
        </mat-accordion>
      }
    </div>
  `,
  styles: `
    .avatar {
      margin-right: 8px;
      color: var(--mat-sys-primary);
    }

    .inactive {
      margin-left: 8px;
      font-size: 11px;
      color: var(--mat-sys-error);
      border: 1px solid currentColor;
      border-radius: 8px;
      padding: 0 6px;
    }

    .details {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 16px;
      margin: 0 0 8px;

      dt {
        color: var(--mat-sys-on-surface-variant);
        font: var(--mat-sys-body-small);
      }

      dd {
        margin: 0;
      }
    }

    .addr-title {
      font: var(--mat-sys-title-small);
      margin: 12px 0 0;
    }

    .default-chip {
      margin-left: 8px;
      font-size: 11px;
      color: var(--mat-sys-primary);
      border: 1px solid currentColor;
      border-radius: 8px;
      padding: 0 6px;
    }
  `,
})
export class UsersListComponent {
  private readonly usersService = inject(UsersService);

  protected readonly users = signal<AppUser[]>([]);
  protected readonly loading = signal(true);

  constructor() {
    this.usersService.getCustomers().subscribe((users) => {
      this.users.set(users);
      this.loading.set(false);
    });
  }
}
