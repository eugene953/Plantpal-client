import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core'; 
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';

interface WateringRecord {
  id: number;
  plantId: number;
  plantName: string;
  date: string;
  amountLiters: number;
  note?: string;
  status?: string; 
}

@Component({
  selector: 'app-watering-history',
  standalone: true,
  imports: [RouterModule, DatePipe, CommonModule],
  template: `
    <div class="watering-container">
      <h1>Watering History</h1>
      <p class="subtitle">Track all your plant watering activities and see when your plants were last watered.</p>

      <section class="watering-table-section" *ngIf="wateringHistory.length; else noHistory">
        <table class="watering-table">
          <thead>
            <tr>
              <th>Plant Name</th>
              <th>Last Watered</th>
              <th>Water Amount (L)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let record of wateringHistory">
              <td>{{ record.plantName }}</td>
              <td>{{ record.date | date:'shortDate' }}</td>
              <td>{{ record.amountLiters }}</td>
              <td [class.pending]="record.status === 'Pending'" 
                  [class.completed]="record.status === 'Completed'">
                {{ record.status || 'Completed' }}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <ng-template #noHistory>
        <p>No watering history found. Water your plants to get started!</p>
      </ng-template>
    </div>
  `,
  styleUrls: ['./watering-history.css']
})
export class WateringHistoryComponent implements OnInit {
  wateringHistory: WateringRecord[] = [];
  apiUrl = environment.API_BASE_URL;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchWateringHistory();
  }

  fetchWateringHistory() {
    const token = localStorage.getItem('token');
    if (!token) return;

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get<WateringRecord[]>(`${this.apiUrl}/watering-history`, { headers })
      .pipe(
        catchError(err => {
          console.error(err);
          alert('Failed to fetch watering history');
          return of([]);
        })
      )
      .subscribe(data => {
        // Optional: sort by date descending
        this.wateringHistory = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      });
  }
}
