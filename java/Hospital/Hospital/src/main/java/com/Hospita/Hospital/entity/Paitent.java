package com.Hospita.Hospital.entity;


import com.Hospita.Hospital.type.BloodGroupType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.Cascade;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(
        name="paitent"
//        uniqueConstraints = {
//                @UniqueConstraint(name="unique_paitent_email",columnNames = {"email"}),
//                @UniqueConstraint(name="unique_paitent_name_birthdate",columnNames = {"name","birthDate"})
//        },
//        indexes = {
//                @Index(name = "idx_paitnent_birth_date",columnList = "birthDate")
//        }
)
public class Paitent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false,length = 40)
    private String name;

    private LocalDate birthDate;

    private String email;

    private String Gender;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "blood_group")
    private BloodGroupType bloodGroupType;

    @OneToOne(cascade = {CascadeType.MERGE,CascadeType.PERSIST},orphanRemoval = true) //Here CascadeType.Merge is used for update and persist used for save
    @JoinColumn(name = "paitent_insurence_id") //paitent required and not nullable
    private Insurence insurence;

    @OneToMany(mappedBy = "paitent",cascade = {CascadeType.REMOVE},fetch = FetchType.EAGER)
    private List<Appointment> appointments;

//    public Paitent() {
//    }

    public Paitent(String name, LocalDate birthDate, String email, String gender, LocalDateTime createAt, BloodGroupType bloodGroupType, Insurence insurence, List<Appointment> appointments) {
        this.name = name;
        this.birthDate = birthDate;
        this.email = email;
        Gender = gender;
        this.createAt = createAt;
        this.bloodGroupType = bloodGroupType;
        this.insurence = insurence;
        this.appointments = appointments;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setGender(String gender) {
        Gender = gender;
    }

    public void setCreateAt(LocalDateTime createAt) {
        this.createAt = createAt;
    }

    public void setBloodGroupType(BloodGroupType bloodGroupType) {
        this.bloodGroupType = bloodGroupType;
    }

    public void setInsurence(Insurence insurence) {
        this.insurence = insurence;
    }

    public void setAppointments(List<Appointment> appointments) {
        this.appointments = appointments;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public String getEmail() {
        return email;
    }

    public String getGender() {
        return Gender;
    }

    public LocalDateTime getCreateAt() {
        return createAt;
    }

    public BloodGroupType getBloodGroupType() {
        return bloodGroupType;
    }

    public Insurence getInsurence() {
        return insurence;
    }

    public List<Appointment> getAppointments() {
        return appointments;
    }
}
