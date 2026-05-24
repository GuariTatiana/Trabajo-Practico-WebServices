import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = 'https://imdb-top-100-movies.p.rapidapi.com/';
  private apiKey = '5f4be845bamshd385d9ae0d03992p1249a4jsna1c8c75e642b';
  
  // Caché que persiste mientras la app esté abierta
  private moviesCache: Movie[] | null = null;

  constructor(private http: HttpClient) { }

  getTop100Movies(): Observable<Movie[]> {
    // Si ya tenemos los datos en caché, los devolvemos INMEDIATAMENTE
    if (this.moviesCache) {
      console.log('📦 Devolviendo películas desde CACHÉ (sin llamar a la API)');
      return of(this.moviesCache);
    }
    
    console.log('🌐 Primera carga: consultando API de películas...');
    const headers = new HttpHeaders({
      'X-RapidAPI-Key': this.apiKey,
      'X-RapidAPI-Host': 'imdb-top-100-movies.p.rapidapi.com'
    });
    
    return this.http.get<Movie[]>(this.apiUrl, { headers });
  }

  // Guardar en caché después de la primera carga
  setMoviesCache(movies: Movie[]): void {
    if (!this.moviesCache) {
      console.log('💾 Guardando películas en caché');
      this.moviesCache = movies;
    }
  }
}