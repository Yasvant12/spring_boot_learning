package com.Hospita.Hospital.entity;

import jakarta.persistence.*;

import javax.annotation.processing.Generated;
import java.time.LocalDateTime;

@Entity
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime appointmentTime;

    private String reason;

    @ManyToOne
    @JoinColumn(name="paitent_id",nullable = false)
    private Paitent paitent;

    @ManyToOne
    @JoinColumn(name="doctor_id",nullable = false)
    private Doctor doctor;

    public Appointment(LocalDateTime appointmentTime, String reason, Paitent paitent, Doctor doctor) {
        this.appointmentTime = appointmentTime;
        this.reason = reason;
        this.paitent = paitent;
        this.doctor = doctor;
    }

//    public Appointment() {
//    }

    public LocalDateTime getAppointmentTime() {
        return appointmentTime;
    }

    public void setAppointmentTime(LocalDateTime appointmentTime) {
        this.appointmentTime = appointmentTime;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public Paitent getPaitent() {
        return paitent;
    }

    public void setPaitent(Paitent paitent) {
        this.paitent = paitent;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}
