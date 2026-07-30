import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-otp',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="auth-page">
      <mat-card class="auth-card" appearance="outlined">
        <mat-card-header>
          <mat-icon mat-card-avatar class="auth-logo">password</mat-icon>
          <mat-card-title>Verify it's you</mat-card-title>
          <mat-card-subtitle>Enter the one-time code</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <mat-form-field appearance="outline" class="full">
            <mat-label>6-digit code</mat-label>
            <input matInput [formControl]="code" inputmode="numeric" maxlength="6" placeholder="000000" />
            @if (code.hasError('pattern') && code.touched) {
              <mat-error>Enter exactly 6 digits</mat-error>
            }
          </mat-form-field>
          <button mat-flat-button class="full" (click)="verify()" [disabled]="code.invalid || loading()">
            @if (loading()) {
              <mat-spinner diameter="20" />
            } @else {
              Verify
            }
          </button>
          <button mat-button class="full autofill" (click)="autofill()">Auto-fill a code for me</button>
          <p class="hint">Demo mode: no code is actually sent — any 6 digits work.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
    .auth-page {
      min-height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: var(--mat-sys-surface-container);
    }

    .auth-card {
      width: 100%;
      max-width: 400px;
      padding: 8px;
    }

    .auth-logo {
      color: var(--mat-sys-primary);
      font-size: 40px;
    }

    mat-card-content {
      margin-top: 16px;
    }

    .full {
      width: 100%;
      margin-bottom: 8px;
    }

    .autofill {
      margin-top: 4px;
    }

    .hint {
      margin-top: 16px;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class OtpComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly loading = signal(false);
  protected readonly code = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^\d{6}$/)],
  });

  protected verify(): void {
    if (this.code.invalid) return;
    this.loading.set(true);
    this.auth.verifyOtp(this.code.value).subscribe((ok) => {
      this.loading.set(false);
      if (ok) this.router.navigateByUrl('/dashboard');
    });
  }

  protected autofill(): void {
    this.code.setValue(String(Math.floor(100000 + Math.random() * 900000)));
  }
}
