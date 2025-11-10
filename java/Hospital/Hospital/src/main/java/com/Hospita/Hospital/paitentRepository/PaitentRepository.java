package com.Hospita.Hospital.paitentRepository;


import com.Hospita.Hospital.entity.Paitent;
import com.Hospita.Hospital.type.BloodGroupType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;


@Repository
public interface PaitentRepository extends JpaRepository<Paitent,Long> {


    Paitent findByName(String name);

    Paitent findByBirthDate(LocalDate date);
//    we can write multiple query based on the entity field name
//    Here we can return anything like list optional
    List<Paitent> findByBirthDateOrEmail(LocalDate localDate,String email);

//    JPQL DESCRIPTION
    @Query("select p from Paitent p where p.bloodGroupType = ?1")
    List <Paitent> findByBloodGroup (@Param("bloodGroupType") BloodGroupType bloodGroup);

    @Query("select p from Paitent p where p.birthDate >:birthDate")
    List <Paitent> findByBornAfterDate (@Param("birthDate") LocalDate birthDate);

    @Query("select p.bloodGroupType, count(p) from Paitent p group by p.bloodGroupType")
    List<Objects[]>  findByCountEachBloodGroup();

//    Native query

    @Query(value = "select * from paitent ",nativeQuery = true)
    List<Paitent> findAllPaitents();
}
