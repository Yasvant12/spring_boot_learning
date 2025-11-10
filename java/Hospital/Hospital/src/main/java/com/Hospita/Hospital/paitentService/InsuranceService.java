package com.Hospita.Hospital.paitentService;

import com.Hospita.Hospital.entity.Insurence;
import com.Hospita.Hospital.entity.Paitent;
import com.Hospita.Hospital.paitentRepository.InsurenceRepository;
import com.Hospita.Hospital.paitentRepository.PaitentRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class InsuranceService {

    @Autowired
    private InsurenceRepository insurenceRepository;
    @Autowired
    private PaitentRepository paitentRepository;

    @Transactional
    public Paitent assignInsurenceToPaitent(Insurence insurence,Long paintentId){
        Paitent paitent= paitentRepository.findById(paintentId)
                .orElseThrow(()->new EntityNotFoundException("Paitent not Found with the particular id"));
        paitent.setInsurence(insurence);
        insurence.setPaitent(paitent); // bidirectional consitency will be maintain
        return paitent;
    }

    @Transactional
    public Paitent disassociateInsuranceFromPatient(Long patientId){
        Paitent paitent= paitentRepository.findById(patientId)
                .orElseThrow(()->new EntityNotFoundException("Patient not Found with the particular id"));
        paitent.setInsurence(null);
        return paitent;
    }
}
