package com.Hospita.Hospital.paitentRepository;

import com.Hospita.Hospital.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.Repository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
}