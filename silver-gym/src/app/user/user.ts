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
    {
      giorno: 'Giorno 1',
      esercizi: [
        { nome: 'Leg Extension', serie: 3, ripetizioni: 10, recupero: 60 },
        { nome: 'Squat', serie: 3, ripetizioni: 12, recupero: 90 },
        { nome: 'Affondi', serie: 3, ripetizioni: 12, recupero: 60 },
        { nome: 'Leg Curl', serie: 3, ripetizioni: 12, recupero: 60 },
        { nome: 'Calf Raise', serie: 3, ripetizioni: 15, recupero: 45 },
        { nome: 'Addominali', serie: 3, ripetizioni: 20, recupero: 30 },
        { nome: 'Plank', serie: 3, ripetizioni: '30 sec', recupero: 30 },
        { nome: 'Glute Bridge', serie: 3, ripetizioni: 15, recupero: 45 }
      ]
    },
    {
      giorno: 'Giorno 2',
      esercizi: [
        { nome: 'Panca Piana', serie: 3, ripetizioni: 10, recupero: 90 },
        { nome: 'Croci', serie: 3, ripetizioni: 12, recupero: 60 },
        { nome: 'Shoulder Press', serie: 3, ripetizioni: 10, recupero: 60 },
        { nome: 'Alzate Laterali', serie: 3, ripetizioni: 12, recupero: 45 },
        { nome: 'Tricipiti Corda', serie: 3, ripetizioni: 12, recupero: 60 },
        { nome: 'Dips', serie: 3, ripetizioni: 10, recupero: 60 },
        { nome: 'Addominali', serie: 3, ripetizioni: 20, recupero: 30 },
        { nome: 'Plank Laterale', serie: 3, ripetizioni: '30 sec', recupero: 30 }
      ]
    },
    {
      giorno: 'Giorno 3',
      esercizi: [
        { nome: 'Trazioni', serie: 3, ripetizioni: 8, recupero: 90 },
        { nome: 'Rematore', serie: 3, ripetizioni: 10, recupero: 60 },
        { nome: 'Lat Pulldown', serie: 3, ripetizioni: 12, recupero: 60 },
        { nome: 'Curl Bicipiti', serie: 3, ripetizioni: 12, recupero: 60 },
        { nome: 'Hammer Curl', serie: 3, ripetizioni: 12, recupero: 45 },
        { nome: 'Face Pull', serie: 3, ripetizioni: 12, recupero: 45 },
        { nome: 'Addominali', serie: 3, ripetizioni: 20, recupero: 30 },
        { nome: 'Plank', serie: 3, ripetizioni: '30 sec', recupero: 30 }
      ]
    }
  ]);
}

