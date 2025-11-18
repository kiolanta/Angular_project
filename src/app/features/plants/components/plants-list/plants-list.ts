import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Plants } from '../../services/plants';
import { PlantViewModel } from '../../interfaces/plant.interface';

@Component({
  selector: 'app-plants-list',
  imports: [CommonModule],
  templateUrl: './plants-list.html',
  styleUrl: './plants-list.scss',
})
export class PlantsList implements OnInit {
  private readonly plantsService = inject(Plants);
  
  plants: PlantViewModel[] = [];
  isLoading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.loadPlants();
  }

  loadPlants(): void {
    this.isLoading = true;
    this.plantsService.getPlants().subscribe({
      next: (data) => {
        this.plants = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Помилка завантаження рослин';
        this.isLoading = false;
        console.error('Помилка:', err);
      }
    });
  }

  deletePlant(id: number): void {
    if (confirm('Ви впевнені, що хочете видалити цю рослину?')) {
      this.plantsService.deletePlant(id).subscribe({
        next: () => {
          this.loadPlants();
        },
        error: (err) => {
          alert('Помилка видалення');
          console.error('Помилка:', err);
        }
      });
    }
  }
}
