import {
  Directive,
  Input,
  ViewContainerRef,
  OnInit,
  OnDestroy,
  ComponentRef
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { DYN_FORM_GROUP } from '../../configs/constant/form.constant';
import { TextFieldComponent } from './text-field.component';
import { SelectFieldComponent } from './select-field.component';
import { DateFieldComponent } from './date-field.component';
import { TextareaFieldComponent } from './textarea-field.component';
import { CheckboxFieldComponent } from './checkbox-field.component';
import { FormField } from '../../configs/interface/config.interface';
import { FieldType } from '../../configs/enum/config.enum';

const COMPONENT_MAP: Partial<Record<FieldType, any>> = {
  [FieldType.TEXT]: TextFieldComponent,
  [FieldType.DATE]: DateFieldComponent,
  [FieldType.TEXTAREA]: TextareaFieldComponent,
  [FieldType.DROPDOWN]: SelectFieldComponent,
  [FieldType.MULTISELECT]: SelectFieldComponent,
  [FieldType.CHECKBOX]: CheckboxFieldComponent
};

@Directive({
  selector: '[dynamicField]',
  standalone: true
})
export class DynamicFieldDirective implements OnInit, OnDestroy {
  @Input('dynamicField') field!: FormField | any;

  compRef?: ComponentRef<any>;

  constructor(private vcr: ViewContainerRef) {}

  ngOnInit(): void {
  if (!this.field) return;
  const comp = COMPONENT_MAP[this.field.type as FieldType];
    if (!comp) return;

    // create form control with validators
    const validators = [];
    if (this.field.required) validators.push(Validators.required);
    if (this.field.validation?.pattern) validators.push(Validators.pattern(this.field.validation.pattern));
    if (this.field.validation?.minLength) validators.push(Validators.minLength(this.field.validation.minLength));
    if (this.field.validation?.maxLength) validators.push(Validators.maxLength(this.field.validation.maxLength));

  // choose sensible default values based on field type
  let initialValue: any = null;
  if (this.field.type === FieldType.MULTISELECT) initialValue = [];
  if (this.field.type === FieldType.CHECKBOX) initialValue = false;
  const control = new FormControl(initialValue, validators);
    DYN_FORM_GROUP.addControl(this.field.name, control);

    // create component
    // use modern createComponent API
    this.compRef = this.vcr.createComponent(comp);
    this.compRef.instance.field = this.field;
    this.compRef.instance.form = DYN_FORM_GROUP;
  }

  ngOnDestroy(): void {
    if (this.compRef) this.compRef.destroy();
    if (this.field && typeof this.field.name === 'string' && DYN_FORM_GROUP.contains(this.field.name)) {
      DYN_FORM_GROUP.removeControl(this.field.name);
    }
  }
}
