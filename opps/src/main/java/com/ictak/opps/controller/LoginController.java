package com.ictak.opps.controller;


import com.ictak.opps.model.Login;
import com.ictak.opps.repository.LoginRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;

@RestController
@CrossOrigin(origins = "http://localhost:5175")
public class LoginController {

    private static final  Map<String,String> tokenStore = new HashMap<>();

    @Autowired
    LoginRepository repo;

        @PostMapping("/login")
        public ResponseEntity<Map<String,String>> login(@RequestBody Login input)
        {
            Map<String,String> response = new HashMap<>();
            try
            {
                List<Login> login = repo.login(input.getEmail(),input.getPassword());
                if(!login.isEmpty())
                {
                    String token = UUID.randomUUID().toString();
                    tokenStore.put(token,input.getEmail());
                    response.put("token",token);
                    response.put("status","Login successfully");
                }
            } catch (Exception e) {
                    response.put("status","Login error");
            }

            return ResponseEntity.ok(response);
        }

}
