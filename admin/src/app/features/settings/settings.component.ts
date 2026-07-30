import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-settings',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Settings</h1>
      </div>

      <div class="cards">
        <mat-card appearance="outlined" class="pad">
          <mat-card-title>System settings</mat-card-title>
          <mat-card-subtitle>Demo only — values persist for this session.</mat-card-subtitle>
          <form [formGroup]="form" (ngSubmit)="save()" class="form">
            <mat-form-field appearance="outline">
              <mat-label>Business name</mat-label>
              <input matInput formControlName="businessName" />
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Tax rate (%)</mat-label>
              <input matInput formControlName="taxRate" type="number" min="0" max="100" step="0.1" />
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Currency</mat-label>
              <mat-select formControlName="currency">
                <mat-option value="USD">USD</mat-option>
                <mat-option value="EUR">EUR</mat-option>
                <mat-option value="GBP">GBP</mat-option>
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Order cut-off time</mat-label>
              <input matInput formControlName="cutoffTime" placeholder="18:00" />
              <mat-hint>Orders for tomorrow close at this time</mat-hint>
            </mat-form-field>
            <button mat-flat-button type="submit" [disabled]="form.invalid">Save settings</button>
          </form>
        </mat-card>

        <mat-card appearance="outlined" class="pad">
          <mat-card-title>Brand image</mat-card-title>
          <mat-card-subtitle>
            Upload UI demo — in production this stores to AWS S3; here nothing leaves the browser.
          </mat-card-subtitle>
          <div class="upload">
            @if (preview()) {
              <img [src]="preview()" alt="Uploaded preview" class="preview" />
            } @else {
              <div class="drop">
                <mat-icon>cloud_upload</mat-icon>
                <span>No image uploaded</span>
              </div>
            }
            <input type="file" accept="image/*" #file hidden (change)="onFile($event)" />
            <div class="upload-actions">
              <button mat-stroked-button type="button" (click)="file.click()">
                <mat-icon>upload</mat-icon>
                Choose image
              </button>
              @if (preview()) {
                <button mat-button type="button" (click)="preview.set(null)">Remove</button>
              }
            </div>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: `
    .cards {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      align-items: start;
    }

    .pad {
      padding: 16px;
    }

    .form {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 16px;

      button {
        align-self: flex-start;
        margin-top: 8px;
      }
    }

    .upload {
      margin-top: 16px;
    }

    .drop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 32px;
      border: 2px dashed var(--mat-sys-outline-variant);
      border-radius: 12px;
      color: var(--mat-sys-on-surface-variant);
    }

    .preview {
      max-width: 100%;
      max-height: 220px;
      border-radius: 12px;
      display: block;
    }

    .upload-actions {
      display: flex;
      gap: 8px;
      margin-top: 12px;
    }

    @media (max-width: 900px) {
      .cards {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class SettingsComponent {
  private readonly snackBar = inject(MatSnackBar);
  private readonly fb = inject(FormBuilder);

  protected readonly preview = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    businessName: ['MealPlan Demo Kitchen', Validators.required],
    taxRate: [5, [Validators.required, Validators.min(0), Validators.max(100)]],
    currency: ['USD', Validators.required],
    cutoffTime: ['18:00', [Validators.required, Validators.pattern(/^([01]\d|2[0-3]):[0-5]\d$/)]],
  });

  protected save(): void {
    this.snackBar.open('Settings saved (demo — this session only)', undefined, { duration: 2500 });
  }

  protected onFile(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.preview.set(reader.result as string);
    reader.readAsDataURL(file);
  }
}
