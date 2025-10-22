import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl } from '@angular/forms';
import { FieldValidation } from '../../configs/interface/config.interface';

@Component({
  selector: 'validation-error',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-danger small mt-1" *ngIf="show">
      {{ message }}
    </div>
  `
})
export class ValidationErrorComponent {
  @Input() control?: AbstractControl | null;
  @Input() validation?: FieldValidation | null;
  @Input() label?: string;
  @Input() submitted = false;

  get show(): boolean {
    if (!this.control) return false;
    const invalid = this.control.invalid;
    const visible = (this.control.touched || this.control.dirty || this.submitted);
    return !!(invalid && visible);
  }

  get message(): string {
    if (!this.control || !this.control.errors) return '';
    const errs = this.control.errors as Record<string, any>;
    if (errs['required']) return `${this.label ?? 'This field'} is required`;
    if (errs['pattern']) return this.validation?.message ?? 'Invalid format';
    if (errs['minlength']) return `Minimum length is ${this.validation?.minLength ?? errs['minlength'].requiredLength}`;
    if (errs['maxlength']) return `Maximum length is ${this.validation?.maxLength ?? errs['maxlength'].requiredLength}`;
    return 'Invalid value';
  }
}
