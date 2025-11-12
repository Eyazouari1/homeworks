import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-modifier',
  standalone: true,
  imports: [],
  templateUrl: './modifier.component.html',
  styleUrl: './modifier.component.css'
})
export class ModifierComponent {
id: number|null=null;
message: string = '';
nom:string='';
constructor(private http: HttpClient) {}
ajouterEtudiant() {
this.http.put(`http://localhost:3001/modifier/${this.id}`, { nom: this.nom })
.subscribe({
next: (data:any) => {
this.message = data.message || `l'etudiant ${this.id}est modifier avec success`;
this.nom = '';
this.id=null;
},
error: () => {
this.message = 'Erreur lors de la modification';
}
});
}
}

