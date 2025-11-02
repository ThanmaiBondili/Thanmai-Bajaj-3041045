import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthRequest } from '../models/auth-request';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { RegisterRequest } from '../models/register-request';

@Injectable({
  providedIn: 'root',
})
export class SecurityApi {
  private _baseUrl: string = 'http://localhost:9090/api';
  private _httpClient = inject(HttpClient);

  public authenticateCredentials(user: AuthRequest): Observable<AuthResponse> {
    return this._httpClient
      .post<AuthResponse>(`${this._baseUrl}/auth/login`, user, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .pipe(
        tap({
          next: (response) => {
            console.log('Auth Response:', response);
            if (response.token) {
              localStorage.setItem('token', response.token);
              localStorage.setItem('role', response.user.role);
              localStorage.setItem('email', response.user.email);
              localStorage.setItem('userName', response.user.name);
            }
          },
        })
      );
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  getUserName(): string | null {
    return localStorage.getItem('userName');
  }

  logout(): void {
    localStorage.clear();
  }

  public registerUser(register: RegisterRequest): Observable<AuthResponse> {
    return this._httpClient.post<AuthResponse>(`${this._baseUrl}/auth/register`, register);
  }
}
