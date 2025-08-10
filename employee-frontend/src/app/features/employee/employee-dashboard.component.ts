import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService, Employee, Project, LeaveRequest } from '../../shared/services/api.service';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h3>Employee Dashboard</h3>
  <div class="row g-3">
    <div class="col-md-4">
      <div class="card p-3">
        <h6>Profile</h6>
        <div *ngIf="emp">
          <div><strong>ID:</strong> {{emp.id}}</div>
          <div><strong>Name:</strong> {{emp.name}}</div>
          <div><strong>Email:</strong> {{emp.email}}</div>
          <div><strong>Role:</strong> {{emp.role}}</div>
          <div><strong>Skills:</strong> {{emp.skills}}</div>
        </div>
        <button class="btn btn-primary mt-2" (click)="markAttendance()">Mark Attendance</button>
      </div>
      <div class="card p-3 mt-3">
        <h6>Apply Leave</h6>
        <div class="row g-2">
          <div class="col-6"><input class="form-control" [(ngModel)]="leave.startDate" type="date"></div>
          <div class="col-6"><input class="form-control" [(ngModel)]="leave.endDate" type="date"></div>
          <div class="col-12"><input class="form-control" [(ngModel)]="leave.reason" placeholder="Reason"></div>
        </div>
        <button class="btn btn-secondary mt-2" (click)="applyLeave()">Submit</button>
      </div>
    </div>
    <div class="col-md-8">
      <div class="card p-3">
        <h6>Assigned Projects</h6>
        <ul class="list-group list-group-flush">
          <li class="list-group-item" *ngFor="let p of projects">#{{p.id}} {{p.name}} - {{p.status}}</li>
        </ul>
      </div>
    </div>
  </div>
  `
})
export class EmployeeDashboardComponent {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));
  emp?: Employee;
  projects: Project[] = [];
  leave: Omit<LeaveRequest,'employeeId'|'status'|'id'> = { startDate: '', endDate: '', reason: '' };

  ngOnInit(){
    this.api.getEmployee(this.id).subscribe(res => this.emp = res);
    this.loadProjects();
  }

  loadProjects(){ this.api.getEmployeeProjects(this.id).subscribe(res => this.projects = res.filter(p => !!p)); }
  markAttendance(){ this.api.markAttendance(this.id).subscribe(() => alert('Attendance marked')); }
  applyLeave(){ this.api.applyLeave(this.id, this.leave).subscribe(() => alert('Leave submitted')); }
}