import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Employee } from '../../shared/services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-dashboard">
    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-content">
        <div class="header-left">
          <div class="logo">
            <div class="logo-icon"></div>
            <span class="logo-text">Admin Portal</span>
          </div>
        </div>
        <div class="header-right">
          <div class="admin-info">
            <span class="admin-name">Administrator</span>
            <div class="admin-avatar"></div>
          </div>
        </div>
      </div>
    </header>

    <!-- Navigation Tabs -->
    <nav class="dashboard-nav">
      <div class="nav-container">
        <button 
          class="nav-tab" 
          [class.active]="activeTab === 'view'"
          (click)="setActiveTab('view')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          View All Employees
        </button>
        <button 
          class="nav-tab" 
          [class.active]="activeTab === 'add'"
          (click)="setActiveTab('add')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="8.5" cy="7" r="4"></circle>
            <line x1="20" y1="8" x2="20" y2="14"></line>
            <line x1="23" y1="11" x2="17" y2="11"></line>
          </svg>
          Add New Employee
        </button>
        <button 
          class="nav-tab" 
          [class.active]="activeTab === 'edit'"
          (click)="setActiveTab('edit')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
          Edit Employee
        </button>
        <button 
          class="nav-tab" 
          [class.active]="activeTab === 'delete'"
          (click)="setActiveTab('delete')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3,6 5,6 21,6"></polyline>
            <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
          Delete Employee
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="dashboard-main">
      <!-- View All Employees Section -->
      <div class="content-section" *ngIf="activeTab === 'view'">
        <div class="section-header">
          <h2>All Employees</h2>
          <p>View and manage all employees in the system</p>
        </div>
        <div class="table-container">
          <div class="table-controls">
            <div class="search-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
              <input 
                type="text" 
                [(ngModel)]="searchTerm" 
                (input)="filterEmployees()" 
                placeholder="Search employees..." 
                class="search-input">
            </div>
          </div>
          <div class="table-wrapper">
            <table class="employee-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Skills</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let employee of filteredEmployees" class="table-row">
                  <td class="employee-id">{{employee.id}}</td>
                  <td class="employee-name">{{employee.name}}</td>
                  <td class="employee-email">{{employee.email}}</td>
                  <td class="employee-role">
                    <span class="role-badge" [class]="'role-' + employee.role.toLowerCase()">{{employee.role}}</span>
                  </td>
                  <td class="employee-skills">{{employee.skills}}</td>
                  <td class="employee-actions">
                    <button class="action-btn edit-btn" (click)="quickEdit(employee)" title="Edit Employee">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button class="action-btn delete-btn" (click)="quickDelete(employee.id!)" title="Delete Employee">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr *ngIf="filteredEmployees.length === 0" class="no-data-row">
                  <td colspan="6" class="no-data">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="8.5" cy="7" r="4"></circle>
                      <line x1="20" y1="8" x2="20" y2="14"></line>
                      <line x1="23" y1="11" x2="17" y2="11"></line>
                    </svg>
                    <p>No employees found</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Add Employee Section -->
      <div class="content-section" *ngIf="activeTab === 'add'">
        <div class="section-header">
          <h2>Add New Employee</h2>
          <p>Create a new employee record in the system</p>
        </div>
        <div class="form-container">
          <form (ngSubmit)="add()" #addForm="ngForm" class="employee-form">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input 
                  name="name" 
                  [(ngModel)]="form.name" 
                  required 
                  class="form-input"
                  placeholder="Enter employee's full name">
              </div>
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input 
                  name="email" 
                  [(ngModel)]="form.email" 
                  type="email" 
                  required 
                  class="form-input"
                  placeholder="Enter email address">
              </div>
              <div class="form-group">
                <label class="form-label">Password</label>
                <input 
                  name="password" 
                  [(ngModel)]="form.password" 
                  type="password" 
                  required 
                  class="form-input"
                  placeholder="Enter password">
              </div>
              <div class="form-group">
                <label class="form-label">Role</label>
                <select name="role" [(ngModel)]="form.role" required class="form-input">
                  <option value="">Select Role</option>
                  <option value="Employee">Employee</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div class="form-group full-width">
                <label class="form-label">Skills</label>
                <textarea 
                  name="skills" 
                  [(ngModel)]="form.skills" 
                  class="form-input"
                  placeholder="Enter skills (comma separated)"
                  rows="3"></textarea>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="addForm.invalid">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="8.5" cy="7" r="4"></circle>
                  <line x1="20" y1="8" x2="20" y2="14"></line>
                  <line x1="23" y1="11" x2="17" y2="11"></line>
                </svg>
                Add Employee
              </button>
              <button type="button" class="btn btn-secondary" (click)="resetForm()">
                Reset Form
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Edit Employee Section -->
      <div class="content-section" *ngIf="activeTab === 'edit'">
        <div class="section-header">
          <h2>Edit Employee</h2>
          <p>Update employee information</p>
        </div>
        <div class="form-container">
          <div class="employee-lookup">
            <div class="lookup-form">
              <label class="form-label">Employee ID</label>
              <div class="lookup-input-group">
                <input 
                  type="number" 
                  [(ngModel)]="editEmployeeId" 
                  class="form-input"
                  placeholder="Enter employee ID">
                <button type="button" class="btn btn-primary" (click)="loadEmployeeForEdit()">
                  Load Employee
                </button>
              </div>
            </div>
          </div>
          
          <form *ngIf="editEmployee" (ngSubmit)="updateEmployee()" #editForm="ngForm" class="employee-form">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">ID</label>
                <input 
                  type="number" 
                  [value]="editEmployee.id" 
                  class="form-input" 
                  readonly>
              </div>
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input 
                  name="editName" 
                  [(ngModel)]="editEmployee.name" 
                  required 
                  class="form-input"
                  placeholder="Enter employee's full name">
              </div>
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input 
                  name="editEmail" 
                  [(ngModel)]="editEmployee.email" 
                  type="email" 
                  required 
                  class="form-input"
                  placeholder="Enter email address">
              </div>
              <div class="form-group">
                <label class="form-label">Role</label>
                <select name="editRole" [(ngModel)]="editEmployee.role" required class="form-input">
                  <option value="Employee">Employee</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Password</label>
                <input 
                  name="editPassword" 
                  [(ngModel)]="editEmployee.password" 
                  type="password" 
                  class="form-input"
                  placeholder="Enter new password (optional)">
              </div>
              <div class="form-group full-width">
                <label class="form-label">Skills</label>
                <textarea 
                  name="editSkills" 
                  [(ngModel)]="editEmployee.skills" 
                  class="form-input"
                  placeholder="Enter skills (comma separated)"
                  rows="3"></textarea>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="editForm.invalid">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                  <polyline points="17,21 17,13 7,13 7,21"></polyline>
                  <polyline points="7,3 7,8 15,8"></polyline>
                </svg>
                Update Employee
              </button>
              <button type="button" class="btn btn-secondary" (click)="cancelEdit()">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete Employee Section -->
      <div class="content-section" *ngIf="activeTab === 'delete'">
        <div class="section-header">
          <h2>Delete Employee</h2>
          <p>Remove an employee from the system</p>
        </div>
        <div class="form-container">
          <div class="delete-form">
            <div class="warning-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
              <div>
                <h4>Warning</h4>
                <p>This action cannot be undone. Please ensure you have the correct employee ID before proceeding.</p>
              </div>
            </div>
            
            <div class="delete-input-group">
              <label class="form-label">Employee ID</label>
              <input 
                type="number" 
                [(ngModel)]="deleteEmployeeId" 
                class="form-input"
                placeholder="Enter employee ID to delete">
            </div>
            
            <div class="form-actions">
              <button 
                type="button" 
                class="btn btn-danger" 
                [disabled]="!deleteEmployeeId"
                (click)="deleteEmployee()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3,6 5,6 21,6"></polyline>
                  <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
  `,
  styles: [`
    .admin-dashboard {
      min-height: 100vh;
      background: #f8fafc;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .dashboard-header {
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
      padding: 0;
    }
    
    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .header-left {
      display: flex;
      align-items: center;
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .logo-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 10px;
      position: relative;
    }
    
    .logo-icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 4px;
    }
    
    .logo-text {
      font-size: 20px;
      font-weight: 700;
      color: #1a202c;
    }
    
    .header-right {
      display: flex;
      align-items: center;
    }
    
    .admin-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .admin-name {
      font-size: 14px;
      font-weight: 600;
      color: #4a5568;
    }
    
    .admin-avatar {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 50%;
      position: relative;
    }
    
    .admin-avatar::after {
      content: 'A';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-weight: 600;
      font-size: 14px;
    }
    
    .dashboard-nav {
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
      padding: 0;
    }
    
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      gap: 0;
    }
    
    .nav-tab {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 1rem 1.5rem;
      background: none;
      border: none;
      color: #64748b;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      border-bottom: 3px solid transparent;
    }
    
    .nav-tab:hover {
      color: #475569;
      background: #f8fafc;
    }
    
    .nav-tab.active {
      color: #667eea;
      border-bottom-color: #667eea;
      background: #f8fafc;
    }
    
    .nav-tab svg {
      width: 18px;
      height: 18px;
    }
    
    .dashboard-main {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    .content-section {
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }
    
    .section-header {
      padding: 2rem 2rem 1rem 2rem;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .section-header h2 {
      font-size: 24px;
      font-weight: 700;
      color: #1a202c;
      margin: 0 0 8px 0;
    }
    
    .section-header p {
      font-size: 14px;
      color: #64748b;
      margin: 0;
    }
    
    .form-container {
      padding: 2rem;
    }
    
    .employee-form {
      max-width: 800px;
    }
    
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
    }
    
    .form-group.full-width {
      grid-column: 1 / -1;
    }
    
    .form-label {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 8px;
    }
    
    .form-input {
      padding: 12px 16px;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 14px;
      background: #ffffff;
      transition: all 0.2s ease;
    }
    
    .form-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .form-input:read-only {
      background: #f9fafb;
      color: #6b7280;
    }
    
    .form-input::placeholder {
      color: #9ca3af;
    }
    
    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-start;
    }
    
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
    }
    
    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }
    
    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }
    
    .btn-secondary {
      background: #f1f5f9;
      color: #475569;
      border: 1px solid #e2e8f0;
    }
    
    .btn-secondary:hover:not(:disabled) {
      background: #e2e8f0;
    }
    
    .btn-danger {
      background: #ef4444;
      color: white;
    }
    
    .btn-danger:hover:not(:disabled) {
      background: #dc2626;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
    }
    
    .employee-lookup {
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #f8fafc;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
    }
    
    .lookup-input-group {
      display: flex;
      gap: 1rem;
      align-items: end;
    }
    
    .lookup-input-group .form-input {
      flex: 1;
    }
    
    .warning-box {
      display: flex;
      gap: 1rem;
      padding: 1rem;
      background: #fef3cd;
      border: 1px solid #fbbf24;
      border-radius: 8px;
      margin-bottom: 1.5rem;
    }
    
    .warning-box svg {
      color: #f59e0b;
      flex-shrink: 0;
      margin-top: 2px;
    }
    
    .warning-box h4 {
      font-size: 14px;
      font-weight: 600;
      color: #92400e;
      margin: 0 0 4px 0;
    }
    
    .warning-box p {
      font-size: 13px;
      color: #92400e;
      margin: 0;
    }
    
    .delete-input-group {
      margin-bottom: 1.5rem;
    }
    
    /* Table Styles */
    .table-container {
      padding: 2rem;
    }
    
    .table-controls {
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .search-box {
      position: relative;
      max-width: 400px;
      flex: 1;
    }
    
    .search-box svg {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #9ca3af;
      width: 18px;
      height: 18px;
    }
    
    .search-input {
      width: 100%;
      padding: 12px 16px 12px 44px;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 14px;
      background: #ffffff;
      transition: all 0.2s ease;
    }
    
    .search-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .search-input::placeholder {
      color: #9ca3af;
    }
    
    .table-wrapper {
      overflow-x: auto;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
    }
    
    .employee-table {
      width: 100%;
      border-collapse: collapse;
      background: #ffffff;
    }
    
    .employee-table th {
      background: #f8fafc;
      padding: 16px;
      text-align: left;
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .employee-table td {
      padding: 16px;
      border-bottom: 1px solid #f1f5f9;
      font-size: 14px;
      color: #4b5563;
    }
    
    .table-row:hover {
      background: #f8fafc;
    }
    
    .employee-id {
      font-weight: 600;
      color: #667eea;
    }
    
    .employee-name {
      font-weight: 500;
      color: #1f2937;
    }
    
    .employee-email {
      color: #6b7280;
    }
    
    .role-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .role-admin {
      background: #fef3cd;
      color: #92400e;
    }
    
    .role-manager {
      background: #dbeafe;
      color: #1e40af;
    }
    
    .role-employee {
      background: #d1fae5;
      color: #065f46;
    }
    
    .employee-skills {
      max-width: 200px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .employee-actions {
      display: flex;
      gap: 8px;
    }
    
    .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .edit-btn {
      background: #dbeafe;
      color: #1e40af;
    }
    
    .edit-btn:hover {
      background: #bfdbfe;
      transform: translateY(-1px);
    }
    
    .delete-btn {
      background: #fee2e2;
      color: #dc2626;
    }
    
    .delete-btn:hover {
      background: #fecaca;
      transform: translateY(-1px);
    }
    
    .no-data-row {
      text-align: center;
    }
    
    .no-data {
      padding: 3rem 2rem;
      color: #9ca3af;
    }
    
    .no-data svg {
      margin-bottom: 1rem;
      opacity: 0.5;
    }
    
    .no-data p {
      font-size: 16px;
      margin: 0;
    }
    
    @media (max-width: 768px) {
      .header-content {
        padding: 1rem;
      }
      
      .nav-container {
        padding: 0 1rem;
        flex-direction: column;
      }
      
      .nav-tab {
        padding: 0.75rem 1rem;
        border-bottom: 1px solid #e2e8f0;
        border-right: none;
      }
      
      .nav-tab.active {
        border-bottom-color: #e2e8f0;
        border-left: 3px solid #667eea;
      }
      
      .dashboard-main {
        padding: 1rem;
      }
      
      .form-container {
        padding: 1rem;
      }
      
      .form-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      
      .lookup-input-group {
        flex-direction: column;
        align-items: stretch;
      }
      
      .form-actions {
        flex-direction: column;
      }
      
      .table-container {
        padding: 1rem;
      }
      
      .table-controls {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }
      
      .search-box {
        max-width: none;
      }
      
      .employee-table {
        font-size: 12px;
      }
      
      .employee-table th,
      .employee-table td {
        padding: 8px;
      }
      
      .employee-skills {
        max-width: 120px;
      }
    }
  `]
})
export class AdminDashboardComponent {
  private api = inject(ApiService);
  
  // Tab navigation
  activeTab: 'view' | 'add' | 'edit' | 'delete' = 'view';
  
  // View all employees
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  searchTerm: string = '';
  
  // Add employee form
  form: Employee = { name: '', email: '', password: '', role: '', skills: '' };
  
  // Edit employee
  editEmployeeId: number | null = null;
  editEmployee: Employee | null = null;
  
  // Delete employee
  deleteEmployeeId: number | null = null;
  
  ngOnInit() {
    // Initialize with view tab and load employees
    this.setActiveTab('view');
    this.loadAllEmployees();
  }
  
  // Tab navigation
  setActiveTab(tab: 'view' | 'add' | 'edit' | 'delete') {
    this.activeTab = tab;
    // Reset forms when switching tabs
    if (tab === 'view') {
      this.loadAllEmployees();
    } else if (tab === 'add') {
      this.resetForm();
    } else if (tab === 'edit') {
      this.editEmployee = null;
      this.editEmployeeId = null;
    } else if (tab === 'delete') {
      this.deleteEmployeeId = null;
    }
  }
  
  // Add employee functionality
  add() {
    if (!this.form.name || !this.form.email || !this.form.password || !this.form.role) {
      alert('Please fill in all required fields');
      return;
    }
    
    this.api.addEmployee(this.form).subscribe({
      next: (response) => {
        alert('Employee added successfully!');
        this.resetForm();
      },
      error: (err) => {
        alert(err.error || 'Failed to add employee');
      }
    });
  }
  
  resetForm() {
    this.form = { name: '', email: '', password: '', role: '', skills: '' };
  }
  
  // Edit employee functionality
  loadEmployeeForEdit() {
    if (!this.editEmployeeId) {
      alert('Please enter an employee ID');
      return;
    }
    
    this.api.getAllEmployees().subscribe({
      next: (employees) => {
        const employee = employees.find(e => e.id === this.editEmployeeId);
        if (employee) {
          this.editEmployee = { ...employee };
        } else {
          alert('Employee not found');
          this.editEmployee = null;
        }
      },
      error: (err) => {
        alert('Failed to load employee data');
        this.editEmployee = null;
      }
    });
  }
  
  updateEmployee() {
    if (!this.editEmployee) {
      return;
    }
    
    this.api.updateEmployee(this.editEmployee.id!, this.editEmployee).subscribe({
      next: (response) => {
        alert('Employee updated successfully!');
        this.editEmployee = null;
        this.editEmployeeId = null;
      },
      error: (err) => {
        alert(err.error || 'Failed to update employee');
      }
    });
  }
  
  cancelEdit() {
    this.editEmployee = null;
    this.editEmployeeId = null;
  }
  
  // Delete employee functionality
  deleteEmployee() {
    if (!this.deleteEmployeeId) {
      alert('Please enter an employee ID');
      return;
    }
    
    const confirmDelete = confirm(
      `Are you sure you want to delete employee with ID ${this.deleteEmployeeId}? This action cannot be undone.`
    );
    
    if (confirmDelete) {
      this.api.deleteEmployee(this.deleteEmployeeId).subscribe({
        next: (response) => {
          alert('Employee deleted successfully!');
          this.deleteEmployeeId = null;
          this.loadAllEmployees(); // Refresh the list
        },
        error: (err) => {
          alert(err.error || 'Failed to delete employee');
        }
      });
    }
  }
  
  // View all employees functionality
  loadAllEmployees() {
    this.api.getAllEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.filterEmployees();
      },
      error: (err) => {
        alert('Failed to load employees');
        this.employees = [];
        this.filteredEmployees = [];
      }
    });
  }
  
  filterEmployees() {
    if (!this.searchTerm.trim()) {
      this.filteredEmployees = [...this.employees];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredEmployees = this.employees.filter(emp => 
        emp.name.toLowerCase().includes(term) ||
        emp.email.toLowerCase().includes(term) ||
        emp.role.toLowerCase().includes(term) ||
        emp.skills.toLowerCase().includes(term)
      );
    }
  }
  
  quickEdit(employee: Employee) {
    this.editEmployee = { ...employee };
    this.editEmployeeId = employee.id!;
    this.setActiveTab('edit');
  }
  
  quickDelete(employeeId: number) {
    this.deleteEmployeeId = employeeId;
    this.setActiveTab('delete');
  }
}