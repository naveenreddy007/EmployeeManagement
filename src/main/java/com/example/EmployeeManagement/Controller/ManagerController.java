package com.example.EmployeeManagement.Controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.EmployeeManagement.Model.*;
//import com.example.EmployeeManagement.Model.LeaveRequest;
//import com.example.EmployeeManagement.Model.Project;
import com.example.EmployeeManagement.Repository.*;
//import com.example.EmployeeManagement.Repository.LeaveRepository;
//import com.example.EmployeeManagement.Repository.ProjectRepository;


import com.example.EmployeeManagement.Model.PerformanceReview;
import com.example.EmployeeManagement.Repository.PerformanceReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
//public class ManagerController {
//
//}



@SuppressWarnings("unused")
@RestController
@RequestMapping("/api/manager")
public class ManagerController {
    @Autowired ProjectRepository projectRepo;
    @Autowired AssignmentRepository assignmentRepo;
    @Autowired LeaveRepository leaveRepo;
    @Autowired private PerformanceReviewRepository reviewRepo;
    @PostMapping("/create-new-projects")
    public Project createProject(@RequestBody Project p) {
        return projectRepo.save(p);
    }

    @PostMapping("/project-assign")
    public Assignment assign(@RequestBody Assignment a) {
        return assignmentRepo.save(a);
    }

    @GetMapping("/leaves/pending")
    public List<LeaveRequest> getPending() {
        return leaveRepo.findAll().stream()
            .filter(l -> l.getStatus().equals("Pending"))
            .collect(Collectors.toList());
    }

    @PutMapping("/leaves/{id}/approve")
    public LeaveRequest approve(@PathVariable Long id) {
        LeaveRequest l = leaveRepo.findById(id).orElseThrow();
        l.setStatus("Approved");
        return leaveRepo.save(l);
    }

    @PutMapping("/leaves/{id}/reject")
    public LeaveRequest reject(@PathVariable Long id) {
        LeaveRequest l = leaveRepo.findById(id).orElseThrow();
        l.setStatus("Rejected");
        return leaveRepo.save(l);
    }
    
 // Add Performance Review (POST)
    @PostMapping("/performance-review")
    public PerformanceReview submitReview(@RequestBody PerformanceReview review) {
        // Validate required fields
        if (review.getEmployeeId() == null ||
            review.getReviewerName() == null || review.getReviewerName().isBlank() ||
            review.getComments() == null || review.getComments().isBlank()) {
            throw new RuntimeException("Missing required fields");
        }
        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new RuntimeException("Rating must be 1-5");
        }
        return reviewRepo.save(review);
    }

    // Optionally: Get reviews for an employee (GET)
    @GetMapping("/performance-review/{employeeId}")
    public List<PerformanceReview> getReviews(@PathVariable Long employeeId) {
        return reviewRepo.findByEmployeeId(employeeId);
    }
}
