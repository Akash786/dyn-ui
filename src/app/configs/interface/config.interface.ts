
import { FieldType } from '../enum/config.enum';

export interface FormConfig {
  title: string;
  fields: FormField[];
}

export interface FormField {
  label: string;
  name: string;
  type: FieldType;
  required?: boolean;
  validation?: FieldValidation;
  options?: string[];
}

export interface FieldValidation {
  pattern?: string;
  message?: string;
  minLength?: number;
  maxLength?: number;
}

