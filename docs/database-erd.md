
erDiagram
    USER ||--o{ PET : shelters
    USER ||--o{ APPLICATION : submits
    USER ||--o{ APPLICATION : receives
    PET ||--o{ APPLICATION : has
    USER ||--o{ FAVOURITE : saves
    PET ||--o{ FAVOURITE : appears_in

    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        String role
        String phone
        String address
        String refreshTokenHash
        Date createdAt
        Date updatedAt
    }

    PET {
        ObjectId _id PK
        String name
        String species
        String breed
        Number age
        String gender
        String vaccinationStatus
        String description
        String photoUrl
        ObjectId shelter FK
        String status
        Date createdAt
        Date updatedAt
    }

    APPLICATION {
        ObjectId _id PK
        ObjectId adopter FK
        ObjectId pet FK
        ObjectId shelter FK
        String message
        String status
        Date appliedAt
        Date createdAt
        Date updatedAt
    }

    FAVOURITE {
        ObjectId _id PK
        ObjectId user FK
        ObjectId pet FK
        Date createdAt
        Date updatedAt
    }




Understanding the relationships


Relationship	Explanation
User → Pet	A shelter can list multiple pets.
User → Application	An adopter can submit multiple applications.
User → Application	A shelter can receive multiple applications.
Pet → Application	A pet can receive multiple applications.
User → Favourite	A user can save multiple favourites.
Pet → Favourite	A pet can be favourited by multiple users.