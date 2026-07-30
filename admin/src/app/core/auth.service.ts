import { Injectable, computed, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

const TOKEN_KEY = 'mealplan-demo.token';

interface TokenPayload {
  sub: string;
  name: string;
  email: string;
  exp: number;
}

/**
 * Demo auth: simulates the sign-in + OTP flow with a fake JWT in localStorage.
 * No real credentials exist — any email/password and any 6-digit code are
 * accepted, and an "Enter demo" shortcut skips the flow entirely.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly payload = signal<TokenPayload | null>(readToken());

  readonly user = computed(() => this.payload());
  readonly isAuthenticated = computed(() => {
    const payload = this.payload();
    return !!payload && payload.exp * 1000 > Date.now();
  });

  /** Email held between the sign-in and OTP steps. */
  pendingEmail: string | null = null;

  /** Step 1 — accepts any credentials in demo mode (simulated latency). */
  login(email: string, _password: string): Observable<{ otpRequired: boolean }> {
    this.pendingEmail = email;
    return of({ otpRequired: true }).pipe(delay(600));
  }

  /** Step 2 — accepts any 6-digit code in demo mode. */
  verifyOtp(code: string): Observable<boolean> {
    if (!/^\d{6}$/.test(code)) return of(false).pipe(delay(300));
    this.issueToken(this.pendingEmail ?? 'admin@mealplan.demo');
    return of(true).pipe(delay(600));
  }

  /** One-click shortcut shown on the sign-in screen. */
  enterDemo(): void {
    this.issueToken('admin@mealplan.demo');
  }

  signOut(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.payload.set(null);
  }

  private issueToken(email: string): void {
    const payload: TokenPayload = {
      sub: '1',
      name: 'Demo Admin',
      email,
      exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
    };
    // Unsigned demo token — structurally a JWT, cryptographically nothing.
    const token = `${b64(JSON.stringify({ alg: 'none', typ: 'JWT' }))}.${b64(JSON.stringify(payload))}.demo`;
    localStorage.setItem(TOKEN_KEY, token);
    this.payload.set(payload);
    this.pendingEmail = null;
  }
}

function b64(value: string): string {
  return btoa(value).replace(/=+$/, '');
}

function readToken(): TokenPayload | null {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const payload: TokenPayload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now() ? payload : null;
  } catch {
    return null;
  }
}
