package com.example.EmployeeManagement.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.EmployeeManagement.Model.Employee;
import com.example.EmployeeManagement.Model.Project;

@SuppressWarnings("unused")
public interface ProjectRepository extends JpaRepository<Project, Long>{

}
