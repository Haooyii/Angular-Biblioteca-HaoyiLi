import { CanDeactivateFn } from '@angular/router';

export interface ConSinguardar {
  haySinGuardar(): boolean;
}

export const sinGuardarGuard: CanDeactivateFn<ConSinguardar> = (componente) => {
  if (!componente.haySinGuardar()) {
    return true;
  }
  return confirm('Hay cambios sin guardar. ¿Estás seguro que quieres salir?')
};
