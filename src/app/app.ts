import { Component, inject, signal } from '@angular/core';
import { Footer } from './pages/footer/footer';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from './auth.service';


@Component({
  imports: [Footer, RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Biblioteca · Haoyi Li');

  protected authService = inject(AuthService);
  private router = inject(Router);

  salir() {
    this.authService.logout();
    this.router.navigateByUrl('/inicio');
  }
}
