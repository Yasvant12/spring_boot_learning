package com.ecommerce.multivendor.entity;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@Entity
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String name;

    private String description;

    @NotNull
    @Column(unique = true)
    private String categoryId;

    @ManyToOne
    private Category ParentCategory;

    @NotNull
    private Integer Level;
}
