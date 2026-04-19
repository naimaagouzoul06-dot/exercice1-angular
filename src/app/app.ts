import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  prenom: string = 'Agouzoul Naima'; 
  noteMax: number = 20;
  estEtudiant: boolean = true;
}