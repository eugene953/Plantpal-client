import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Plant {
  id: number;
  name: string;
  userId: number;
  createdAt: string;
  wateringNeed?: {
    id: number;
    frequency: number; // in days
    lastWatered: string;
    nextWatering: string;
    waterLevel: number; // percentage
  };
}

@Injectable({ providedIn: 'root' })
export class PlantService {
  constructor(private http: HttpClient) {}

  getUserPlants(userId: number, token: string): Observable<Plant[]> {
    return this.http.get<Plant[]>(`${environment.API_BASE_URL}/plants/user/${userId}`, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` }),
    });
  }
}
