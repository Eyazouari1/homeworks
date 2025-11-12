import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-supprimer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './supprimer.component.html',
  styleUrl: './supprimer.component.css'
})
export class SupprimerComponent {
id:number|null=null;
message: string = '';

constructor(private http: HttpClient) {}
supprimerEtudiant() {
this.http.delete(`http://localhost:3001/supprimer/${this.id}`)
.subscribe({
next: (data:any) => {
this.message = data.message||`etudiant ${this.id} est supprimer avec success`;
this.id = null;

},
error: () => {
this.message = 'Erreur lors de suppression.';
}
});
}
}
