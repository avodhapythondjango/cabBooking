import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary" >
      <span class="app-title">Employee Drop Request System</span>
      <span class="spacer"></span>
      <!-- <span class="user-info">{{ user?.username }} ({{ user?.role }})</span> -->
      <button mat-icon-button (click)="logout()">
        <mat-icon>logout</mat-icon>
      </button>
    </mat-toolbar>

    <router-outlet></router-outlet>
  `,
  styles: [`
    mat-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .app-title {
      font-size: 20px;
      font-weight: 600;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .user-info {
      margin-right: 20px;
      font-size: 14px;
    }

    mat-icon {
      cursor: pointer;
    }
  `]
})
export class AppComponent implements OnInit {
  isLoggedIn$: any;
user:any;
  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.isLoggedIn$ = this.authService.currentUser$;
  }

  logout(): void {
    // this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
