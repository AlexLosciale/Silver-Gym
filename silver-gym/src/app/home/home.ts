import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { homedir } from 'os';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [CommonModule]
})
export class HomeComponent {
  orariApertura = signal([
    { giorno: 'Lunedì', orario: '7:00 - 23:00' },
    { giorno: 'Martedì', orario: '7:00 - 23:00' },
    { giorno: 'Mercoledì', orario: '7:00 - 23:00' },
    { giorno: 'Giovedì', orario: '7:00 - 23:00' },
    { giorno: 'Venerdì', orario: '7:00 - 23:00' },
    { giorno: 'Sabato', orario: '9:00 - 18:00' },
    { giorno: 'Domenica', orario: '9:00 - 18:00' }
  ]);
}
