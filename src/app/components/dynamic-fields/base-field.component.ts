import { OnDestroy, OnInit, Input, Directive } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { FormField } from '../../configs/interface/config.interface';

@Directive()
export abstract class BaseFieldComponent implements OnInit, OnDestroy {
  @Input() field!: FormField;
  @Input() form!: FormGroup;

  control?: FormControl;
  subs: Subscription[] = [];

  protected initControl() {
    if (!this.form || !this.field) return;
    const existing = this.form.get(this.field.name);
    if (existing && existing instanceof FormControl) {
      this.control = existing as FormControl;
      return;
    }
    const ctrl = this.form.get(this.field.name);
    if (ctrl && ctrl instanceof FormControl) this.control = ctrl as FormControl;
  }

  ngOnInit(): void {
    this.initControl();
  }

  get errorMessage(): string | null {
    if (!this.control || !this.field) return null;
    if (this.control.hasError('required')) return `${this.field.label || this.field.name} is required`;
    if (this.control.hasError('pattern')) return this.field.validation?.message || 'Invalid format';
    if (this.control.hasError('minlength')) return `Minimum length is ${this.field.validation?.minLength}`;
    if (this.control.hasError('maxlength')) return `Maximum length is ${this.field.validation?.maxLength}`;
    return null;
  }

  get isSubmitted(): boolean {
    try {
      return !!(this.form && (this.form as any).__submitted);
    } catch {
      return false;
    }
  }

  get shouldShowError(): boolean {
    if (!this.control) return false;
    const hasError = !!this.errorMessage;
    return hasError && (this.control.touched || this.control.dirty || this.isSubmitted);
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}
