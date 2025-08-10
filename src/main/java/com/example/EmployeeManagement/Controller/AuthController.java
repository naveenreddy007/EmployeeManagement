package com.example.EmployeeManagement.Controller;

import com.example.EmployeeManagement.Model.Employee;
import com.example.EmployeeManagement.Repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private EmployeeRepository employeeRepo;

    // Hardcoded credentials for Admin and Manager
    private final String ADMIN_EMAIL = "admin@example.com";
    private final String ADMIN_PASSWORD = "admin123";
    private final String MANAGER_EMAIL = "manager@example.com";
    private final String MANAGER_PASSWORD = "manager123";

    // Employee registration
    @PostMapping("/register")
    public Employee register(@RequestParam String name,
                             @RequestParam String email,
                             @RequestParam String password,
                             @RequestParam String role,
                             @RequestParam String skills) {
        // Check if email already exists
        if (employeeRepo.findByEmail(email) != null) {
            throw new RuntimeException("Email already registered"); //exception for existing email-id
        }
        Employee emp = new Employee();
        emp.setName(name);
        emp.setEmail(email);
        emp.setPassword(password);
        emp.setRole(role);
        emp.setSkills(skills);
        return employeeRepo.save(emp);
    }

    // Login for all roles
    @PostMapping("/login")
    public String login(@RequestParam String email, @RequestParam String password) {
        // Admin login
        if (email.equals(ADMIN_EMAIL) && password.equals(ADMIN_PASSWORD)) {
            return "Login successful: Admin";
        }
        // Manager login
        if (email.equals(MANAGER_EMAIL) && password.equals(MANAGER_PASSWORD)) {
            return "Login successful: Manager";
        }
        // Employee login
        Employee emp = employeeRepo.findByEmail(email);
        if (emp != null && emp.getPassword().equals(password)) {
            return "Login successful: Employee, ID=" + emp.getId();
        }
        throw new RuntimeException("Invalid credentials");
    }
}