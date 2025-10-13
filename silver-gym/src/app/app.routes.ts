import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { UserComponent } from './user/user';
import { ScheduleComponent } from './schedule/schedule';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'user', component: UserComponent },
  { path: 'schedule', component: ScheduleComponent },
];
