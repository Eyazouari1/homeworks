import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
selector: 'app-ajouter',
standalone: true,
imports:[FormsModule],
templateUrl: './ajouter.component.html',
styleUrl: './ajouter.component.scss'
})
export class AjouterComponent {
nom: string = '';
message: string = '';
constructor(private http: HttpClient) {}
ajouterEtudiant() {
this.http.post('http://localhost:3001/ajouter', { nom: this.nom })
.subscribe({
next: (data:any) => {
this.message = data.message+ ' avec l’ID '+data.id;
this.nom = '';
},
error: () => {
this.message = 'Erreur lors de l’ajout.';
}
});
}
}