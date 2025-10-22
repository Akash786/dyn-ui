import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from './base-field.component';
import { ValidationInvalidDirective } from '../validation/validation-invalid.directive';
import { ValidationErrorComponent } from '../validation/validation-error.component';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbDropdown } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'dyn-select-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ValidationInvalidDirective, ValidationErrorComponent, NgbDropdownModule],
  template: `

  <div class="form-group">
   <label *ngIf="field.label">{{ field.label }}</label>
    <ng-container *ngIf="field.type === 'multiselect'; else single">
  <div ngbDropdown class="d-inline-block" #dd="ngbDropdown" [autoClose]="'outside'">
        <button type="button" class="btn btn-outline-secondary dropdown-toggle" id="dropdownBasic" ngbDropdownToggle>
          {{ toggleLabel() }}
        </button>
        <div ngbDropdownMenu aria-labelledby="dropdownBasic">
          <label class="dropdown-item" *ngFor="let opt of field.options">
            <input class="form-check-input me-2" type="checkbox" [checked]="isSelected(opt)" (click)="$event.stopPropagation()" (change)="toggleOption(opt, dd)" />
            <span>{{ opt }}</span>
          </label>
        </div>
      </div>
    </ng-container>
    <ng-template #single>
      <select class="form-select" [formControl]="control!" [validationInvalid]="control" [submitted]="isSubmitted">
        <option value="">Select</option>
        <option *ngFor="let opt of field.options" [value]="opt">{{ opt }}</option>
      </select>
    </ng-template>
    <validation-error [control]="control" [validation]="field.validation" [label]="field.label" [submitted]="isSubmitted"></validation-error>
  </div>
  `
})
export class SelectFieldComponent extends BaseFieldComponent {
  @ViewChild('dd') dropdown?: NgbDropdown;

  // If true, close the dropdown after selecting/deselecting an option
  autoCloseOnSelect = false;

  toggleLabel(): string {
    const val = this.control?.value;
    if (!Array.isArray(val) || val.length === 0) return 'Select options';
    // show up to 3 selected items, otherwise show count
    if (val.length <= 3) return val.join(', ');
    return `${val.length} selected`;
  }
  isSelected(opt: string): boolean {
    const val = this.control?.value;
    return Array.isArray(val) && val.indexOf(opt) > -1;
  }

  toggleOption(opt: string, dd?: NgbDropdown) {
    const val = this.control?.value ?? [];
    if (!Array.isArray(val)) return;
    const idx = val.indexOf(opt);
    const next = [...val];
    if (idx > -1) next.splice(idx, 1);
    else next.push(opt);
    this.control?.setValue(next);
    this.control?.markAsDirty();
    this.control?.updateValueAndValidity();

    // close dropdown optionally
    if (this.autoCloseOnSelect) {
      // prefer the passed dropdown reference, else use ViewChild
      (dd ?? this.dropdown)?.close();
    }
  }
}
