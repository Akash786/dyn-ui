import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from './base-field.component';
import { ValidationInvalidDirective } from '../validation/validation-invalid.directive';
import { ValidationErrorComponent } from '../validation/validation-error.component';

@Component({
  selector: 'dyn-checkbox-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ValidationInvalidDirective, ValidationErrorComponent],
  template: `
     <div class="form-group form-check">
      <input type="checkbox" [formControl]="control!" class="form-check-input" id="{{field.label}}"/>
      <span *ngIf="field.label">{{ field.label }}</span>
      <label class="form-check-label" for="{{field.label}}">{{ field.label }}</label>
    </div>
    <validation-error [control]="control" [validation]="field.validation" [label]="field.label" [submitted]="isSubmitted"></validation-error>
  `
})
export class CheckboxFieldComponent extends BaseFieldComponent {}
