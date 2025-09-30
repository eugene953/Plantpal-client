import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-markwatered',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule],
  template: `
    <div class="modal-backdrop">
      <div class="modal-content">
        <button class="close-btn" (click)="onClose()">×</button>
        <h2 class="modal-title">Mark {{ plant?.name }} as Watered</h2>

        <form [formGroup]="waterForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="amountLiters">Water Amount (Liters)</label>
            <input 
              type="number" 
              id="amountLiters" 
              formControlName="amountLiters" 
              placeholder="Enter amount in liters" />
          </div>

          <div class="form-group">
            <label for="note">Note</label>
            <textarea 
              id="note" 
              formControlName="note" 
              placeholder="Optional notes (e.g., added fertilizer)">
            </textarea>
          </div>

          <div class="modal-actions">
            <button type="button" class="action-btn cancel" (click)="onClose()">Cancel</button>
            <button type="submit" class="action-btn primary" [disabled]="waterForm.invalid">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrls: ['./markwatered.css']
})
export class MarkWateredComponent {

  @Input() plant: any;  
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  waterForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.waterForm = this.fb.group({
      amountLiters: [null, [Validators.required, Validators.min(0.1)]],
      note: [''],
    });
  }

  onClose() {
    this.waterForm.reset();
    this.close.emit();
  }

  onSubmit() {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    if (!userId || !this.plant?.id) {
      alert('User or Plant not found.');
      return;
    }

    if (!this.waterForm.valid) {
      alert('Please enter the required fields.');
      return;
    }

    const payload = {
      userId,
      amountLiters: this.waterForm.value.amountLiters,
      note: this.waterForm.value.note || '',
    };

    this.http
      .post(`${environment.API_BASE_URL}/plants/${this.plant.id}/water`, payload, {
        headers: new HttpHeaders({
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }),
      })
      .subscribe({
        next: (res: any) => {
          alert(`Plant "${res.plantName}" watered successfully!`);
          this.waterForm.reset();
          this.saved.emit(); // notify parent to refresh list
          this.close.emit(); // close modal
        },
        error: (err) => {
          console.error(err);
          alert(err.error?.message || 'Failed to save watering record');
        },
      });
  }
}
