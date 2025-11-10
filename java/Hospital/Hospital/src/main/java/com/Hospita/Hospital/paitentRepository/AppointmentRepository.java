package com.Hospita.Hospital.paitentRepository;

import com.Hospita.Hospital.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository extends JpaRepository<Appointment,Long> {
}
