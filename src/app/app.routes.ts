import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { GamesListComponent } from './components/games-list/games-list';
import { GameDetailComponent } from './components/game-detail/game-detail';
import { AboutComponent } from './components/about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'games', component: GamesListComponent },
  { path: 'games/:id', component: GameDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];