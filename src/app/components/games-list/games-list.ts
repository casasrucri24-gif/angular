import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VideogamesService } from '../../services/videogames';

@Component({
  selector: 'app-games-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './games-list.html',
  styleUrl: './games-list.css'
})
export class GamesListComponent {
  private service = inject(VideogamesService);
  games = this.service.getAllGames();
}