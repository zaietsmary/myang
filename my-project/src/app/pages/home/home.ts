import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService, Movie, MovieResponse } from '../../services/movie.service';
import { MovieDetail } from '../movie-detail/movie-detail'; 
import { MovieCard } from '../../components/movie-card/movie-card';
import { WatchlistService } from '../../services/watchlist.service';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MovieDetail, MovieCard],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  movies: Movie[] = [];
  watchlist: Movie[] = [];
  selectedMovie: Movie | null = null;
  currentPage: number = 1;

nextPage() {
  this.currentPage++;
  this.loadPopularMovies(this.currentPage);
}

prevPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
    this.loadPopularMovies(this.currentPage);
  }
}

constructor(private movieService: MovieService, private watchlistService: WatchlistService) {}

ngOnInit() {
  this.loadPopularMovies();
  this.watchlistService.getWatchlist().subscribe(list => {
    this.watchlist = list;
  });
}

loadPopularMovies(page: number = 1) {
  this.movieService.getPopularMovies(page).subscribe((data: MovieResponse) => {
    this.movies = data.results;
  });
}

addToWatchlist(movie: Movie) {
  this.watchlistService.add(movie);
}

removeFromWatchlist(movie: Movie) {
  this.watchlistService.remove(movie); 
  this.watchlist = this.watchlist.filter(m => m.id !== movie.id); 
}

showDetails(movie: Movie) {
  this.selectedMovie = movie; 
}

closeModal() {
  this.selectedMovie = null; 
}
}
