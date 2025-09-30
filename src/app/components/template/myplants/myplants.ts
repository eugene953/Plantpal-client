import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { MarkWateredComponent } from '../markwatered/markwatered';


interface Plant {
  id: number;
  name: string;
  imageUrl: string;
  wateringNeed?: {
    amountLiters: number;
    frequencyDays: number;
    lastWatered?: string | null;
    nextWatering?: string | null;
  } | null;
  wateringHistory?: Array<{
    id: number;
    date: string;
    amountLiters: number;
    note?: string;
  }>;
  notifications?: Array<{
    id: number;
    title: string;
    message: string;
    read: boolean;
    createdAt: string;
  }>;
}

@Component({
  selector: 'app-myplants',
  standalone: true,
  imports: [RouterModule, DatePipe, CommonModule, MarkWateredComponent],
  template: `
    <div class="dashboard-container">
      <h1>My Plants</h1>
      <p class="subtitle">Manage your plants, track watering, and update plant details.</p>

      <div class="plants-grid" *ngIf="plants.length; else noPlants">
        <div class="plant-card" *ngFor="let plant of plants">
          <img [src]="plant.imageUrl" [alt]="plant.name" class="plant-image">

          <div class="plant-info">
            <h2 class="plant-name">{{ plant.name }}</h2>
            
            <p class="watering-need" *ngIf="plant.wateringNeed">
              💧 {{ plant.wateringNeed.amountLiters }}L every {{ plant.wateringNeed.frequencyDays }} days
            </p>
            <p class="next-watering" *ngIf="plant.wateringNeed">
              Next watering: {{ plant.wateringNeed.nextWatering ? (plant.wateringNeed.nextWatering | date:'shortDate') : 'Not scheduled' }}
            </p>

            <div class="plant-actions">
              <button class="action-btn watered" (click)="openMarkWateredModal(plant)">Mark as Watered</button>
              <button class="action-btn edit" (click)="editPlant(plant)">Edit Plant</button>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noPlants>
        <p>No plants found. Add some plants to get started!</p>
      </ng-template>
    </div>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="selectedPlant">
      <div class="modal-content">
        <app-markwatered
          [plant]="selectedPlant"
          (close)="closeModal()"
          (saved)="onWateringSaved()">
        </app-markwatered>
      </div>
    </div>
  `,
  styleUrls: ['./myplants.css']
})
export class MyPlantsComponent implements OnInit {
  plants: Plant[] = [];
  apiUrl = environment.API_BASE_URL;
  selectedPlant: Plant | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchPlants();
  }

  fetchPlants() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get<Plant[]>(`${this.apiUrl}/plants`, { headers })
      .pipe(
        catchError(err => {
          console.error(err);
          alert('Failed to fetch plants');
          return of([]);
        })
      )
      .subscribe((data: Plant[]) => {
        this.plants = data.map(plant => ({
          ...plant,
          wateringNeed: plant.wateringNeed
            ? {
                ...plant.wateringNeed,
                nextWatering: plant.wateringNeed.nextWatering 
                  ? new Date(plant.wateringNeed.nextWatering).toISOString()
                  : null,
                lastWatered: plant.wateringNeed.lastWatered 
                  ? new Date(plant.wateringNeed.lastWatered).toISOString()
                  : null
              }
            : null
        }));
      });
  }

  openMarkWateredModal(plant: Plant) {
    this.selectedPlant = plant;
  }

  closeModal() {
    this.selectedPlant = null;
  }

  onWateringSaved() {
    this.closeModal();
    this.fetchPlants(); // refresh list after saving
  }

  editPlant(plant: Plant) {
    alert(`Edit ${plant.name} details.`);
  }
}
