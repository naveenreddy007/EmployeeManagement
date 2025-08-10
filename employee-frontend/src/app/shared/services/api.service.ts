import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface Employee { id?: number; name: string; email: string; role: string; skills: string; password?: string; }
export interface Project { id?: number; name: string; description: string; status: string; skills: string; }
export interface LeaveRequest { id?: number; employeeId: number; startDate: string; endDate: string; reason: string; status?: string; }
export interface Assignment { id?: number; employeeId: number; projectId: number; }
export interface PerformanceReview { id?: number; employeeId: number; reviewerName: string; comments: string; rating: number; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8085/api';

  // Auth
  login(email: string, password: string) {
    const params = new HttpParams().set('email', email).set('password', password);
    return this.http.post(`${this.baseUrl}/auth/login`, null, { responseType: 'text', params });
  }
  register(payload: Employee) {
    const params = new HttpParams()
      .set('name', payload.name)
      .set('email', payload.email)
      .set('password', payload.password || '')
      .set('role', payload.role)
      .set('skills', payload.skills);
    return this.http.post<Employee>(`${this.baseUrl}/auth/register`, null, { params });
  }

  // Admin
  adminLogin(username: string, password: string) {
    const params = new HttpParams().set('username', username).set('password', password);
    return this.http.post(`${this.baseUrl}/admin/admin(login)`, null, { responseType: 'text', params });
  }
  getAllEmployees() { return this.http.get<Employee[]>(`${this.baseUrl}/admin/view-all-employees`); }
  addEmployee(payload: Employee) {
    const params = new HttpParams()
      .set('name', payload.name).set('email', payload.email)
      .set('password', payload.password || '').set('role', payload.role).set('skills', payload.skills);
    return this.http.post<Employee>(`${this.baseUrl}/admin/addnew-employees`, null, { params });
  }
  updateEmployee(id: number, emp: Employee) { return this.http.put<Employee>(`${this.baseUrl}/admin/Edit-employees/${id}`, emp); }
  deleteEmployee(id: number) { return this.http.delete(`${this.baseUrl}/admin/delete-employees/${id}`); }

  // Manager
  createProject(p: Project) { return this.http.post<Project>(`${this.baseUrl}/manager/create-new-projects`, p); }
  assignProject(a: Assignment) { return this.http.post<Assignment>(`${this.baseUrl}/manager/project-assign`, a); }
  getPendingLeaves() { return this.http.get<LeaveRequest[]>(`${this.baseUrl}/manager/leaves/pending`); }
  approveLeave(id: number) { return this.http.put<LeaveRequest>(`${this.baseUrl}/manager/leaves/${id}/approve`, {}); }
  rejectLeave(id: number) { return this.http.put<LeaveRequest>(`${this.baseUrl}/manager/leaves/${id}/reject`, {}); }
  submitReview(r: PerformanceReview) { return this.http.post<PerformanceReview>(`${this.baseUrl}/manager/performance-review`, r); }
  getReviews(employeeId: number) { return this.http.get<PerformanceReview[]>(`${this.baseUrl}/manager/performance-review/${employeeId}`); }

  // Employee
  getEmployee(id: number) { return this.http.get<Employee>(`${this.baseUrl}/employee/${id}`); }
  markAttendance(id: number) { return this.http.post(`${this.baseUrl}/employee/${id}/attendance`, {}); }
  applyLeave(id: number, l: Omit<LeaveRequest,'employeeId'>) { return this.http.post<LeaveRequest>(`${this.baseUrl}/employee/${id}/leave`, l); }
  getEmployeeProjects(id: number) { return this.http.get<Project[]>(`${this.baseUrl}/employee/${id}/projects`); }
}