import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WatchlistService } from '../../services/watchlist.service';
import { Movie } from '../../services/movie.service';

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './watchlist.html',
  styleUrls: ['./watchlist.css']
})
export class Watchlist implements OnInit {
  @Input() watchlist: Movie[] = [];         
  @Output() remove = new EventEmitter<Movie>(); 

  constructor(private watchlistService: WatchlistService) {}

  ngOnInit() {
    this.watchlistService.getWatchlist().subscribe(list => {
      this.watchlist = list;
    });
  }

  removeMovie(movie: Movie) {
    this.watchlistService.remove(movie);
  }
}
