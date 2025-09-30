import { Component } from '@angular/core'; 
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-addplant',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule],
  template: `
    <div class="dashboard-form-wrapper">
      <h1>Add New Plant</h1>
      <p class="subtitle">Fill in the details below to add a new plant to your collection.</p>

      <form [formGroup]="plantForm" (ngSubmit)="onSubmit()" class="plant-form" enctype="multipart/form-data">
        <div class="form-group">
          <label for="name">Plant Name</label>
          <input type="text" id="name" formControlName="name" placeholder="Enter plant name" />
        </div>

        <div class="form-group">
          <label for="species">Species</label>
          <input type="text" id="species" formControlName="species" placeholder="Enter plant species" />
        </div>

        <div class="form-group">
          <label for="purchaseDate">Purchase Date</label>
          <input type="date" id="purchaseDate" formControlName="purchaseDate" />
        </div>

        <div class="form-group">
          <label for="image">Upload Image</label>
          <input type="file" id="image" (change)="onFileSelected($event)" accept="image/*" />
        </div>

        <div class="form-group">
          <label for="amountLiters">Water Amount (Liters)</label>
          <input type="number" id="amountLiters" formControlName="amountLiters" placeholder="Enter number of liters" />
        </div>

        <div class="form-group">
          <label for="frequencyDays">Watering Frequency (Days)</label>
          <input type="number" id="frequencyDays" formControlName="frequencyDays" placeholder="Enter number of days" />
        </div>

        <button type="submit" class="action-btn primary" [disabled]="plantForm.invalid">Add Plant</button>
      </form>
    </div>
  `,
  styleUrls: ['./addplant.css']
})
export class AddPlantComponent {
  plantForm: FormGroup;
  selectedFile: File | null = null;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.plantForm = this.fb.group({
      name: ['', Validators.required],
      species: [''],
      purchaseDate: [''],
      amountLiters: [null],
      frequencyDays: [null],
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) this.selectedFile = file;
  }

  onSubmit() {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('name');

    if (!userId || !userName) {
      alert('User not logged in.');
      return;
    }

    if (!this.plantForm.valid || !this.selectedFile) {
      alert('Please fill in all required fields and select an image.');
      return;
    }

    const formData = new FormData();
    formData.append('userId', userId);
    formData.append('userName', userName); // optional, if backend needs user name
    formData.append('name', this.plantForm.value.name);
    if (this.plantForm.value.species) formData.append('species', this.plantForm.value.species);
    if (this.plantForm.value.purchaseDate) formData.append('purchaseDate', this.plantForm.value.purchaseDate);
    formData.append('image', this.selectedFile);
    formData.append(
      'wateringNeed',
      JSON.stringify({
        amountLiters: this.plantForm.value.amountLiters || 0,
        frequencyDays: this.plantForm.value.frequencyDays || 0
      })
    );

    this.http
      .post(`${environment.API_BASE_URL}/plants`, formData, {
        headers: new HttpHeaders({
          Authorization: `Bearer ${token}`
        }),
      })
      .subscribe({
        next: (res) => {
          alert('Plant added successfully!');
          this.plantForm.reset();
          this.selectedFile = null;
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          alert(err.error?.message || 'Failed to add plant');
        }
      });
  }
}
