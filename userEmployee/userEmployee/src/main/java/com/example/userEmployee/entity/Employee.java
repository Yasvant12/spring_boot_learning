package com.example.userEmployee.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity

@Data
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String position;
    private double salary;
    private String email;
    private String phoneNumber;
    private Instant hireDate;
    private String department;
    @OneToOne(cascade = CascadeType.ALL)
    private Address address;
}
