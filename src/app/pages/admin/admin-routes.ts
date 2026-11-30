import { Routes } from "@angular/router";
import { PanelAdmin } from "./panel-admin/panel-admin";
import { AdminLibros } from "./admin-libros/admin-libros";
import { EditarLibro } from "./editar-libro/editar-libro";
import { sinGuardarGuard } from "../../guards/sin-guardar-guard";

export const AdminRoutes: Routes = [
  {
    path: '',
    component: PanelAdmin,
    data: {rol: 'admin'},
    children: [
      { path: '', redirectTo: 'libros', pathMatch: 'full' },
      { path: 'libros', component: AdminLibros },
      {
        path: 'libros/:id',
        component: EditarLibro,
        canDeactivate: [sinGuardarGuard]
      }
    ]
  }
]
