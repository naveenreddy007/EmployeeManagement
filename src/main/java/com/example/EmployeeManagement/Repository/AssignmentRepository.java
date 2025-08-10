package com.example.EmployeeManagement.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.EmployeeManagement.Model.Assignment;
import com.example.EmployeeManagement.Model.Employee;

@SuppressWarnings("unused")
public interface AssignmentRepository extends JpaRepository<Assignment, Long>{

}
