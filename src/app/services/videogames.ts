import { Injectable, signal } from '@angular/core';
import { Videogame } from '../models/videogame';

@Injectable({
  providedIn: 'root'
})
export class VideogamesService {
  
  private games = signal<Videogame[]>([
    {
      id: 1,
      title: 'The Legend of Zelda',
      genre: 'Aventura',
      platform: ['Nintendo Switch'],
      developer: 'Nintendo',
      rating: 9.5,
      imageUrl: 'imagenes/zelda.jpg', 
      description: 'Juego de aventuras épico en un mundo abierto'
    },
    {
      id: 2,
      title: 'Elden Ring',
      genre: 'RPG',
      platform: ['PS5', 'PC'],
      developer: 'FromSoftware',
      rating: 9.3,
      imageUrl: 'imagenes/elden.jpg', 
      description: 'Souls-like de mundo abierto'
    },
    {
      id: 3,
      title: 'Minecraft',
      genre: 'Sandbox',
      platform: ['PC', 'Consolas'],
      developer: 'Mojang',
      rating: 8.8,
      imageUrl: 'imagenes/minecraft.jpg',  
      description: 'Juego de construcción y supervivencia'
    }
  ]);

  getAllGames() {
    return this.games.asReadonly();
  }

  getGameById(id: number): Videogame | undefined {
    return this.games().find(g => g.id === id);
  }
}
