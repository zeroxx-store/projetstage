package com.example.formation.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.Size;
import java.util.Date;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "formations")
public class Formation {

    @Id
    private String id;

    @NotBlank(message = "Le titre est obligatoire")
    @Size(max = 200, message = "Le titre ne doit pas dépasser 200 caractères")
    private String titre;

    @NotNull(message = "La date est obligatoire")
    @Future(message = "La date doit être dans le futur")
    private Date date;

    @NotBlank(message = "Le lieu est obligatoire")
    @Size(max = 200, message = "Le lieu ne doit pas dépasser 200 caractères")
    private String lieu;

    @Size(max = 500, message = "La description ne doit pas dépasser 500 caractères")
    private String description;

    @NotBlank(message = "Le service organisateur est obligatoire")
    @Size(max = 100, message = "Le service ne doit pas dépasser 100 caractères")
    private String service;

    private List<String> enseignantsIds;
}
