import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DropRequestService } from '@app/core/services/drop-request.service';
import { EmployeeDropRequest } from '@app/core/models/drop-request.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-requests',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="container">
      <mat-card class="requests-card">
        <mat-card-header>
          <mat-card-title>My Drop Requests</mat-card-title>
          <button mat-raised-button color="primary" (click)="createNew()">
            + New Request
          </button>
        </mat-card-header>

        <mat-card-content>
          <div *ngIf="isLoading" class="loading">
            <mat-spinner diameter="50"></mat-spinner>
            <p>Loading requests...</p>
          </div>

          <div *ngIf="!isLoading && requests.length === 0" class="no-data">
            <p>No drop requests yet. Create one to get started!</p>
          </div>

          <table *ngIf="!isLoading && requests.length > 0" mat-table [dataSource]="requests" class="requests-table">
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef>ID</th>
              <td mat-cell *matCellDef="let request">{{ request.id }}</td>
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

            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let request">
                <span [ngClass]="getStatusClass(request.status)">
                  {{ request.status }}
                </span>
              </td>
            </ng-container>

            <ng-container matColumnDef="cabAssigned">
              <th mat-header-cell *matHeaderCellDef>Assigned</th>
              <td mat-cell *matCellDef="let request">
                <span *ngIf="request.cabNumber" class="checkmark">✓</span>
                <span *ngIf="!request.cabNumber" class="not-assigned">-</span>
              </td>
            </ng-container>

            <ng-container matColumnDef="cabDetails">
              <th mat-header-cell *matHeaderCellDef>Cab Details</th>
              <td mat-cell *matCellDef="let request">
                <span *ngIf="request.cabNumber">
                  Cab: {{ request.cabNumber }} | Driver: {{ request.driverName }}
                </span>
                <span *ngIf="!request.cabNumber" class="pending-text">Pending assignment</span>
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

    .checkmark {
      color: #4caf50;
      font-weight: bold;
      font-size: 18px;
    }

    .not-assigned {
      color: #999;
    }

    .pending-text {
      color: #ff9800;
      font-size: 12px;
    }

    .status-pending {
      color: #ff9800;
      background-color: #fff3e0;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }

    .status-scheduled {
      color: #4caf50;
      background-color: #e8f5e9;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }
  `]
})
export class MyRequestsComponent implements OnInit {
  requests: EmployeeDropRequest[] = [];
  isLoading = true;
  displayedColumns = ['id', 'dropLocation', 'requestedDateTime', 'status', 'cabAssigned', 'cabDetails'];

  constructor(
    private dropRequestService: DropRequestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.isLoading = true;
    this.dropRequestService.getMyDropRequests().subscribe({
      next: (data:any) => {
        this.requests = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  createNew(): void {
    this.router.navigate(['/employee/create']);
  }

  getStatusClass(status: string): string {
    return status === 'Pending' ? 'status-pending' : 'status-scheduled';
  }
}
