import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MealTime, Product } from '../../models';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-edit-dialog',
  imports: [
    CurrencyPipe,
    DatePipe,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatListModule,
  ],
  template: `
    <h2 mat-dialog-title>{{ product ? 'Edit product' : 'New product' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" id="product-form" (ngSubmit)="save()">
        <mat-form-field appearance="outline" class="full">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>
        <mat-form-field appearance="outline" class="full">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="2"></textarea>
        </mat-form-field>
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Meal time</mat-label>
            <mat-select formControlName="mealTime">
              @for (mealTime of mealTimes; track mealTime) {
                <mat-option [value]="mealTime">{{ mealTime }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Price</mat-label>
            <input matInput formControlName="price" type="number" min="0" step="0.01" />
            <span matTextPrefix>$&nbsp;</span>
            @if (product && form.controls.price.value !== product.price) {
              <mat-hint>Change appends a price-history row</mat-hint>
            }
          </mat-form-field>
        </div>
        <mat-slide-toggle formControlName="active">Active</mat-slide-toggle>
      </form>

      @if (product && product.priceHistory.length > 0) {
        <h3 class="history-title">Price history (immutable)</h3>
        <mat-list dense>
          @for (row of history; track row.id) {
            <mat-list-item>
              <mat-icon matListItemIcon>{{ row.effectiveTo === null ? 'radio_button_checked' : 'history' }}</mat-icon>
              <span matListItemTitle>{{ row.price | currency: 'USD' }}</span>
              <span matListItemLine>
                {{ row.effectiveFrom | date: 'mediumDate' }} —
                {{ row.effectiveTo ? (row.effectiveTo | date: 'mediumDate') : 'current' }}
              </span>
            </mat-list-item>
          }
        </mat-list>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button type="submit" form="product-form" [disabled]="form.invalid || saving">
        Save
      </button>
    </mat-dialog-actions>
  `,
  styles: `
    .full {
      width: 100%;
    }

    .row {
      display: flex;
      gap: 12px;

      mat-form-field {
        flex: 1;
      }
    }

    .history-title {
      font: var(--mat-sys-title-small);
      margin: 16px 0 0;
    }
  `,
})
export class ProductEditDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ProductEditDialogComponent>);
  private readonly productsService = inject(ProductsService);
  private readonly fb = inject(FormBuilder);

  protected readonly product = inject<Product | null>(MAT_DIALOG_DATA);
  protected readonly mealTimes: MealTime[] = ['Breakfast', 'Lunch', 'Dinner'];
  protected readonly history = this.product ? [...this.product.priceHistory].reverse() : [];
  protected saving = false;

  protected readonly form = this.fb.nonNullable.group({
    name: [this.product?.name ?? '', Validators.required],
    description: [this.product?.description ?? '', Validators.required],
    mealTime: [this.product?.mealTime ?? ('Lunch' as MealTime), Validators.required],
    price: [this.product?.price ?? 0, [Validators.required, Validators.min(0.01)]],
    active: [this.product?.active ?? true],
  });

  protected save(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const value = this.form.getRawValue();
    const request = this.product
      ? this.productsService.update({ ...this.product, ...value })
      : this.productsService.create(value);
    request.subscribe((saved) => this.dialogRef.close(saved));
  }
}
