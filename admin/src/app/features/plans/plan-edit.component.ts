import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';
import { MealTime, Plan, PlanProduct } from '../../models';
import { CodeListsService } from '../../services/code-lists.service';
import { PlansService } from '../../services/plans.service';
import { ProductsService } from '../../services/products.service';
import { PlansActions } from '../../store/plans/plans.actions';

interface ComposerRow extends PlanProduct {}

@Component({
  selector: 'app-plan-edit',
  imports: [
    CurrencyPipe,
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatTableModule,
    MatListModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <button mat-icon-button routerLink="/plans" aria-label="Back">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1>{{ isNew() ? 'New plan' : 'Edit plan' }}</h1>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()" class="layout">
        <mat-card appearance="outlined" class="pad">
          <mat-card-title>Details</mat-card-title>
          <div class="grid">
            <mat-form-field appearance="outline">
              <mat-label>Name</mat-label>
              <input matInput formControlName="name" />
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Category</mat-label>
              <mat-select formControlName="category">
                @for (category of categories(); track category.id) {
                  <mat-option [value]="category.code">{{ category.label }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Type</mat-label>
              <mat-select formControlName="type">
                @for (type of types(); track type.id) {
                  <mat-option [value]="type.code">{{ type.label }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Price per week</mat-label>
              <input matInput formControlName="pricePerWeek" type="number" min="0" step="0.01" />
              <span matTextPrefix>$&nbsp;</span>
            </mat-form-field>
            <mat-form-field appearance="outline" class="span-2">
              <mat-label>Description</mat-label>
              <textarea matInput formControlName="description" rows="2"></textarea>
            </mat-form-field>
          </div>
          <mat-slide-toggle formControlName="published">Published</mat-slide-toggle>
        </mat-card>

        <mat-card appearance="outlined" class="pad">
          <mat-card-title>Meals in this plan</mat-card-title>
          <mat-card-subtitle>Compose the plan from products; quantities are per delivery day.</mat-card-subtitle>
          @if (composer().length === 0) {
            <div class="empty-state">No meals yet — add one below.</div>
          } @else {
            <table mat-table [dataSource]="composer()">
              <ng-container matColumnDef="product">
                <th mat-header-cell *matHeaderCellDef>Meal</th>
                <td mat-cell *matCellDef="let row">{{ row.productName }}</td>
              </ng-container>
              <ng-container matColumnDef="mealTime">
                <th mat-header-cell *matHeaderCellDef>Meal time</th>
                <td mat-cell *matCellDef="let row">{{ row.mealTime }}</td>
              </ng-container>
              <ng-container matColumnDef="qty">
                <th mat-header-cell *matHeaderCellDef>Qty / day</th>
                <td mat-cell *matCellDef="let row; let i = index">
                  <button mat-icon-button type="button" (click)="changeQty(i, -1)" [disabled]="row.quantityPerDay <= 1" aria-label="Decrease">
                    <mat-icon>remove</mat-icon>
                  </button>
                  {{ row.quantityPerDay }}
                  <button mat-icon-button type="button" (click)="changeQty(i, 1)" aria-label="Increase">
                    <mat-icon>add</mat-icon>
                  </button>
                </td>
              </ng-container>
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef></th>
                <td mat-cell *matCellDef="let row; let i = index">
                  <button mat-icon-button type="button" (click)="removeRow(i)" aria-label="Remove">
                    <mat-icon>delete</mat-icon>
                  </button>
                </td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="composerColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: composerColumns"></tr>
            </table>
          }
          <div class="add-row">
            <mat-form-field appearance="outline" class="grow">
              <mat-label>Add a meal</mat-label>
              <mat-select [formControl]="addProductControl">
                @for (product of availableProducts(); track product.id) {
                  <mat-option [value]="product.id">
                    {{ product.name }} — {{ product.mealTime }} ({{ product.price | currency: 'USD' }})
                  </mat-option>
                }
              </mat-select>
            </mat-form-field>
            <button mat-stroked-button type="button" (click)="addRow()" [disabled]="addProductControl.value === null">
              <mat-icon>add</mat-icon>
              Add
            </button>
          </div>
        </mat-card>

        @if (!isNew() && priceHistory().length > 0) {
          <mat-card appearance="outlined" class="pad">
            <mat-card-title>Price history</mat-card-title>
            <mat-card-subtitle>Immutable — every price change appends a row.</mat-card-subtitle>
            <mat-list>
              @for (row of priceHistory(); track row.id) {
                <mat-list-item>
                  <mat-icon matListItemIcon>{{ row.effectiveTo === null ? 'radio_button_checked' : 'history' }}</mat-icon>
                  <span matListItemTitle>{{ row.price | currency: 'USD' }} / week</span>
                  <span matListItemLine>
                    {{ row.effectiveFrom | date: 'mediumDate' }} —
                    {{ row.effectiveTo ? (row.effectiveTo | date: 'mediumDate') : 'current' }}
                  </span>
                </mat-list-item>
              }
            </mat-list>
          </mat-card>
        }

        <div class="actions">
          <button mat-flat-button type="submit" [disabled]="form.invalid || composer().length === 0">
            {{ isNew() ? 'Create plan' : 'Save changes' }}
          </button>
          <button mat-button type="button" routerLink="/plans">Cancel</button>
          @if (composer().length === 0) {
            <span class="hint">Add at least one meal to save.</span>
          }
        </div>
      </form>
    </div>
  `,
  styles: `
    .layout {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .pad {
      padding: 16px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(200px, 1fr));
      gap: 0 16px;
      margin-top: 16px;
    }

    .span-2 {
      grid-column: span 2;
    }

    .add-row {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-top: 16px;
    }

    .grow {
      flex: 1;
    }

    .actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .hint {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }

    @media (max-width: 700px) {
      .grid {
        grid-template-columns: 1fr;
      }

      .span-2 {
        grid-column: span 1;
      }
    }
  `,
})
export class PlanEditComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly actions$ = inject(Actions);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly fb = inject(FormBuilder);
  private readonly plansService = inject(PlansService);
  private readonly productsService = inject(ProductsService);
  private readonly codeLists = inject(CodeListsService);

  /** Route param (component input binding); undefined on /plans/new. */
  readonly id = input<string>();

  protected readonly isNew = computed(() => !this.id());
  protected readonly composer = signal<ComposerRow[]>([]);
  protected readonly priceHistory = signal<Plan['priceHistory']>([]);
  protected readonly composerColumns = ['product', 'mealTime', 'qty', 'actions'];

  protected readonly categories = toSignal(this.codeLists.getList('plan-category'), { initialValue: [] });
  protected readonly types = toSignal(this.codeLists.getList('plan-type'), { initialValue: [] });
  private readonly products = toSignal(this.productsService.getAll(), { initialValue: [] });

  protected readonly availableProducts = computed(() => {
    const usedIds = new Set(this.composer().map((row) => row.productId));
    return this.products().filter((product) => product.active && !usedIds.has(product.id));
  });

  protected readonly addProductControl = this.fb.control<number | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    category: ['', Validators.required],
    type: ['', Validators.required],
    pricePerWeek: [0, [Validators.required, Validators.min(0.01)]],
    published: [false],
  });

  private editingPlan: Plan | null = null;

  ngOnInit(): void {
    const id = this.id();
    if (!id) return;
    this.plansService.get(+id).subscribe((plan) => {
      this.editingPlan = plan;
      this.form.patchValue(plan);
      this.composer.set([...plan.planProducts]);
      this.priceHistory.set([...plan.priceHistory].reverse());
    });
  }

  protected addRow(): void {
    const productId = this.addProductControl.value;
    const product = this.products().find((candidate) => candidate.id === productId);
    if (!product) return;
    this.composer.update((rows) => [
      ...rows,
      {
        productId: product.id,
        productName: product.name,
        mealTime: product.mealTime as MealTime,
        quantityPerDay: 1,
      },
    ]);
    this.addProductControl.setValue(null);
  }

  protected changeQty(index: number, delta: number): void {
    this.composer.update((rows) =>
      rows.map((row, i) => (i === index ? { ...row, quantityPerDay: Math.max(1, row.quantityPerDay + delta) } : row)),
    );
  }

  protected removeRow(index: number): void {
    this.composer.update((rows) => rows.filter((_, i) => i !== index));
  }

  protected save(): void {
    if (this.form.invalid || this.composer().length === 0) return;
    const value = this.form.getRawValue();

    if (this.editingPlan) {
      this.store.dispatch(
        PlansActions.update({ plan: { ...this.editingPlan, ...value, planProducts: this.composer() } }),
      );
    } else {
      this.store.dispatch(PlansActions.create({ plan: { ...value, planProducts: this.composer() } }));
    }

    this.actions$.pipe(ofType(PlansActions.saveSuccess, PlansActions.saveFailure), take(1)).subscribe((action) => {
      if (action.type === PlansActions.saveSuccess.type) {
        this.snackBar.open(`Plan "${value.name}" saved`, undefined, { duration: 2500 });
        this.router.navigateByUrl('/plans');
      } else {
        this.snackBar.open('Saving failed — try again', undefined, { duration: 3000 });
      }
    });
  }
}
