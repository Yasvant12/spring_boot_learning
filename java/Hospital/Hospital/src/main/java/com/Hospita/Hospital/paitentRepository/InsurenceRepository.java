package com.Hospita.Hospital.paitentRepository;

import com.Hospita.Hospital.entity.Insurence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.Repository;

public interface InsurenceRepository extends JpaRepository<Insurence, Long> {
}