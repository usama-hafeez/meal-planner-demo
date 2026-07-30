import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { DeliverySlot } from '../../models';
import { DeliverySlotsService } from '../../services/delivery-slots.service';
import { SlotEditDialogComponent } from './slot-edit-dialog.component';

@Component({
  selector: 'app-delivery-slots',
  imports: [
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
        <h1>Delivery slots</h1>
        <span class="spacer"></span>
        <button mat-flat-button (click)="edit(null)">
          <mat-icon>add</mat-icon>
          New slot
        </button>
      </div>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else {
        <mat-card appearance="outlined" class="table-card">
          <table mat-table [dataSource]="slots()">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Slot</th>
              <td mat-cell *matCellDef="let slot" class="name">{{ slot.name }}</td>
            </ng-container>
            <ng-container matColumnDef="mealTime">
              <th mat-header-cell *matHeaderCellDef>Meal time</th>
              <td mat-cell *matCellDef="let slot">
                <mat-chip-set>
                  <mat-chip>{{ slot.mealTime }}</mat-chip>
                </mat-chip-set>
              </td>
            </ng-container>
            <ng-container matColumnDef="window">
              <th mat-header-cell *matHeaderCellDef>Time window</th>
              <td mat-cell *matCellDef="let slot">{{ slot.startTime }} – {{ slot.endTime }}</td>
            </ng-container>
            <ng-container matColumnDef="active">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let slot">{{ slot.active ? 'Active' : 'Inactive' }}</td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef></th>
              <td mat-cell *matCellDef="let slot">
                <button mat-icon-button (click)="edit(slot)" aria-label="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button (click)="remove(slot)" aria-label="Delete">
                  <mat-icon>delete</mat-icon>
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

    td {
      padding: 12px 16px;
    }
  `,
})
export class DeliverySlotsComponent {
  private readonly slotsService = inject(DeliverySlotsService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly slots = signal<DeliverySlot[]>([]);
  protected readonly loading = signal(true);
  protected readonly columns = ['name', 'mealTime', 'window', 'active', 'actions'];

  constructor() {
    this.reload();
  }

  private reload(): void {
    this.slotsService.getAll().subscribe((slots) => {
      this.slots.set(slots);
      this.loading.set(false);
    });
  }

  protected edit(slot: DeliverySlot | null): void {
    this.dialog
      .open(SlotEditDialogComponent, { data: slot, width: '480px' })
      .afterClosed()
      .subscribe((saved?: DeliverySlot) => {
        if (!saved) return;
        this.snackBar.open(`Slot "${saved.name}" saved`, undefined, { duration: 2500 });
        this.reload();
      });
  }

  protected remove(slot: DeliverySlot): void {
    if (!confirm(`Delete slot "${slot.name}"?`)) return;
    this.slotsService.delete(slot.id).subscribe(() => this.reload());
  }
}
