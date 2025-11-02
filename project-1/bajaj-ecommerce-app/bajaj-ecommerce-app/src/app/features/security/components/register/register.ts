import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthRequest } from '../../models/auth-request';
import { AuthResponse } from '../../models/auth-response';
import { SecurityApi } from '../../services/security-api';
import { RegisterRequest } from '../../models/register-request';

@Component({
  selector: 'bajaj-register',
  imports: [RouterModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected user: RegisterRequest = new RegisterRequest();
  protected authResponse: AuthResponse;
  private _securityApi = inject(SecurityApi);
  private _router = inject(Router);

  private _activatedRoute = inject(ActivatedRoute);
  private _returnUrl: string;

  ngOnInit(): void {
    this._returnUrl = this._activatedRoute.snapshot.queryParams['returnUrl'];
  }

  protected onSubmit(): void {
    this._securityApi.registerUser(this.user).subscribe({
      next: (response) => {
        if (response.token) {
          console.log(response.user);
          if (this._returnUrl) {
            this._router.navigate([this._returnUrl]);
          } else {
            this._router.navigate(['/']);
          }
        } else {
          console.error('Authentication failed. Please try again.');
        }
      },
    });
  }
}
