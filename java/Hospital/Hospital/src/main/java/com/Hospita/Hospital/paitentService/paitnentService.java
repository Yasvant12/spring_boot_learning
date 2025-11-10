package com.Hospita.Hospital.paitentService;

import com.Hospita.Hospital.entity.Paitent;
import com.Hospita.Hospital.paitentRepository.PaitentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class paitnentService {

    @Autowired
    private  PaitentRepository paitentRepository;

    public Paitent getPaitentByid(Long id){
        Paitent p1=  paitentRepository.findById(id).orElseThrow();
        Paitent p2=  paitentRepository.findById(id).orElseThrow();
        return p1;
    }

    public Paitent getFindByName(String name){
        Paitent p1=  paitentRepository.findByName(name);
        return  null;
    }


}
