package com.example.EmployeeManagement.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.EmployeeManagement.Model.Employee;
import com.example.EmployeeManagement.Repository.EmployeeRepository;

//public class AdminController {
//
//}


@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    @Autowired EmployeeRepository employeeRepo;
 
    @PostMapping("/admin(login)")
    public String adminLogin(@RequestParam String username,
                             @RequestParam String password) {

        // Hardcoded admin credentials for demo
        String adminUsername = "admin";
        String adminPassword = "admin123";

        if (username.equals(adminUsername) && password.equals(adminPassword)) {
            return "Login Successful! Welcome, Admin.";
        } else {
            return "Invalid Username or Password ";
        }
    }
    @GetMapping("/view-all-employees")
    public List<Employee> getAll() { return employeeRepo.findAll(); }

    @PostMapping("/addnew-employees")
//    public Employee add(@RequestBody Employee emp) { return employeeRepo.save(emp); }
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

    @PutMapping("/Edit-employees/{id}")
    public Employee update(@PathVariable Long id, @RequestBody Employee emp) {
        emp.setId(id);
        return employeeRepo.save(emp);
    }

    @DeleteMapping("/delete-employees/{id}")
    public void delete(@PathVariable Long id) { employeeRepo.deleteById(id); }
}

