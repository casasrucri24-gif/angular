import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VideogamesService } from '../../services/videogames';
import { Videogame } from '../../models/videogame';

@Component({
  selector: 'app-game-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './game-detail.html',
  styleUrl: './game-detail.css'
})
export class GameDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(VideogamesService);
  
  game?: Videogame;
  
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.game = this.service.getGameById(id);
  }
}