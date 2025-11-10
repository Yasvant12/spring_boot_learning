package com.Hospita.Hospital.paitentService;

import com.Hospita.Hospital.entity.Appointment;
import com.Hospita.Hospital.entity.Doctor;
import com.Hospita.Hospital.entity.Paitent;
import com.Hospita.Hospital.paitentRepository.AppointmentRepository;
import com.Hospita.Hospital.paitentRepository.DoctorRepository;
import com.Hospita.Hospital.paitentRepository.PaitentRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AppointmentService {

    @Autowired
    private  AppointmentRepository appointmentRepository;
    @Autowired
    private  PaitentRepository paitentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Transactional
    public void createNewAppointment(Appointment appointment,Long paitentId,Long doctorId){
        Doctor doctor=doctorRepository.findById(doctorId).orElseThrow();
        Paitent paitent=paitentRepository.findById(paitentId).orElseThrow();

        if(appointment.getId() != null) throw  new IllegalArgumentException("Illegal Exception");
        appointment.setPaitent(paitent);
        appointment.setDoctor(doctor);

        paitent.getAppointments().add(appointment); //to maintain bidrectional consistency
        appointmentRepository.save(appointment);
    }
    @Transactional
    public Appointment reAssignAppointmentToAnotherDoctor(Long appointmentId,Long doctorId){
        Appointment appointment= appointmentRepository.findById(appointmentId).orElseThrow();
        Doctor doctor =doctorRepository.findById(doctorId).orElseThrow();
        appointment.setDoctor(doctor); //this will automatically call the update because that is dirty now
        doctor.getAppointments().add(appointment); //this is for bidirectional mapping
        return appointment;
    }



}
