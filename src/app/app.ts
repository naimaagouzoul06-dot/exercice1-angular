import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfilComponent } from './profil/profil';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProfilComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  prenom: string = 'Agouzoul Naima'; 
  noteMax: number = 20;
  estEtudiant: boolean = true;
}