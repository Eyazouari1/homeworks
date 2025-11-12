import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AfficherComponent } from './afficher/afficher.component';
import { RechercherComponent } from './rechercher/rechercher.component';
import { AjouterComponent } from './ajouter/ajouter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RechercherComponent,AjouterComponent,AfficherComponent ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 
}
