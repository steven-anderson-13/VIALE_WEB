import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { API_CONFIG } from '../config/api.config';

export interface LoginRequest {
  usuario: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  mensaje: string;
  token: string;
  tokenType: string;
  expira: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`,
      request
    ).pipe(
      tap(response => {
        if (response.success && response.token) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('tokenType', response.tokenType);
          localStorage.setItem('expira', response.expira);
        }
      })
    );
  }

  constructor(private http: HttpClient) {}
}
