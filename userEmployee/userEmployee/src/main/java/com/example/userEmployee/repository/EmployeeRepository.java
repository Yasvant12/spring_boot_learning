package com.example.userEmployee.repository;

import com.example.userEmployee.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    // We can add custom query methods here if needed
}
