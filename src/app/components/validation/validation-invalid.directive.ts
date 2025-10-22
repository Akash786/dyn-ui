import { Directive, Input, HostBinding } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Directive({
  selector: '[validationInvalid]',
  standalone: true
})
export class ValidationInvalidDirective {
  @Input('validationInvalid') control?: AbstractControl | null;
  @Input() submitted = false;

  @HostBinding('class.is-invalid') get isInvalid() {
    if (!this.control) return false;
    const invalid = this.control.invalid;
    return !!(invalid && (this.control.touched || this.control.dirty || this.submitted));
  }
}
