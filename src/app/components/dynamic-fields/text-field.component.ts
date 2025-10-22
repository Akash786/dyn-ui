import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from './base-field.component';
import { ValidationInvalidDirective } from '../validation/validation-invalid.directive';
import { ValidationErrorComponent } from '../validation/validation-error.component';

@Component({
  selector: 'dyn-text-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ValidationInvalidDirective, ValidationErrorComponent],
  template: `
    <div class="form-group">
    <label *ngIf="field.label">{{ field.label }}</label>
    <input type="email" class="form-control"  [formControl]="control!" type="text" [attr.placeholder]="field.label" [validationInvalid]="control" [submitted]="isSubmitted">
     <validation-error [control]="control" [validation]="field.validation" [label]="field.label" [submitted]="isSubmitted"></validation-error>
  </div>
  `
})
export class TextFieldComponent extends BaseFieldComponent {}
