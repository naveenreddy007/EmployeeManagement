package com.example.EmployeeManagement.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.EmployeeManagement.Model.Employee;
import com.example.EmployeeManagement.Model.LeaveRequest;

@SuppressWarnings("unused")
public interface LeaveRepository extends JpaRepository<LeaveRequest, Long>{

}
