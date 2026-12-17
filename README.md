# GESTION DE FORMATION

Application complète de gestion des formations pour la **Direction Provinciale de l'Éducation de Tan-Tan**.

## 🏗 Structure du projet

```
GESTION DE FORMATION/
├── backend/                  # Spring Boot 3.2.0 + MongoDB
│   ├── pom.xml
│   └── src/main/java/com/example/formation/
│       ├── FormationApplication.java
│       ├── config/CorsConfig.java
│       ├── controllers/
│       │   ├── EtablissementController.java
│       │   ├── EnseignantController.java
│       │   ├── FormationController.java
│       │   └── StatistiqueController.java
│       ├── dto/
│       │   ├── EtablissementDTO.java
│       │   ├── EnseignantDTO.java
│       │   ├── FormationDTO.java
│       │   └── StatistiqueDTO.java
│       ├── exception/
│       │   ├── BadRequestException.java
│       │   ├── GlobalExceptionHandler.java
│       │   └── ResourceNotFoundException.java
│       ├── models/
│       │   ├── Enseignant.java
│       │   ├── Etablissement.java
│       │   └── Formation.java
│       ├── repositories/
│       │   ├── EnseignantRepository.java
│       │   ├── EtablissementRepository.java
│       │   └── FormationRepository.java
│       └── services/
│           ├── EtablissementService.java (interface)
│           ├── EtablissementServiceImpl.java
│           ├── EnseignantService.java (interface)
│           ├── EnseignantServiceImpl.java
│           ├── FormationService.java (interface)
│           ├── FormationServiceImpl.java
│           ├── StatistiqueService.java (interface)
│           └── StatistiqueServiceImpl.java
├── frontend/                 # React.js (optionnel)
└── README.md
```

## 🛠 Technologies

| Couche | Technologie |
|--------|-------------|
| Backend | Java 17, Spring Boot 3.2.0, Maven 3.9+ |
| Base de données | MongoDB 6.x / 7.x |
| Frontend | React 18, Bootstrap 5, Chart.js, Axios |

## 📋 Prérequis

- **Java 17** (Temurin ou OpenJDK)
- **Maven 3.9+**
- **MongoDB 6.x / 7.x** sur `localhost:27017`
- **Node.js 18+** (pour le frontend uniquement)

## 🚀 Installation et démarrage

### 1. Démarrer MongoDB

```bash
mongod
```

### 2. Lancer le backend

```bash
cd backend
mvn spring-boot:run
```

Le backend démarre sur `http://localhost:8080` avec des données de test.

### 3. Lancer le frontend (optionnel)

```bash
cd frontend
npm install
npm start
```

Le frontend démarre sur `http://localhost:3000`.

## 📡 API REST

### Établissements
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/etablissements` | Liste tous les établissements |
| GET | `/api/etablissements/{id}` | Détail d'un établissement |
| POST | `/api/etablissements` | Créer un établissement |
| PUT | `/api/etablissements/{id}` | Modifier un établissement |
| DELETE | `/api/etablissements/{id}` | Supprimer (bloqué si enseignants attachés) |

### Enseignants
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/enseignants` | Liste tous les enseignants |
| GET | `/api/enseignants/{id}` | Détail d'un enseignant |
| GET | `/api/enseignants/search?q=` | Recherche par nom ou PPR |
| GET | `/api/enseignants/etablissement/{id}` | Enseignants d'un établissement |
| POST | `/api/enseignants` | Créer un enseignant |
| PUT | `/api/enseignants/{id}` | Modifier un enseignant |
| DELETE | `/api/enseignants/{id}` | Supprimer (bloqué si formations futures) |

### Formations
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/formations` | Liste toutes les formations |
| GET | `/api/formations/{id}` | Détail d'une formation |
| POST | `/api/formations` | Créer une formation |
| PUT | `/api/formations/{id}` | Modifier une formation |
| DELETE | `/api/formations/{id}` | Supprimer (bloqué si date passée) |
| POST | `/api/formations/{id}/enseignants` | Ajouter un enseignant |
| DELETE | `/api/formations/{id}/enseignants/{ensId}` | Retirer un enseignant |

### Statistiques
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/statistiques` | Statistiques avec filtres optionnels |

**Filtres disponibles :** `debut`, `fin`, `service`, `niveau`, `milieu`

## 🔒 Contraintes métier

- **Établissement** : suppression impossible si des enseignants y sont attachés
- **Enseignant** : suppression impossible s'il est inscrit à une formation future
- **Formation** : suppression impossible si la date est passée

## 📊 Données de test

| Type | Nombre | Détails |
|------|--------|---------|
| Établissements | 4 | Ibn Sina (college/urbain), Al Zahra (lycee/rural), Al Nahda (primaire/urbain), Al Amal (college/rural) |
| Enseignants | 6 | 3 hommes (PPR001, PPR003, PPR005), 3 femmes (PPR002, PPR004, PPR006) |
| Formations | 3 | Maths (DSI), Sciences (DPE), Arabe (DSI) |
