package com.ictak.opps.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

@Entity
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("studentID")
    private int studentId;

    @JsonProperty("studentName")
    private String studentName;

    @Enumerated(EnumType.STRING)
    @JsonProperty("department")
    private department department;

    @JsonProperty("year_of_Passing")
    private int year_of_Passing;

    @JsonProperty("email")
    private String email;

    public Student() {
    }

    @JsonProperty("phone_Number")
    private String phone_Number;

    @JsonProperty("company_Placed")
    private String company_Placed;

   @JsonProperty("packageValue")
   private int packageValue;

    @Enumerated(EnumType.STRING)
    @JsonProperty("placement_Status")
    private placement_Status placementStatus;

    public enum department {
        CSE, ECE, EEE, ME, CE, MCA
    }

    public int getStudentId() {
        return studentId;
    }

    public void setStudentId(int studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public Student.department getDepartment() {
        return department;
    }

    public void setDepartment(Student.department department) {
        this.department = department;
    }

    public int getYear_of_Passing() {
        return year_of_Passing;
    }

    public void setYear_of_Passing(int year_of_Passing) {
        this.year_of_Passing = year_of_Passing;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone_Number() {
        return phone_Number;
    }

    public void setPhone_Number(String phone_Number) {
        this.phone_Number = phone_Number;
    }

    public String getCompany_Placed() {
        return company_Placed;
    }

    public void setCompany_Placed(String company_Placed) {
        this.company_Placed = company_Placed;
    }

    public int getPackageValue() {
        return packageValue;
    }

    public void setPackageValue(int packageValue) {
        this.packageValue = packageValue;
    }

    public placement_Status getPlacementStatus() {
        return placementStatus;
    }

    public void setPlacementStatus(placement_Status placementStatus) {
        this.placementStatus = placementStatus;
    }

    public Student(int studentId, String studentName, Student.department department, int year_of_Passing, String email, String phone_Number, String company_Placed, int packageValue, placement_Status placementStatus) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.year_of_Passing = year_of_Passing;
        this.email = email;
        this.phone_Number = phone_Number;
        this.company_Placed = company_Placed;
        this.packageValue = packageValue;
        this.placementStatus = placementStatus;
    }

    public enum placement_Status{
        Placed, Not_Placed, On_Hold, In_Progress
    }
}
