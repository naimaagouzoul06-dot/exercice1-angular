import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class ProfilComponent {
  nom: string = 'Agouzoul';
  prenom: string = 'Naima';
  email: string = 'Naima@exemple.com';
  niveau: string = 'ILISI 1';
}
