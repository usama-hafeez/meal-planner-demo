import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-sign-in',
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
          <mat-icon mat-card-avatar class="auth-logo">restaurant</mat-icon>
          <mat-card-title>MealPlan Admin</mat-card-title>
          <mat-card-subtitle>Subscription delivery portal — portfolio demo</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field appearance="outline" class="full">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" autocomplete="username" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="full">
              <mat-label>Password</mat-label>
              <input matInput formControlName="password" type="password" autocomplete="current-password" />
            </mat-form-field>
            <button mat-flat-button class="full" type="submit" [disabled]="form.invalid || loading()">
              @if (loading()) {
                <mat-spinner diameter="20" />
              } @else {
                Sign in
              }
            </button>
          </form>
          <button mat-stroked-button class="full enter-demo" (click)="enterDemo()">
            <mat-icon>rocket_launch</mat-icon>
            Enter demo (skip sign-in)
          </button>
          <p class="hint">
            Demo mode: any credentials are accepted — the form is prefilled.
            Nothing is sent to a server; all data is fictional.
          </p>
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

    .enter-demo {
      margin-top: 8px;
    }

    .hint {
      margin-top: 16px;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class SignInComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly loading = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    email: ['admin@mealplan.demo', [Validators.required, Validators.email]],
    password: ['demo1234', Validators.required],
  });

  protected submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe(() => {
      this.loading.set(false);
      this.router.navigateByUrl('/auth/otp');
    });
  }

  protected enterDemo(): void {
    this.auth.enterDemo();
    this.router.navigateByUrl('/dashboard');
  }
}
