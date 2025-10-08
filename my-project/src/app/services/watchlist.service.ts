import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Movie } from './movie.service';

@Injectable({ providedIn: 'root' })
export class WatchlistService {
  private watchlist: Movie[] = [];
  private watchlist$ = new BehaviorSubject<Movie[]>([]);

  getWatchlist() {
    return this.watchlist$.asObservable();
  }

  add(movie: Movie) {
    if (!this.watchlist.some(m => m.id === movie.id)) {
      this.watchlist.push(movie);
      this.watchlist$.next([...this.watchlist]); 
    }
  }

  remove(movie: Movie) {
    this.watchlist = this.watchlist.filter(m => m.id !== movie.id);
    this.watchlist$.next([...this.watchlist]);
  }
}
