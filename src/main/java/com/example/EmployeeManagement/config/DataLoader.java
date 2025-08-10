package com.example.EmployeeManagement.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.EmployeeManagement.Model.Employee;
import com.example.EmployeeManagement.Repository.EmployeeRepository;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only load data if database is empty
        if (employeeRepository.count() == 0) {
            loadDemoData();
        }
    }

    private void loadDemoData() {
        // Create demo employees
        Employee emp1 = new Employee();
        emp1.setName("John Smith");
        emp1.setEmail("john.smith@company.com");
        emp1.setPassword("password123");
        emp1.setRole("Employee");
        emp1.setSkills("Java, Spring Boot, Angular");
        employeeRepository.save(emp1);

        Employee emp2 = new Employee();
        emp2.setName("Sarah Johnson");
        emp2.setEmail("sarah.johnson@company.com");
        emp2.setPassword("password123");
        emp2.setRole("Manager");
        emp2.setSkills("Project Management, Leadership, Agile");
        employeeRepository.save(emp2);

        Employee emp3 = new Employee();
        emp3.setName("Mike Davis");
        emp3.setEmail("mike.davis@company.com");
        emp3.setPassword("password123");
        emp3.setRole("Employee");
        emp3.setSkills("React, Node.js, MongoDB");
        employeeRepository.save(emp3);

        Employee emp4 = new Employee();
        emp4.setName("Emily Wilson");
        emp4.setEmail("emily.wilson@company.com");
        emp4.setPassword("password123");
        emp4.setRole("Employee");
        emp4.setSkills("Python, Django, PostgreSQL");
        employeeRepository.save(emp4);

        Employee emp5 = new Employee();
        emp5.setName("Robert Brown");
        emp5.setEmail("robert.brown@company.com");
        emp5.setPassword("password123");
        emp5.setRole("Manager");
        emp5.setSkills("Team Management, DevOps, AWS");
        employeeRepository.save(emp5);

        Employee emp6 = new Employee();
        emp6.setName("Lisa Garcia");
        emp6.setEmail("lisa.garcia@company.com");
        emp6.setPassword("password123");
        emp6.setRole("Employee");
        emp6.setSkills("UI/UX Design, Figma, CSS");
        employeeRepository.save(emp6);

        System.out.println("Demo data loaded successfully! Added 6 employees to the database.");
    }
}