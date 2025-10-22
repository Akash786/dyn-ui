import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormConfig } from '../configs/interface/config.interface';

@Injectable({ providedIn: 'root' })
export class FormConfigService {
  constructor(private http: HttpClient) {}

  loadConfig(): Observable<FormConfig> {
    // expecting public/form-config.json to be served
    return this.http.get<FormConfig>('/form-config.json');
  }
}
