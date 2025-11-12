import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({
selector: 'app-afficher',
standalone: true,
imports: [],
templateUrl: './afficher.component.html',
styleUrls: ['./afficher.component.scss']
})
export class AfficherComponent {
etudiants: any;
constructor(private http: HttpClient) {}
ngOnInit() {
this.http.get('http://localhost:3001/etudiants').subscribe((data) => {
this.etudiants = data;
});
}
}
