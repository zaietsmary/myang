import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
}

export interface MovieResponse {
  results: Movie[];
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiKey = '1eb7144d9e27cc2e4702d478341518da';
  private apiUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getPopularMovies(page: number = 1) {
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&language=uk-UA&page=${page}`
    );
  }
}
