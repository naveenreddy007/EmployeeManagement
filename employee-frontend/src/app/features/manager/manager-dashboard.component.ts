import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Project, Assignment, LeaveRequest, PerformanceReview } from '../../shared/services/api.service';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h3>Manager Dashboard</h3>
  <div class="row g-3">
    <div class="col-md-4">
      <div class="card p-3">
        <h6>Create Project</h6>
        <input class="form-control mb-2" [(ngModel)]="project.name" placeholder="Name">
        <textarea class="form-control mb-2" [(ngModel)]="project.description" placeholder="Description"></textarea>
        <input class="form-control mb-2" [(ngModel)]="project.status" placeholder="Status">
        <input class="form-control mb-2" [(ngModel)]="project.skills" placeholder="Skills">
        <button class="btn btn-primary" (click)="createProject()">Create</button>
      </div>
      <div class="card p-3 mt-3">
        <h6>Assign Project</h6>
        <input class="form-control mb-2" [(ngModel)]="assign.employeeId" type="number" placeholder="Employee ID">
        <input class="form-control mb-2" [(ngModel)]="assign.projectId" type="number" placeholder="Project ID">
        <button class="btn btn-secondary" (click)="assignProject()">Assign</button>
      </div>
    </div>
    <div class="col-md-8">
      <div class="card p-3">
        <div class="d-flex justify-content-between align-items-center">
          <h6>Pending Leave Requests</h6>
          <button class="btn btn-sm btn-outline-primary" (click)="loadLeaves()">Refresh</button>
        </div>
        <table class="table table-sm table-striped mt-2">
          <thead><tr><th>ID</th><th>EmpID</th><th>Start</th><th>End</th><th>Reason</th><th>Status</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let l of leaves">
              <td>{{l.id}}</td><td>{{l.employeeId}}</td><td>{{l.startDate}}</td><td>{{l.endDate}}</td><td>{{l.reason}}</td><td>{{l.status}}</td>
              <td>
                <div class="btn-group btn-group-sm">
                  <button class="btn btn-success" (click)="approve(l.id!)">Approve</button>
                  <button class="btn btn-danger" (click)="reject(l.id!)">Reject</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="card p-3 mt-3">
        <h6>Performance Review</h6>
        <div class="row g-2">
          <div class="col-2"><input class="form-control" [(ngModel)]="review.employeeId" type="number" placeholder="Emp ID"></div>
          <div class="col-3"><input class="form-control" [(ngModel)]="review.reviewerName" placeholder="Reviewer"></div>
          <div class="col-5"><input class="form-control" [(ngModel)]="review.comments" placeholder="Comments"></div>
          <div class="col-2"><input class="form-control" [(ngModel)]="review.rating" type="number" min="1" max="5" placeholder="Rating"></div>
        </div>
        <div class="mt-2">
          <button class="btn btn-primary" (click)="submitReview()">Submit</button>
          <button class="btn btn-outline-secondary ms-2" (click)="loadReviews()">Load Reviews</button>
        </div>
        <ul class="list-group list-group-flush mt-2">
          <li class="list-group-item" *ngFor="let r of reviews">#{{r.id}} E{{r.employeeId}} by {{r.reviewerName}}: {{r.comments}} ({{r.rating}}/5)</li>
        </ul>
      </div>
    </div>
  </div>
  `
})
export class ManagerDashboardComponent {
  private api = inject(ApiService);

  project: Project = { name: '', description: '', status: '', skills: '' };
  assign: Assignment = { employeeId: 0, projectId: 0 };
  leaves: LeaveRequest[] = [];
  review: PerformanceReview = { employeeId: 0, reviewerName: '', comments: '', rating: 3 };
  reviews: PerformanceReview[] = [];

  ngOnInit(){ this.loadLeaves(); }

  createProject(){ this.api.createProject(this.project).subscribe(() => { alert('Project created'); this.project = { name:'', description:'', status:'', skills:'' }; }); }
  assignProject(){ this.api.assignProject(this.assign).subscribe(() => { alert('Assigned'); this.assign = { employeeId: 0, projectId: 0 }; }); }
  loadLeaves(){ this.api.getPendingLeaves().subscribe(res => this.leaves = res); }
  approve(id:number){ this.api.approveLeave(id).subscribe(() => this.loadLeaves()); }
  reject(id:number){ this.api.rejectLeave(id).subscribe(() => this.loadLeaves()); }
  submitReview(){ this.api.submitReview(this.review).subscribe(() => { alert('Review submitted'); this.review = { employeeId: 0, reviewerName:'', comments:'', rating:3 }; }); }
  loadReviews(){ if(this.review.employeeId) this.api.getReviews(this.review.employeeId).subscribe(rs => this.reviews = rs); }
}