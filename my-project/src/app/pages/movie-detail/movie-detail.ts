import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../services/movie.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css']
})
export class MovieDetail {
  @Input() movie!: Movie;
  @Input() watchlist: Movie[] = [];

  @Output() close = new EventEmitter<void>();
  @Output() addToWatchlist = new EventEmitter<Movie>();
  @Output() removeFromWatchlist = new EventEmitter<Movie>();

  addMovieToWatchlist() {
    if (this.movie) {
      this.addToWatchlist.emit(this.movie);
    }
  }

  isInWatchlist(): boolean {
    return this.watchlist.some(m => m.id === this.movie.id);
  }
}
