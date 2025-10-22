import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from './base-field.component';
import { ValidationInvalidDirective } from '../validation/validation-invalid.directive';
import { ValidationErrorComponent } from '../validation/validation-error.component';

@Component({
  selector: 'dyn-textarea-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ValidationInvalidDirective, ValidationErrorComponent],
  template: `
    <div class="form-group">
    <label *ngIf="field.label" for="field.label">Example textarea</label>
    <textarea [formControl]="control!" class="form-control" id="field.label" [validationInvalid]="control" [submitted]="isSubmitted" rows="3"></textarea>
    <validation-error [control]="control" [validation]="field.validation" [label]="field.label" [submitted]="isSubmitted"></validation-error>
  </div>
  
  `
})
export class TextareaFieldComponent extends BaseFieldComponent {}
