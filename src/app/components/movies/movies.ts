import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies implements OnInit{
  movies: Movie[] = [];
  loading = true;
  errorMessage = '';

  constructor(private movieService: MovieService) { }

  ngOnInit(): void {
  console.log('Llamando a la API...');
  
  this.movieService.getTop100Movies().subscribe({
    next: (data) => {
      console.log('Datos recibidos:', data);
      this.movies = data;
      
      // Guardar en caché SOLO si es la primera vez
      this.movieService.setMoviesCache(data);
      
      this.loading = false;
    },
    error: (err) => {
      console.error('Error:', err);
      this.errorMessage = 'Error al cargar las películas';
      this.loading = false;
    }
  });
}
}
