package com.Hospita.Hospital.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "insurance")
@Entity
public class Insurence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String providerName;       // e.g. LIC, HDFC Ergo, etc.

    @Column(unique = true, nullable = false,length = 50)
    private String policyNumber;       // insurance policy number

    @Column(nullable = false,length = 100)
    private String Provider;

    @Column(nullable = false)
    private LocalDate validUntil;

    @CreationTimestamp
    @Column(nullable = false,updatable = false)
    private LocalDateTime createdAt;

    @OneToOne(mappedBy = "insurence") //inverse side
    private Paitent paitent;

    public String getProviderName() {
        return providerName;
    }

    public void setProviderName(String providerName) {
        this.providerName = providerName;
    }

    public String getPolicyNumber() {
        return policyNumber;
    }

    public void setPolicyNumber(String policyNumber) {
        this.policyNumber = policyNumber;
    }

    public String getProvider() {
        return Provider;
    }

    public void setProvider(String provider) {
        Provider = provider;
    }

    public LocalDate getValidUntil() {
        return validUntil;
    }

    public void setValidUntil(LocalDate validUntil) {
        this.validUntil = validUntil;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Paitent getPaitent() {
        return paitent;
    }

    public void setPaitent(Paitent paitent) {
        this.paitent = paitent;
    }

    public Insurence(String providerName, String policyNumber, String provider, LocalDate validUntil, LocalDateTime createdAt, Paitent paitent) {
        this.providerName = providerName;
        this.policyNumber = policyNumber;
        Provider = provider;
        this.validUntil = validUntil;
        this.createdAt = createdAt;
        this.paitent = paitent;
    }

//    public Insurence() {
//    }
}
