import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService} from '../../services/car';
import { Make, Model } from '../../models/car';

@Component({
  selector: 'app-car-makes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-makes.html',
  styleUrl: './car-makes.css',
})
export class CarMakesComponent implements OnInit{
   makes: Make[] = [];
  loading = true;
  errorMessage = '';
  
  // Variables para el modal
  selectedMake: Make | null = null;
  models: Model[] = [];
  loadingModels = false;

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadMakes();
  }

  loadMakes(): void {
    this.carService.getMakes().subscribe({
      next: (data) => {
        this.makes = data;
        this.loading = false;
        console.log(`✅ ${this.makes.length} marcas cargadas`);
      },
      error: (err) => {
        console.error('Error cargando marcas:', err);
        this.errorMessage = 'Error al cargar las marcas. Verifica tu API Key.';
        this.loading = false;
      }
    });
  }

  // Abrir modal con los modelos de la marca seleccionada
  showModels(make: Make): void {
    this.selectedMake = make;
    this.loadingModels = true;
    this.models = [];
    
    // Abrir el modal manualmente
    const modalElement = document.getElementById('modelsModal');
    if (modalElement) {
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show();
    }

    // Cargar los modelos
    this.carService.getModelsByMakeId(make.id).subscribe({
      next: (data) => {
        this.models = data;
        this.loadingModels = false;
        
        this.carService.cacheModels(make.id, data);
        console.log(`✅ ${this.models.length} modelos cargados para ${make.name}`);
      },
      error: (err) => {
        console.error('Error cargando modelos:', err);
        this.loadingModels = false;
        this.models = [];
      }
    });
  }

  // Cerrar modal
  closeModal(): void {
    const modalElement = document.getElementById('modelsModal');
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      modal?.hide();
    }
    this.selectedMake = null;
    this.models = [];
  }
}
