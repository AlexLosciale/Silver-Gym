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
    {
      nome: 'Yoga',
      istruttore: 'Giulia Bianchi',
      image: '/yoga.jpeg',
      costo: '€50 / mese',
      sessioni: [
        { giorno: 'Lunedì', orario: '18:00 - 20:00' },
        { giorno: 'Mercoledì', orario: '18:00 - 20:00' },
        { giorno: 'Venerdì', orario: '18:00 - 20:00' }
      ]
    },
    {
      nome: 'Boxe',
      istruttore: 'Luca Rossi',
      image: '\istockphoto-970126044-612x612.jpg',
      costo: '€60 / mese',
      sessioni: [
        { giorno: 'Martedì', orario: '17:00 - 19:00' },
        { giorno: 'Giovedì', orario: '17:00 - 19:00' },
        { giorno: 'Sabato', orario: '10:00 - 12:00' }
      ]
    },
    {
      nome: 'Crossfit',
      istruttore: 'Marco Verdi',
      image: '/crossfit-esercizi-.jpg',
      costo: '€70 / mese',
      sessioni: [
        { giorno: 'Lunedì', orario: '19:00 - 21:00' },
        { giorno: 'Mercoledì', orario: '19:00 - 21:00' },
        { giorno: 'Venerdì', orario: '19:00 - 21:00' }
      ]
    }
  ]);
}
