package com.example.EmployeeManagement.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.EmployeeManagement.Model.Attendance;
import com.example.EmployeeManagement.Model.Employee;

@SuppressWarnings("unused")
public interface AttendanceRepository extends JpaRepository<Attendance, Long>{

}
