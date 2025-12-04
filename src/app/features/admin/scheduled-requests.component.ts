import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { DropRequestService } from '@app/core/services/drop-request.service';
import { EmployeeDropRequest } from '@app/core/models/drop-request.model';

@Component({
  selector: 'app-scheduled-requests',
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
          <mat-card-title>Scheduled Drop Requests</mat-card-title>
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
            <p>No scheduled requests yet</p>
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

            <ng-container matColumnDef="cabNumber">
              <th mat-header-cell *matHeaderCellDef>Cab Number</th>
              <td mat-cell *matCellDef="let request">{{ request.cabNumber }}</td>
            </ng-container>

            <ng-container matColumnDef="driverName">
              <th mat-header-cell *matHeaderCellDef>Driver Name</th>
              <td mat-cell *matCellDef="let request">{{ request.driverName }}</td>
            </ng-container>

            <ng-container matColumnDef="assigned">
              <th mat-header-cell *matHeaderCellDef>Assigned</th>
              <td mat-cell *matCellDef="let request">
                <span *ngIf="request.cabNumber" class="checkmark">✓</span>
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
  `]
})
export class ScheduledRequestsComponent implements OnInit {
  requests: EmployeeDropRequest[] = [];
  isLoading = true;
  displayedColumns = ['id', 'employeeName', 'dropLocation', 'requestedDateTime', 'cabNumber', 'driverName', 'assigned'];

  constructor(
    private dropRequestService: DropRequestService
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.isLoading = true;
    this.dropRequestService.getScheduledRequests().subscribe({
      next: (data:any) => {
        this.requests = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  refreshData(): void {
    this.loadRequests();
  }
}
