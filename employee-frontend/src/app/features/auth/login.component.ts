import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <div class="company-logo">
          <div class="logo-icon"></div>
        </div>
        <h1 class="login-title">Admin Portal</h1>
        <p class="login-subtitle">Employee Management System</p>
      </div>
      
      <form (ngSubmit)="onSubmit()" #f="ngForm" class="login-form">
        <div class="form-group">
          <label class="form-label">Username</label>
          <div class="input-wrapper">
            <input 
              name="email" 
              [(ngModel)]="email" 
              type="email" 
              required 
              class="form-input"
              placeholder="Enter your username"
              autocomplete="username">
            <div class="input-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="input-wrapper">
            <input 
              name="password" 
              [(ngModel)]="password" 
              type="password" 
              required 
              class="form-input"
              placeholder="Enter your password"
              autocomplete="current-password">
            <div class="input-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <circle cx="12" cy="16" r="1"></circle>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
          </div>
        </div>
        
        <button 
          type="submit" 
          class="login-button" 
          [disabled]="f.invalid"
          [class.loading]="isLoading">
          <span *ngIf="!isLoading">Login</span>
          <span *ngIf="isLoading" class="loading-spinner"></span>
        </button>
      </form>
      
      <div class="login-footer">
        <div class="demo-credentials">
          <h4>Demo Credentials</h4>
          <div class="credential-item">
             <strong>Admin:</strong> admin&#64;example.com / admin123
           </div>
           <div class="credential-item">
             <strong>Manager:</strong> manager&#64;example.com / manager123
           </div>
        </div>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .login-card {
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      padding: 40px;
      width: 100%;
      max-width: 420px;
      position: relative;
      overflow: hidden;
    }
    
    .login-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #667eea, #764ba2);
    }
    
    .login-header {
      text-align: center;
      margin-bottom: 32px;
    }
    
    .company-logo {
      margin-bottom: 16px;
    }
    
    .logo-icon {
      width: 64px;
      height: 64px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 16px;
      margin: 0 auto;
      position: relative;
    }
    
    .logo-icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 32px;
      height: 32px;
      background: white;
      border-radius: 8px;
    }
    
    .login-title {
      font-size: 28px;
      font-weight: 700;
      color: #1a202c;
      margin: 0 0 8px 0;
      letter-spacing: -0.5px;
    }
    
    .login-subtitle {
      font-size: 16px;
      color: #718096;
      margin: 0;
      font-weight: 400;
    }
    
    .login-form {
      margin-bottom: 32px;
    }
    
    .form-group {
      margin-bottom: 24px;
    }
    
    .form-label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 8px;
      letter-spacing: 0.025em;
    }
    
    .input-wrapper {
      position: relative;
    }
    
    .form-input {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 16px;
      background: #f9fafb;
      transition: all 0.2s ease;
      box-sizing: border-box;
    }
    
    .form-input:focus {
      outline: none;
      border-color: #667eea;
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .form-input::placeholder {
      color: #9ca3af;
    }
    
    .input-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: #9ca3af;
      pointer-events: none;
    }
    
    .form-input:focus + .input-icon {
      color: #667eea;
    }
    
    .login-button {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border: none;
      border-radius: 12px;
      color: white;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
    }
    
    .login-button:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
    }
    
    .login-button:active {
      transform: translateY(0);
    }
    
    .login-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }
    
    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      display: inline-block;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .login-footer {
      border-top: 1px solid #e5e7eb;
      padding-top: 24px;
    }
    
    .demo-credentials h4 {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      margin: 0 0 12px 0;
      text-align: center;
    }
    
    .credential-item {
      background: #f3f4f6;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 8px;
      font-size: 13px;
      color: #4b5563;
      text-align: center;
    }
    
    .credential-item strong {
      color: #1f2937;
    }
    
    @media (max-width: 480px) {
      .login-card {
        padding: 24px;
        margin: 16px;
      }
      
      .login-title {
        font-size: 24px;
      }
      
      .form-input {
        padding: 14px 14px 14px 44px;
        font-size: 16px;
      }
    }
  `]
})
export class LoginComponent {
  private api = inject(ApiService);
  private router = inject(Router);
  email = '';
  password = '';
  isLoading = false;

  onSubmit() {
    this.isLoading = true;
    this.api.login(this.email, this.password).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.startsWith('Login successful: Admin')) this.router.navigate(['/admin']);
        else if (res.startsWith('Login successful: Manager')) this.router.navigate(['/manager']);
        else if (res.startsWith('Login successful: Employee')) {
          const id = Number(res.split('ID=')[1]);
          this.router.navigate(['/employee', id]);
        }
      },
      error: (err) => {
        this.isLoading = false;
        alert(err.error || 'Login failed');
      }
    });
  }
}