import { Routes } from "@angular/router";
import { MiCuenta } from "./mi-cuenta";
import { Perfil } from "../perfil/perfil";
import { Prestamos } from "../prestamos/prestamos";

export const MiCuentaRoutes: Routes = [
  {path: '',
  component: MiCuenta,
  children: [
    {path: '',redirectTo: 'perfil', pathMatch: 'full' },
    {path: 'perfil', component:Perfil},
    {path: 'prestamos', component: Prestamos}
  ]
},
]

