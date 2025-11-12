import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VideogamesService } from '../../services/videogames';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  private service = inject(VideogamesService);
  totalGames = this.service.getAllGames()().length;
}