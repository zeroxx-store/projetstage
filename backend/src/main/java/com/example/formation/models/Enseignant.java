package com.example.formation.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "enseignants")
public class Enseignant {

    @Id
    private String id;

    @NotBlank(message = "Le PPR est obligatoire")
    @Size(min = 5, max = 20, message = "Le PPR doit contenir entre 5 et 20 caractères")
    @Indexed(unique = true)
    private String ppr;

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 100, message = "Le nom ne doit pas dépasser 100 caractères")
    private String nom;

    @NotNull(message = "Le sexe est obligatoire")
    @Pattern(regexp = "^(F|M)$", message = "Le sexe doit être 'F' ou 'M'")
    private String sexe;

    @NotBlank(message = "L'ID de l'établissement est obligatoire")
    private String etablissementId;
}
