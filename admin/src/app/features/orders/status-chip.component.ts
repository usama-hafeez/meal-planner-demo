import { Component, computed, input } from '@angular/core';

const STATUS_STYLES: Record<string, { bg: string; fg: string }> = {
  'Pending': { bg: '#fff3e0', fg: '#7a4f01' },
  'Confirmed': { bg: '#e3f2fd', fg: '#0d47a1' },
  'Out for delivery': { bg: '#ede7f6', fg: '#4527a0' },
  'Delivered': { bg: '#e8f5e9', fg: '#1b5e20' },
  'Cancelled': { bg: '#fbe9e7', fg: '#b71c1c' },
};

@Component({
  selector: 'app-status-chip',
  template: `
    <span class="chip" [style.background]="style().bg" [style.color]="style().fg">{{ status() }}</span>
  `,
  styles: `
    .chip {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
    }
  `,
})
export class StatusChipComponent {
  readonly status = input.required<string>();
  protected readonly style = computed(() => STATUS_STYLES[this.status()] ?? { bg: '#eceff1', fg: '#37474f' });
}
