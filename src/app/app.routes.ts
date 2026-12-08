/*
 * Név: [Ide írd a neved]
 * Csoport: [Ide írd a csoportod]
 * Készítés dátuma: 2026. 12. 08.
 */

import { Routes } from '@angular/router';
import { About } from './about/about';
import { Albumlista } from './albumlista/albumlista';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Kezdőlap | Zenei albumok' },
  { path: 'albumok', component: Albumlista, title: 'Albumok | Zenei albumok' },
  { path: 'about', component: About, title: 'Névjegy | Zenei albumok' },
  { path: '**', redirectTo: '' },
];
