import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, Employee } from '../../shared/services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h3>Register Employee</h3>
  <form (ngSubmit)="onSubmit()" #f="ngForm" class="card p-3 shadow-sm">
    <div class="row g-3">
      <div class="col-md-6">
        <label>Name</label>
        <input name="name" [(ngModel)]="model.name" required class="form-control">
      </div>
      <div class="col-md-6">
        <label>Email</label>
        <input name="email" [(ngModel)]="model.email" type="email" required class="form-control">
      </div>
      <div class="col-md-6">
        <label>Password</label>
        <input name="password" [(ngModel)]="model.password" type="password" required class="form-control">
      </div>
      <div class="col-md-3">
        <label>Role</label>
        <select name="role" [(ngModel)]="model.role" class="form-select" required>
          <option value="Employee">Employee</option>
          <option value="Manager">Manager</option>
        </select>
      </div>
      <div class="col-md-9">
        <label>Skills</label>
        <input name="skills" [(ngModel)]="model.skills" class="form-control" placeholder="e.g. Java, Angular">
      </div>
    </div>
    <button class="btn btn-success mt-3" [disabled]="f.invalid">Register</button>
  </form>
  `
})
export class RegisterComponent {
  private api = inject(ApiService);
  private router = inject(Router);

  model: Employee = { name: '', email: '', password: '', role: 'Employee', skills: '' };

  onSubmit() {
    this.api.register(this.model).subscribe({
      next: () => {
        alert('Registered successfully');
        this.router.navigate(['/login']);
      },
      error: (err) => alert(err.error || 'Registration failed')
    });
  }
}