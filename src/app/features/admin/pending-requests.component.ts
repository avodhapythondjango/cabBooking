import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AssignCabDialogComponent } from './assign-cab-dialog.component';
import { EmployeeDropRequest } from '@app/core/models/drop-request.model';
import { DropRequestService } from '@app/core/services/drop-request.service';

@Component({
  selector: 'app-pending-requests',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <div class="container">
      <mat-card class="requests-card">
        <mat-card-header>
          <mat-card-title>Pending Drop Requests</mat-card-title>
          <button mat-raised-button (click)="refreshData()">
            <mat-icon>refresh</mat-icon> Refresh
          </button>
        </mat-card-header>

        <mat-card-content>
          <div *ngIf="isLoading" class="loading">
            <mat-spinner diameter="50"></mat-spinner>
            <p>Loading requests...</p>
          </div>

          <div *ngIf="!isLoading && requests.length === 0" class="no-data">
            <p>No pending requests</p>
          </div>

          <table *ngIf="!isLoading && requests.length > 0" mat-table [dataSource]="requests" class="requests-table">
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef>ID</th>
              <td mat-cell *matCellDef="let request">{{ request.id }}</td>
            </ng-container>

            <ng-container matColumnDef="employeeName">
              <th mat-header-cell *matHeaderCellDef>Employee Name</th>
              <td mat-cell *matCellDef="let request">{{ request.employeeName }}</td>
            </ng-container>

            <ng-container matColumnDef="employeeId">
              <th mat-header-cell *matHeaderCellDef>Employee ID</th>
              <td mat-cell *matCellDef="let request">{{ request.employeeId }}</td>
            </ng-container>

            <ng-container matColumnDef="dropLocation">
              <th mat-header-cell *matHeaderCellDef>Location</th>
              <td mat-cell *matCellDef="let request">{{ request.dropLocation }}</td>
            </ng-container>

            <ng-container matColumnDef="requestedDateTime">
              <th mat-header-cell *matHeaderCellDef>Date & Time</th>
              <td mat-cell *matCellDef="let request">
                {{ request.requestedDateTime | date:'short' }}
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let request">
                <button 
                  mat-raised-button 
                  color="primary"
                  (click)="assignCab(request)"
                >
                  Assign Cab
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }

    .requests-card {
      padding: 20px;
    }

    mat-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    mat-card-title {
      font-size: 24px;
      font-weight: 600;
      margin: 0;
    }

    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
    }

    .no-data {
      text-align: center;
      padding: 40px;
      color: #999;
    }

    .requests-table {
      width: 100%;
      margin-top: 20px;
    }
  `]
})
export class PendingRequestsComponent implements OnInit {
  requests: EmployeeDropRequest[] = [];
  isLoading = true;
  displayedColumns = ['id', 'employeeName', 'employeeId', 'dropLocation', 'requestedDateTime', 'actions'];

  constructor(
    private dropRequestService: DropRequestService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.isLoading = true;
    this.dropRequestService.getPendingRequests().subscribe({
      next: (data:any) => {
        this.requests = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  assignCab(request: EmployeeDropRequest): void {
    const dialogRef = this.dialog.open(AssignCabDialogComponent, {
      width: '400px',
      data: request
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dropRequestService.assignCab(request.id, result).subscribe({
          next: () => {
            this.snackBar.open('Cab assigned successfully!', 'Close', { duration: 2000 });
            this.loadRequests();
          },
          error: (error: any) => {
            this.snackBar.open('Error assigning cab', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }

  refreshData(): void {
    this.loadRequests();
  }
}
