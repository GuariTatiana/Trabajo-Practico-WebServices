import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Make, Model, ModelsCache } from '../models/car';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private baseUrl = 'https://car-specs.p.rapidapi.com/v2';
  private apiKey = '6e9013cda1msh299cccc64d2254fp13d63ejsn87ee62b91662'; 

  private makesCache: Make[] | null = null;
  private modelsCache: ModelsCache = {};

  // Obtener marcas usando fetch (evita problemas de CORS)
  getMakes(): Observable<Make[]> {
    return new Observable(observer => {
      // Si hay caché, devolver inmediatamente
      if (this.makesCache) {
        console.log('📦 Devolviendo marcas desde caché');
        observer.next(this.makesCache);
        observer.complete();
        return;
      }

      console.log('🌐 Fetching makes from API...');
      
      fetch(`${this.baseUrl}/cars/makes`, {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': 'car-specs.p.rapidapi.com'
        }
      })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('✅ Marcas recibidas:', data.length);
        this.makesCache = data;
        observer.next(data);
        observer.complete();
      })
      .catch(error => {
        console.error('❌ Error fetching makes:', error);
        observer.error(error);
      });
    });
  }

  // Obtener modelos por marca
  getModelsByMakeId(makeId: string): Observable<Model[]> {
    return new Observable(observer => {
      if (this.modelsCache[makeId]) {
        console.log(`📦 Devolviendo modelos de ${makeId} desde caché`);
        observer.next(this.modelsCache[makeId]);
        observer.complete();
        return;
      }

      console.log(`🌐 Fetching models for make ${makeId}...`);
      
      fetch(`${this.baseUrl}/cars/makes/${makeId}/models`, {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': 'car-specs.p.rapidapi.com'
        }
      })
      .then(response => response.json())
      .then(data => {
        console.log(`✅ Modelos recibidos para ${makeId}:`, data.length);
        this.modelsCache[makeId] = data;
        observer.next(data);
        observer.complete();
      })
      .catch(error => {
        console.error(`❌ Error fetching models for ${makeId}:`, error);
        observer.error(error);
      });
    });
  }

  cacheModels(makeId: string, models: Model[]): void {
    this.modelsCache[makeId] = models;
  }
}