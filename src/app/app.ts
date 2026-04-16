import { Component } from '@angular/core';

interface Movie {
  title: string;
  rating: number;
  genre: string;
  isTrending: boolean;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  movies: Movie[] = [
    { title: 'Supernatural', rating: 9, genre: 'action', isTrending: true },
    { title: 'The Princess Diaries', rating: 7, genre: 'comedy', isTrending: false },
    { title: 'Forrest Gump', rating: 8.8, genre: 'drama', isTrending: true },
    { title: 'Avengers: Endgame', rating: 8.4, genre: 'action', isTrending: true },
    { title: 'Dumb and Dumber', rating: 4.5, genre: 'comedy', isTrending: false },
    { title: 'The Notebook', rating: 6.2, genre: 'drama', isTrending: false },
    { title: 'Interstellar', rating: 9.2, genre: 'scifi', isTrending: true },
    { title: 'Shrek', rating: 3.8, genre: 'animation', isTrending: false },
  ];
}
