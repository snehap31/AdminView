package com.ictak.opps.controller;

import com.ictak.opps.model.Student;
import com.ictak.opps.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5175")
public class StudentController {

    @Autowired
    StudentRepository repo;

    @PostMapping("/add")
    public ResponseEntity<Map<String,String>> add_Student (@RequestBody Student input)
    {
        Map<String,String> response = new HashMap<>();
        try
        {
            repo.save(input);
            response.put("status","Success");
            response.put("message","Added Successfully");
        } catch (Exception e) {
            response.put("status","Error");
            response.put("message","Adding Failed");
        }
        return ResponseEntity.ok(response);
    }

    @PutMapping("/update")
    public ResponseEntity<Map<String,String>> update_Student(@RequestBody Student input)
    {
        Map<String,String> response= new HashMap<>();
        try
        {
            Student id_exist = repo.findById(input.getStudentId()).orElse(null);
            if(id_exist!=null)
            {
                id_exist.setStudentId(input.getStudentId());
                id_exist.setStudentName(input.getStudentName());
                id_exist.setDepartment(input.getDepartment());
                id_exist.setEmail(input.getEmail());
                id_exist.setPackageValue(input.getPackageValue());
                id_exist.setPhone_Number(input.getPhone_Number());
                id_exist.setYear_of_Passing(input.getYear_of_Passing());
                id_exist.setCompany_Placed(input.getCompany_Placed());
                id_exist.setPlacementStatus(input.getPlacementStatus());
                repo.save(id_exist);
                response.put("status","Sucess");
                response.put("message","Updated Successfully");
            }
            else
            {
                response.put("status","Error");
                response.put("message","Failed");
            }
        }
        catch(Exception e)
        {
            response.put("status","Error");
            response.put("message","Failed");
        }
        return ResponseEntity.ok(response);
    }
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Map<String,String>> deleteStudent(@PathVariable int id)
    {
        Map<String,String> response = new HashMap<>();
        try {
            if(repo.existsById(id))
            {
                repo.deleteById(id);
                response.put("status","Sucess");
                response.put("message","Successfully deleted");
            }
            else
            {
                response.put("status","Error");
                response.put("message"," No id exists");
            }
        } catch (Exception e) {
            response.put("status","Error");
            response.put("message"," deletion failed");
        }
        return ResponseEntity.ok(response);
    }
    @GetMapping("/view")
    public ResponseEntity<?> viewStudents (){
        try {
            return ResponseEntity.ok(repo.findAll());
        } catch (Exception e) {
            return ResponseEntity.ok("error");
        }
    }
    @GetMapping("/view/{dept}")
    public ResponseEntity<?> viewDepartment (@PathVariable String dept)
    {
        try {
            Student.department EnumDepart = Student.department.valueOf(dept.toUpperCase());
            return ResponseEntity.ok(repo.findByDepartment(EnumDepart));
        }
        catch (Exception e)
        {
            return ResponseEntity.ok("error");
        }
    }

}
