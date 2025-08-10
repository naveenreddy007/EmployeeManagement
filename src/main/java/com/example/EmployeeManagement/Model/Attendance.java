package com.example.EmployeeManagement.Model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;

@SuppressWarnings("unused")
@Entity
public class Attendance {
	@Id
//	@GeneratedValue
	private long id;
	private long employeeId;
	private LocalDate date;
	private String status;
	//present
	
	public Attendance() {
	    this.date = LocalDate.now(); // automatically sets today's date
	}
	@PrePersist
    public void onCreate() {
        this.date = LocalDate.now();
    }
	
	
	public long getId() {
		return id;
	}
	public void setId(long id) {
		this.id = id;
	}
	public long getEmployeeId() {
		return employeeId;
	}
	public void setEmployeeId(long employeeId) {
		this.employeeId = employeeId;
	}
	public LocalDate getDate() {
		return date;
	}
	public void setDate(LocalDate date) {
		this.date = date;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
}


