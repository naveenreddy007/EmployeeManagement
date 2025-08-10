package com.example.EmployeeManagement.Controller;

import java.time.LocalDate;
import java.util.stream.Collectors;
import java.util.List;
//import org.hibernate.mapping.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.EmployeeManagement.Model.Attendance;
import com.example.EmployeeManagement.Model.Employee;
import com.example.EmployeeManagement.Model.LeaveRequest;
import com.example.EmployeeManagement.Model.Project;
import com.example.EmployeeManagement.Model.Assignment;
import com.example.EmployeeManagement.Repository.AssignmentRepository;
import com.example.EmployeeManagement.Repository.AttendanceRepository;
import com.example.EmployeeManagement.Repository.EmployeeRepository;
import com.example.EmployeeManagement.Repository.LeaveRepository;
import com.example.EmployeeManagement.Repository.ProjectRepository;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/employee")
public class EmployeeController {
	
	@Autowired EmployeeRepository employeeRepo;
    @Autowired AttendanceRepository attendanceRepo;
    @Autowired LeaveRepository leaveRepo;
    @Autowired AssignmentRepository assignmentRepo;
    @Autowired ProjectRepository projectRepo;

    @GetMapping("/{id}")
    public Employee get(@PathVariable Long id) {
        return employeeRepo.findById(id).orElse(null);
    }
    
//    @PostMapping("/{id}")
//    public Employee createEmployee(@RequestBody Employee e) {
//        return employeeRepo.save(e);
//    }    

    @PostMapping("/{id}/attendance")
    public Attendance markAttendance(@PathVariable Long id) {
        Attendance a = new Attendance();
        a.setEmployeeId(id);
        a.setDate(LocalDate.now());
        a.setStatus("Present");
        return attendanceRepo.save(a);
    }

    @PostMapping("/{id}/leave")
    public LeaveRequest applyLeave(@PathVariable Long id, @RequestBody LeaveRequest l) {
        l.setEmployeeId(id);
        l.setStatus("Pending");
        return leaveRepo.save(l);
    }

    @GetMapping("/{id}/projects")
    public List<Project> getProjects(@PathVariable Long id) {
        List<Assignment> assignments = assignmentRepo.findAll();
        return assignments.stream()
            .filter(a -> a.getEmployeeId() == id)
            .map(a -> projectRepo.findById(a.getProjectId()).orElse(null))
            .collect(Collectors.toList());
    }
    
//    taken from adminController
    @PutMapping("/employees/{id}")
    public Employee update(@PathVariable Long id, @RequestBody Employee emp) {
        emp.setId(id);
        return employeeRepo.save(emp);
    }
}




