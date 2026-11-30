import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  private readonly _logueado = signal(false);

  readonly logueado = this._logueado.asReadonly();

  login(){
    this._logueado.set(true);
  }

  logout(){
    this._logueado.set(false);
  }
}
