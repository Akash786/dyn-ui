import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from './base-field.component';
import { ValidationInvalidDirective } from '../validation/validation-invalid.directive';
import { ValidationErrorComponent } from '../validation/validation-error.component';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'dyn-date-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ValidationInvalidDirective, ValidationErrorComponent, NgbDatepickerModule],
  template: `
    <label *ngIf="field.label">{{ field.label }}</label>
    <div class="input-group">
      <input class="form-control"
             placeholder="YYYY-MM-DD"
             [formControl]="control!"
             ngbDatepicker
             #d="ngbDatepicker"
             [validationInvalid]="control"
             [submitted]="isSubmitted"
             (click)="$event.stopPropagation()"
      />
      <button type="button" class="btn btn-outline-secondary" (click)="d.toggle(); $event.stopPropagation()">📅</button>
    </div>
    <validation-error [control]="control" [validation]="field.validation" [label]="field.label" [submitted]="isSubmitted"></validation-error>
  `
})
export class DateFieldComponent extends BaseFieldComponent {}
