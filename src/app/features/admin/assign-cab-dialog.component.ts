import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EmployeeDropRequest } from '@app/core/models/drop-request.model';

@Component({
  selector: 'app-assign-cab-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule
  ],
  template: `
    <div class="dialog-container">
      <h2 mat-dialog-title>Assign Cab to Request #{{ data.id }}</h2>

      <div mat-dialog-content>
        <p><strong>Employee:</strong> {{ data.employeeName }}</p>
        <p><strong>Drop Location:</strong> {{ data.dropLocation }}</p>
        <p><strong>Date & Time:</strong> {{ data.requestedDateTime | date:'short' }}</p>

        <form [formGroup]="form" class="assignment-form">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Cab Number</mat-label>
            <input matInput formControlName="cabNumber" required />
            <mat-error *ngIf="form.get('cabNumber')?.hasError('required')">
              Cab number is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Driver Name</mat-label>
            <input matInput formControlName="driverName" required />
            <mat-error *ngIf="form.get('driverName')?.hasError('required')">
              Driver name is required
            </mat-error>
          </mat-form-field>
        </form>
      </div>

      <div mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">Cancel</button>
        <button 
          mat-raised-button 
          color="primary"
          (click)="onAssign()"
          [disabled]="form.invalid"
        >
          Assign
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 20px;
    }

    p {
      margin: 10px 0;
      font-size: 14px;
    }

    .assignment-form {
      margin: 20px 0;
    }

    .full-width {
      width: 100%;
      margin-bottom: 15px;
    }

    [mat-dialog-actions] {
      margin-top: 20px;
    }
  `]
})
export class AssignCabDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AssignCabDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EmployeeDropRequest
  ) {
    this.form = this.fb.group({
      cabNumber: ['', [Validators.required]],
      driverName: ['', [Validators.required]]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onAssign(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
