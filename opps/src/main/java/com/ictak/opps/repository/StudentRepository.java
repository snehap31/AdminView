package com.ictak.opps.repository;

import com.ictak.opps.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student,Integer> {

    List<Student> findByDepartment(Student.department department);
}
