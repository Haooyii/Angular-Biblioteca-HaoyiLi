import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-panel-admin',
  styleUrl: './panel-admin.css',
  templateUrl: './panel-admin.html',
})
export class PanelAdmin {
  rol = input<string>();
}
