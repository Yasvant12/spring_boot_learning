package com.Hospita.Hospital;


import com.Hospita.Hospital.entity.Paitent;
import com.Hospita.Hospital.paitentRepository.PaitentRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

@SpringBootTest
public class PaitentTest {

    @Autowired
    private PaitentRepository paitentRepository;

    @Test
    public void testPaitentRepository(){
        List<Paitent> paitents= paitentRepository.findAll();
        System.out.print(paitents);
    }
}
