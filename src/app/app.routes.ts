import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { CreateDropRequestComponent } from './features/employee/create-drop-request.component';
import { MyRequestsComponent } from './features/employee/my-requests.component';
import { PendingRequestsComponent } from './features/admin/pending-requests.component';
import { ScheduledRequestsComponent } from './features/admin/scheduled-requests.component';
import { AuthGuard } from './core/guards/auth.guard';
import { EmployeeGuard } from './core/guards/employee.guard';
import { AdminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },
  { path: 'auth/login', component: LoginComponent },
  {
    path: 'employee',
    // canActivate: [EmployeeGuard],
    children: [
      { path: 'requests', component: MyRequestsComponent },
      { path: 'create', component: CreateDropRequestComponent }
    ]
  },
  {
    path: 'admin',
    // canActivate: [AdminGuard],
    children: [
      { path: 'pending', component: PendingRequestsComponent },
      { path: 'scheduled', component: ScheduledRequestsComponent }
    ]
  }
];
