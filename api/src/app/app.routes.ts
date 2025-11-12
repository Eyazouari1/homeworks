import { Routes } from '@angular/router';
import { AjouterComponent } from './ajouter/ajouter.component';
import { SupprimerComponent} from './supprimer/supprimer.component';
import { ModifierComponent} from './modifier/modifier.component';
import { RechercherComponent } from './rechercher/rechercher.component';
import { AfficherComponent } from './afficher/afficher.component';
    
export const routes: Routes = [
     { path: '', component: AfficherComponent }, 
      { path: 'ajouter', component: AjouterComponent },  
       { path: 'modifier', component: ModifierComponent },   
        { path: 'supprimer', component:SupprimerComponent },
          { path: 'rechercher', component:RechercherComponent},
    
    

];
