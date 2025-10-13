import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
  imports: [CommonModule]
})
export class UserComponent {
  userName = signal('Mario Rossi');
  workouts = signal([
    { giorno: 'Lunedì', esercizi: ['Panca piana', 'Croci', 'Addominali'] },
    { giorno: 'Mercoledì', esercizi: ['Squat', 'Affondi', 'Polpacci'] },
    { giorno: 'Venerdì', esercizi: ['Trazioni', 'Rematore', 'Bicipiti'] }
  ]);
}
