import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { DeliverySlot, MealTime } from '../../models';
import { DeliverySlotsService } from '../../services/delivery-slots.service';

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

@Component({
  selector: 'app-slot-edit-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSlideToggleModule,
  ],
  template: `
    <h2 mat-dialog-title>{{ slot ? 'Edit delivery slot' : 'New delivery slot' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" id="slot-form" (ngSubmit)="save()">
        <mat-form-field appearance="outline" class="full">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g. Morning run" />
        </mat-form-field>
        <mat-form-field appearance="outline" class="full">
          <mat-label>Meal time</mat-label>
          <mat-select formControlName="mealTime">
            @for (mealTime of mealTimes; track mealTime) {
              <mat-option [value]="mealTime">{{ mealTime }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Start (HH:mm)</mat-label>
            <input matInput formControlName="startTime" placeholder="07:00" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>End (HH:mm)</mat-label>
            <input matInput formControlName="endTime" placeholder="09:00" />
          </mat-form-field>
        </div>
        <mat-slide-toggle formControlName="active">Active</mat-slide-toggle>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button type="submit" form="slot-form" [disabled]="form.invalid">Save</button>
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
  `,
})
export class SlotEditDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<SlotEditDialogComponent>);
  private readonly slotsService = inject(DeliverySlotsService);
  private readonly fb = inject(FormBuilder);

  protected readonly slot = inject<DeliverySlot | null>(MAT_DIALOG_DATA);
  protected readonly mealTimes: MealTime[] = ['Breakfast', 'Lunch', 'Dinner'];

  protected readonly form = this.fb.nonNullable.group({
    name: [this.slot?.name ?? '', Validators.required],
    mealTime: [this.slot?.mealTime ?? ('Breakfast' as MealTime), Validators.required],
    startTime: [this.slot?.startTime ?? '', [Validators.required, Validators.pattern(TIME_PATTERN)]],
    endTime: [this.slot?.endTime ?? '', [Validators.required, Validators.pattern(TIME_PATTERN)]],
    active: [this.slot?.active ?? true],
  });

  protected save(): void {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const request = this.slot
      ? this.slotsService.update({ ...this.slot, ...value })
      : this.slotsService.create(value);
    request.subscribe((saved) => this.dialogRef.close(saved));
  }
}
