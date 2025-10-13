import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-schedule',
  standalone: true,
  templateUrl: './schedule.html',
  styleUrls: ['./schedule.css'],
  imports: [CommonModule]
})
export class ScheduleComponent {
  classes = signal([
    { nome: 'Yoga', orario: 'Lunedì 18:00 - 19:00', istruttore: 'Giulia' },
    { nome: 'Crossfit', orario: 'Martedì 19:30 - 20:30', istruttore: 'Marco' },
    { nome: 'Spinning', orario: 'Giovedì 18:30 - 19:30', istruttore: 'Anna' },
  ]);
}