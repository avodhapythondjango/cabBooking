export interface EmployeeDropRequest {
  id: number;
  employeeName: string;
  employeeId: string;
  dropLocation: string;
  requestedDateTime: string;
  cabNumber: string | null;
  driverName: string | null;
  status: string;
  createdAt: string;
}

export interface CreateEmployeeDropRequest {
  employeeName: string;
  employeeId: string;
  dropLocation: string;
  requestedDateTime: string;
}

export interface AssignCabRequest {
  cabNumber: string;
  driverName: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  role: string;
}
