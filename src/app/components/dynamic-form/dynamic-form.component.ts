import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormConfigService } from '../../services/form-config.service';
import { DYN_FORM_GROUP } from '../../configs/constant/form.constant';
import { FormConfig, FormField } from '../../configs/interface/config.interface';
import { DynamicFieldDirective } from '../dynamic-fields/dynamic-field.directive';

@Component({
  selector: 'dyn-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DynamicFieldDirective],
  template: `
    <h2 *ngIf="config?.title">{{ config?.title }}</h2>
  <div class="form-wrapper">
    <div class="form-card">
      <form (ngSubmit)="submit()">
        <ng-container *ngFor="let f of fields">
          <div dynamicField [dynamicField]="f"></div>
        </ng-container>
        <div class="form-actions">
          <button type="submit" [disabled]="form.invalid">Submit</button>
        </div>
      </form>

      <section *ngIf="submitted">
        <h3>Submitted values</h3>
        <div *ngFor="let key of resultKeys()">
          <strong>{{ key }}:</strong>
          <span>{{ formatValue(result[key]) }}</span>
        </div>
      </section>
    </div>
  </div>
  `
})
export class DynamicFormComponent implements OnInit {
  config?: FormConfig;
  submitted = false;
  result: any;
  readonly form = DYN_FORM_GROUP;
  
  get fields(): FormField[] {
    return this.config?.fields ?? [];
  }

  constructor(private svc: FormConfigService) {}

  ngOnInit(): void {
    this.svc.loadConfig().subscribe(cfg => this.config = cfg);
  }

  submit() {
    this.submitted = true;
    // mark the shared form group as submitted for child components to read
    try { (DYN_FORM_GROUP as any).__submitted = true; } catch {}
    this.result = DYN_FORM_GROUP.getRawValue();
  }

  resultKeys() {
    return Object.keys(this.result || {});
  }

  formatValue(v: any) {
    if (Array.isArray(v)) return v.join(', ');
    return v === null || v === undefined ? '' : v.toString();
  }
}
