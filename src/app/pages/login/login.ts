import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  returnUrl = input<string>();

  login() {
    this.authService.login();
    this.router.navigateByUrl(this.returnUrl() ?? '/admin');    
  }
}
