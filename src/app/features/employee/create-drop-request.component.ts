import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { DropRequestService } from '@app/core/services/drop-request.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-drop-request',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule
  ],
  template: `
    <div class="container">
      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>Create Drop Request</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Employee Name</mat-label>
              <input matInput formControlName="employeeName" required />
              <mat-error *ngIf="form.get('employeeName')?.hasError('required')">
                Name is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Employee ID</mat-label>
              <input matInput formControlName="employeeId" required />
              <mat-error *ngIf="form.get('employeeId')?.hasError('required')">
                Employee ID is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Drop Location</mat-label>
              <input matInput formControlName="dropLocation" required />
              <mat-error *ngIf="form.get('dropLocation')?.hasError('required')">
                Drop location is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Requested Date & Time</mat-label>
              <input matInput type="datetime-local" formControlName="requestedDateTime" required />
              <mat-error *ngIf="form.get('requestedDateTime')?.hasError('required')">
                Date and time is required
              </mat-error>
            </mat-form-field>

            <div class="button-group">
              <button 
                mat-raised-button 
                color="primary"
                [disabled]="form.invalid || isLoading"
              >
                {{ isLoading ? 'Submitting...' : 'Create Request' }}
              </button>
              <button 
                mat-button 
                type="button"
                (click)="goBack()"
              >
                Cancel
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }

    .form-card {
      padding: 20px;
    }

    mat-card-header {
      margin-bottom: 20px;
    }

    mat-card-title {
      font-size: 24px;
      font-weight: 600;
    }

    .full-width {
      width: 100%;
      margin-bottom: 15px;
    }

    .button-group {
      display: flex;
      gap: 10px;
      margin-top: 20px;
    }

    button {
      flex: 1;
      height: 40px;
    }
  `]
})
export class CreateDropRequestComponent implements OnInit {
  form!: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private dropRequestService: DropRequestService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      employeeName: ['', [Validators.required]],
      employeeId: ['', [Validators.required]],
      dropLocation: ['', [Validators.required]],
      requestedDateTime: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isLoading = true;
    const formValue = this.form.value;
    
    const request = {
      employeeName: formValue.employeeName,
      employeeId: formValue.employeeId,
      dropLocation: formValue.dropLocation,
      requestedDateTime: new Date(formValue.requestedDateTime).toISOString()
    };

    this.dropRequestService.createDropRequest(request).subscribe({
      next: () => {
        this.snackBar.open('Drop request created successfully!', 'Close', { duration: 2000 });
        this.router.navigate(['/employee/requests']);
      },
      error: (error: any) => {
        this.snackBar.open('Error creating request', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/employee/requests']);
  }
}
