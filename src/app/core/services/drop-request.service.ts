import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  EmployeeDropRequest, 
  CreateEmployeeDropRequest, 
  AssignCabRequest 
} from '../models/drop-request.model';

@Injectable({
  providedIn: 'root'
})
export class DropRequestService {
  private apiUrl = 'http://localhost:5000/api/drop-requests';

  constructor(private http: HttpClient) {}

  createDropRequest(request: CreateEmployeeDropRequest): Observable<EmployeeDropRequest> {
    return this.http.post<EmployeeDropRequest>(this.apiUrl, request);
  }

  getMyDropRequests(): Observable<EmployeeDropRequest[]> {
    return this.http.get<EmployeeDropRequest[]>(`${this.apiUrl}/my`);
  }

  getPendingRequests(): Observable<EmployeeDropRequest[]> {
    return this.http.get<EmployeeDropRequest[]>(`${this.apiUrl}/pending`);
  }

  getScheduledRequests(): Observable<EmployeeDropRequest[]> {
    return this.http.get<EmployeeDropRequest[]>(`${this.apiUrl}/scheduled`);
  }

  getDropRequestById(id: number): Observable<EmployeeDropRequest> {
    return this.http.get<EmployeeDropRequest>(`${this.apiUrl}/${id}`);
  }

  assignCab(id: number, request: AssignCabRequest): Observable<EmployeeDropRequest> {
    return this.http.put<EmployeeDropRequest>(`${this.apiUrl}/${id}/assign`, request);
  }
}
