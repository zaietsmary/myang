import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../services/movie.service';
import { CommonModule, DatePipe } from '@angular/common'; 

@Component({
  selector: 'app-movie-card',
  standalone: true,
   imports: [CommonModule, DatePipe], 
  templateUrl: './movie-card.html',
  styleUrls: ['./movie-card.css']
})
export class MovieCard {
  @Input() movie!: Movie;
  @Output() showDetails = new EventEmitter<Movie>();
  @Output() addToWatchlist = new EventEmitter<Movie>();
}
