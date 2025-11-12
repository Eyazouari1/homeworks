import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
selector: 'app-rechercher',
standalone: true,
imports:[FormsModule],
templateUrl: './rechercher.component.html',
styleUrl: './rechercher.component.scss'
})
export class RechercherComponent {
id!: number;
etudiant: any = null;
message = '';
constructor(private http: HttpClient) {}
rechercherEtudiant() {
this.http.get(`http://localhost:3001/etudiant/${this.id}`).subscribe({

next: (data:any) => {
if (data.message) {
this.message = data.message; 
this.etudiant = null;
} else {
this.etudiant = data;
this.message = '';
}
},
error: (err) => {
this.message = 'Erreur de connexion au serveur.';
this.etudiant = null;
}
});
}
}
