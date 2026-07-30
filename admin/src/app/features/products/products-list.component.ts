import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Product } from '../../models';
import { ProductsService } from '../../services/products.service';
import { ProductEditDialogComponent } from './product-edit-dialog.component';

@Component({
  selector: 'app-products-list',
  imports: [
    CurrencyPipe,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Products (meals)</h1>
        <span class="spacer"></span>
        <button mat-flat-button (click)="edit(null)">
          <mat-icon>add</mat-icon>
          New product
        </button>
      </div>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else {
        <mat-card appearance="outlined" class="table-card">
          <table mat-table [dataSource]="products()">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Meal</th>
              <td mat-cell *matCellDef="let product">
                <div class="name">{{ product.name }}</div>
                <div class="muted">{{ product.description }}</div>
              </td>
            </ng-container>
            <ng-container matColumnDef="mealTime">
              <th mat-header-cell *matHeaderCellDef>Meal time</th>
              <td mat-cell *matCellDef="let product">
                <mat-chip-set>
                  <mat-chip>{{ product.mealTime }}</mat-chip>
                </mat-chip-set>
              </td>
            </ng-container>
            <ng-container matColumnDef="price">
              <th mat-header-cell *matHeaderCellDef>Current price</th>
              <td mat-cell *matCellDef="let product">{{ product.price | currency: 'USD' }}</td>
            </ng-container>
            <ng-container matColumnDef="changes">
              <th mat-header-cell *matHeaderCellDef>Price changes</th>
              <td mat-cell *matCellDef="let product">{{ product.priceHistory.length }}</td>
            </ng-container>
            <ng-container matColumnDef="active">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let product">{{ product.active ? 'Active' : 'Inactive' }}</td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef></th>
              <td mat-cell *matCellDef="let product">
                <button mat-icon-button (click)="edit(product)" aria-label="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns"></tr>
          </table>
        </mat-card>
      }
    </div>
  `,
  styles: `
    .name {
      font-weight: 500;
    }

    .muted {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
      max-width: 380px;
    }

    td {
      padding: 12px 16px;
    }
  `,
})
export class ProductsListComponent {
  private readonly productsService = inject(ProductsService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly columns = ['name', 'mealTime', 'price', 'changes', 'active', 'actions'];

  constructor() {
    this.reload();
  }

  private reload(): void {
    this.productsService.getAll().subscribe((products) => {
      this.products.set(products);
      this.loading.set(false);
    });
  }

  protected edit(product: Product | null): void {
    this.dialog
      .open(ProductEditDialogComponent, { data: product, width: '560px' })
      .afterClosed()
      .subscribe((saved?: Product) => {
        if (!saved) return;
        this.snackBar.open(`"${saved.name}" saved`, undefined, { duration: 2500 });
        this.reload();
      });
  }
}
