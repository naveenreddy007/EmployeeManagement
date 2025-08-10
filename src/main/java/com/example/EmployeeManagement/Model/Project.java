package com.example.EmployeeManagement.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@SuppressWarnings("unused")
@Entity
public class Project {
	@Id
	//@GeneratedValue
	private long id;
	private String name;
	private String description;
	private String status;   //admin manager Employee
	private String skills;
	public Project(long id, String name, String description, String status, String skills) {
		super();
		this.id = id;
		this.name = name;
		this.description = description;
		this.status = status;
		this.skills = skills;
	}
	public Project() {
		super();
		// TODO Auto-generated constructor stub
	}
	public long getId() {
		return id;
	}
	public void setId(long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public String getSkills() {
		return skills;
	}
	public void setSkills(String skills) {
		this.skills = skills;
	}
}




