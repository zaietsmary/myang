import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Watchlist } from './pages/watchlist/watchlist';

export const appRoutes: Routes = [
  { path: '', component: Home },
  { path: 'watchlist', component: Watchlist },
  { path: '**', redirectTo: '' }
];
